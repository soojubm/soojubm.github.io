import { html, nothing, type TemplateResult } from 'lit'

import { renderPage, type LayoutOptions } from '@/components/layouts/base-layouts'

const EXAMPLE_SELECTOR = 'fff-component-example, fff-component-section'
const EXAMPLE_PATTERN = /<(fff-component-(?:example|section))\b[^>]*>(.*?)<\/\1>/gs
const IMAGE_PATH_PATTERN = /(["'])[^"'\n]*\.(?:png|jpe?g|gif|webp|svg)\1/g
const PLACEHOLDER_PATTERN = /\0(\d+)\0/

const dedent = (markup: string) => {
  const lines = markup.split('\n').filter(line => line.trim())
  const indent = Math.min(...lines.map(line => line.search(/\S/)))
  return lines.map(line => line.slice(indent)).join('\n')
}

const joinItems = (open: '[' | '{', items: string[], close: ']' | '}') => {
  const padding = open === '{' && items.length ? ' ' : ''
  const inline = `${open}${padding}${items.join(', ')}${padding}${close}`
  if (inline.length <= 80) return inline

  const rows = items.map(item => item.replace(/\n/g, '\n  '))
  return `${open}\n  ${rows.join(',\n  ')},\n${close}`
}

const isTemplate = (value: unknown): value is TemplateResult =>
  typeof value === 'object' && value !== null && 'strings' in value

const toLiteral = (value: unknown): string => {
  if (typeof value === 'string') return `'${value.replace(/'/g, "\\'")}'`
  if (typeof value === 'function') return '() => {}'
  if (isTemplate(value)) return `html\`${toTemplateText(value)}\``
  if (Array.isArray(value)) return joinItems('[', value.map(toLiteral), ']')
  if (!value || typeof value !== 'object') return String(value)

  const entries = Object.entries(value).filter(([, item]) => item !== undefined)
  const pairs = entries.map(([key, item]) => `${key}: ${toLiteral(item)}`)
  return joinItems('{', pairs, '}')
}

const toHandlerName = (eventName: string) =>
  `handle${eventName.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())}`

// 값에 든 `>`가 태그 경계로 읽히지 않도록 attribute 값은 자리표시로 빼 둔다.
const toAttribute = (prefix: string, name: string, value: unknown, held: string[]) => {
  if (value === nothing || value === undefined) return ''
  if (prefix === '?') return value ? ` ${name}` : ''

  const hold = (text: string) => `\0${held.push(text) - 1}\0`
  if (prefix === '.') return ` .${name}=\${${hold(toLiteral(value))}}`
  if (prefix === '@') return ` @${name}=\${${hold(toHandlerName(name))}}`
  return ` ${name}="${hold(String(value))}"`
}

const toContent = (value: unknown, indent: string, held: string[]): string => {
  if (value === nothing || value === null || value === undefined) return ''
  if (typeof value !== 'object') return String(value)
  const toItem = (item: unknown) => toContent(item, indent, held)
  if (Array.isArray(value)) return value.map(toItem).join(`\n${indent}`)
  if (!isTemplate(value)) return ''

  const markup = dedent(toMarkup(value, held))
  return markup.replace(/\n/g, `\n${indent}`)
}

const toMarkup = ({ strings, values }: TemplateResult, held: string[]): string =>
  strings.reduce((markup, string, index) => {
    const value = values[index - 1]
    const binding = markup.match(/\s([.?@]?)([\w-]+)=$/)
    if (binding) {
      const [matched, prefix, name] = binding
      return markup.slice(0, -matched.length) + toAttribute(prefix, name, value, held) + string
    }

    const indent = markup.match(/\n([ \t]*)$/)?.[1] ?? ''
    return markup + toContent(value, indent, held) + string
  })

// 배치만 하는 바깥 flex는 사용법이 아니므로 벗긴다.
const unwrapLayout = (markup: string): string => {
  const lines = markup.split('\n')
  const inner = lines.slice(1, -1)
  const isSoleFlex =
    lines[0].startsWith('<fff-flex') &&
    lines[lines.length - 1] === '</fff-flex>' &&
    !inner.some(line => /^<[a-z/]/.test(line))
  if (!isSoleFlex) return markup

  const childStart = lines.findIndex(line => line.endsWith('>')) + 1
  return unwrapLayout(dedent(lines.slice(childStart, -1).join('\n')))
}

const restoreHeld = (line: string, held: string[]): string => {
  const indent = line.match(/^[ \t]*/)?.[0] ?? ''
  return line
    .split(PLACEHOLDER_PATTERN)
    .map((part, index) => (index % 2 ? held[Number(part)].replace(/\n/g, `\n${indent}`) : part))
    .join('')
}

const restoreLines = (markup: string, held: string[]) =>
  markup
    .split('\n')
    .map(line => restoreHeld(line, held))
    .join('\n')

const toTemplateText = (template: TemplateResult) => {
  const held: string[] = []
  return restoreLines(toMarkup(template, held).trim(), held)
}

// section의 탭은 예시를 골라 보는 문서 장치라, 탭 목록과 패널 태그를 벗기고 내용만 남긴다.
const removeSectionTabs = (body: string) => {
  if (!body.includes('slot="tabs"')) return body

  return body
    .replace(/<fff-tab-list\b[^>]*><\/fff-tab-list>/g, '')
    .replace(/<\/?fff-tab-panel\b[^>]*>/g, '')
}

const toExampleCode = (body: string, held: string[]) => {
  // 안내 상자와 자체 코드를 보여 주는 미리보기는 사용 코드가 아니다.
  const withoutPreviews = body.replace(
    /<fff-(component-notice|flex-preview|grid-preview)\b.*?<\/fff-\1>/gs,
    '',
  )
  const usage = removeSectionTabs(withoutPreviews)
  if (!usage.trim()) return ''

  const code = restoreLines(unwrapLayout(dedent(usage)), held)
  return code.replace(IMAGE_PATH_PATTERN, '$1...$1')
}

const exampleCodesOf = (content: TemplateResult) => {
  const held: string[] = []
  const examples = toMarkup(content, held).matchAll(EXAMPLE_PATTERN)
  return Array.from(examples, ([, , body]) => toExampleCode(body, held))
}

// guide 아래에서 가이드와 예시 섹션을 나눈다. 뒤에 Related가 바로 오면 Related의 구분선을 쓴다.
const insertGuideSeparator = () => {
  const guide = document.querySelector('fff-main > fff-component-guide')
  const next = guide?.nextElementSibling
  if (!guide || !next) return
  if (next.localName === 'fff-component-related') return

  const separator = document.createElement('fff-separator')
  separator.setAttribute('variant', 'wave')
  separator.setAttribute('level', 'section')
  guide.after(separator)
}

/**
 * 컴포넌트 문서 페이지를 렌더하고, 각 예시의 템플릿에서 사용 코드를 만들어 채운다.
 * 코드는 화면에 그린 마크업과 바인딩 값을 그대로 따른다.
 */
export const renderComponentPage = (
  content: TemplateResult,
  options: LayoutOptions & { initialize?: () => void } = {},
) => {
  const codes = exampleCodesOf(content)
  const initialize = () => {
    const examples = document.querySelectorAll<HTMLElement & { code: string }>(EXAMPLE_SELECTOR)
    examples.forEach((example, index) => {
      example.code = codes[index]
    })
    insertGuideSeparator()
    options.initialize?.()
  }

  const page = html`
    ${content}
    <fff-component-toc></fff-component-toc>
  `
  renderPage(page, { ...options, initialize })
}
