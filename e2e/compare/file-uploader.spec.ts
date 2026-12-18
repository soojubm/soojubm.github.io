import { expect, test, type Page } from '@playwright/test'

import { expectSamePixels, openBoth } from './support'

const open = async (lit: Page, react: Page) => {
  await openBoth(lit, react, { id: 'file-uploader', reducedMotion: true, icons: 'box' })
  await Promise.all([lit, react].map(page => page.mouse.move(1, 1)))
  // 문서 페이지의 예시 상자는 배경이 섞이고 업로더가 없어, 같은 요소를 전용 호스트에 모아 견준다.
  await lit.evaluate(() => {
    const host = document.createElement('main')
    host.id = 'litHost'
    host.style.cssText =
      'position:absolute;top:0;left:0;width:896px;padding:32px;box-sizing:content-box;background:var(--background-base-color);z-index:9999;display:flex;flex-direction:column;gap:48px'
    const uploader = document.createElement('fff-file-uploader')
    uploader.setAttribute('accept', '.jpg,.png')
    uploader.setAttribute('max-size', '500kb')
    uploader.setAttribute('multiple', '')
    const copy = (tag: string) =>
      document.querySelector(`fff-component-example ${tag}`)!.cloneNode(true)
    host.append(uploader, copy('fff-attachment-item-list'), copy('fff-drop-area'))
    document.body.prepend(host)
  })
  await expect(lit.locator('fff-file-uploader input[type="file"]')).toBeAttached()
}

const litUploader = (page: Page) => page.locator('fff-file-uploader')
const litItems = (page: Page) => page.locator('#litHost fff-attachment-item-list')
const litDrop = (page: Page) => page.locator('#litHost fff-drop-area')
const demo = (page: Page, name: string) => page.locator(`[data-demo="${name}"] > *`)

const png = (name: string) => ({
  name,
  mimeType: 'image/png',
  buffer: Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64',
  ),
})

// 견줄 React 요소만 보이게 하고 너비를 Lit 요소에 맞춘다.
const isolate = async (
  lit: Page,
  react: Page,
  litLocator: ReturnType<typeof litItems>,
  name: string,
) => {
  const width = (await litLocator.boundingBox())!.width
  await react.locator('main').evaluate(main => (main.style.visibility = 'hidden'))
  await react.locator(`[data-demo="${name}"]`).evaluate((element, px) => {
    element.style.visibility = 'visible'
    element.style.width = `${px}px`
  }, width)
}

test.describe('FileUploader: Lit과 React가 같다', () => {
  test('접근성 트리와 모양이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    expect(await demo(react, 'uploader').ariaSnapshot()).toBe(await litUploader(lit).ariaSnapshot())
    expect(await demo(react, 'items').ariaSnapshot()).toBe(await litItems(lit).ariaSnapshot())
    expect(await demo(react, 'drop').ariaSnapshot()).toBe(await litDrop(lit).ariaSnapshot())

    for (const [name, litLocator] of [
      ['uploader', litUploader(lit)],
      ['items', litItems(lit)],
      ['drop', litDrop(lit)],
    ] as const) {
      await isolate(lit, react, litLocator, name)
      await expectSamePixels(
        { page: lit, locator: litLocator },
        { page: react, locator: react.locator(`[data-demo="${name}"]`) },
        { padding: 0 },
      )
      await react.locator('main').evaluate(main => (main.style.visibility = ''))
      await react
        .locator(`[data-demo="${name}"]`)
        .evaluate(element => (element.style.visibility = ''))
    }
  })

  test('파일을 고르면 목록과 안내가 같아지고 change로 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await litUploader(lit)
      .locator('input[type="file"]')
      .setInputFiles([png('a.png'), png('b.png')])
    await react
      .locator('[data-demo="uploader"] input[type="file"]')
      .setInputFiles([png('a.png'), png('b.png')])

    expect(await demo(react, 'uploader').ariaSnapshot()).toBe(await litUploader(lit).ariaSnapshot())
    expect(await demo(react, 'uploader').ariaSnapshot()).toContain('2개 파일을 선택했습니다.')

    await isolate(lit, react, litUploader(lit), 'uploader')
    await expectSamePixels(
      { page: lit, locator: litUploader(lit) },
      { page: react, locator: react.locator('[data-demo="uploader"]') },
      { padding: 0 },
    )
    await react.locator('main').evaluate(main => (main.style.visibility = ''))

    // 삭제하면 한 개가 남는다.
    await litUploader(lit).getByRole('button', { name: '삭제' }).first().click()
    await react
      .locator('[data-demo="uploader"]')
      .getByRole('button', { name: '삭제' })
      .first()
      .click()
    expect(await demo(react, 'uploader').ariaSnapshot()).toBe(await litUploader(lit).ariaSnapshot())
    expect(await demo(react, 'uploader').ariaSnapshot()).toContain('1개 파일을 선택했습니다.')
  })

  test('허용하지 않는 형식을 끌어다 놓으면 오류를 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const drop = async (page: Page, target: ReturnType<typeof page.locator>) => {
      await target.evaluate(element => {
        const transfer = new DataTransfer()
        transfer.items.add(new File(['x'], 'doc.txt', { type: 'text/plain' }))
        element.dispatchEvent(
          new DragEvent('drop', {
            bubbles: true,
            cancelable: true,
            composed: true,
            dataTransfer: transfer,
          }),
        )
      })
    }
    await drop(lit, litDrop(lit))
    await drop(react, react.locator('[data-demo="drop"] > div'))

    const litAlert = litDrop(lit).getByRole('alert')
    const reactAlert = demo(react, 'drop').getByRole('alert')
    await expect(litAlert).toHaveText('올릴 수 없는 형식입니다: doc.txt')
    await expect(reactAlert).toHaveText('올릴 수 없는 형식입니다: doc.txt')
  })

  test('재시도 버튼이 retry를 알린다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    await react.getByRole('button', { name: 'sample-report.pdf 다시 업로드' }).click()
    expect(
      await react.evaluate(() => (window as unknown as { events: unknown[] }).events),
    ).toContainEqual({ type: 'retry' })
  })
  test('첨부 목록의 아이콘 이름이 같다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    // icons: 'box'는 아이콘을 빈 상자로 그리므로 이름은 Lit의 fff-icon name 속성과 React의 mask URL로 견준다.
    const litNames = await litItems(lit).evaluate(root => {
      const names: string[] = []
      const walk = (node: Element | ShadowRoot) => {
        for (const child of Array.from(node.children)) {
          if (child.tagName === 'FFF-ICON') names.push(child.getAttribute('name') ?? '')
          walk(child)
          if (child.shadowRoot) walk(child.shadowRoot)
        }
      }
      walk(root)
      return names.sort()
    })
    const reactNames = await demo(react, 'items').evaluate(root =>
      Array.from(root.querySelectorAll('i'))
        .map(icon => /\/([^/]+)\.svg/.exec(icon.style.mask)?.[1] ?? '')
        .sort(),
    )
    expect(litNames).toContain('television-play')
    expect(litNames).toContain('arrows-spin')
    expect(reactNames).toEqual(litNames)
  })

  test('파일을 끌고 영역에 들어오면 테두리와 배경이 바뀐다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    const enter = (target: ReturnType<typeof lit.locator>) =>
      target.evaluate(element => {
        const transfer = new DataTransfer()
        transfer.items.add(new File(['x'], 'a.png', { type: 'image/png' }))
        element.dispatchEvent(
          new DragEvent('dragenter', {
            bubbles: true,
            cancelable: true,
            composed: true,
            dataTransfer: transfer,
          }),
        )
      })
    await enter(litDrop(lit))
    await enter(react.locator('[data-demo="drop"] > div'))

    const colors = (label: ReturnType<typeof lit.locator>) =>
      label.evaluate(element => {
        const style = getComputedStyle(element)
        return `${style.borderTopColor} ${style.backgroundColor}`
      })
    const litColors = await colors(litDrop(lit).locator('label'))
    const reactColors = await colors(react.locator('[data-demo="drop"] label'))
    expect(reactColors).toBe(litColors)
    await litDrop(lit).evaluate(element => element.removeAttribute('dragging'))
    expect(litColors).not.toBe(await colors(litDrop(lit).locator('label')))
  })
  test('multiple이 없으면 끌어다 놓은 파일 중 첫 파일만 받는다', async ({ page: lit, context }) => {
    const react = await context.newPage()
    await open(lit, react)

    // 문서 예제는 모두 multiple이라, Lit 쪽에는 multiple 없는 영역을 만들어 같은 입력을 준다.
    const litNames = await lit.evaluate(() => {
      const area = document.createElement('fff-drop-area') as HTMLElement
      area.setAttribute('accept', '.png')
      document.body.append(area)
      const received: string[][] = []
      area.addEventListener('change', event =>
        received.push((event as CustomEvent<{ files: File[] }>).detail.files.map(f => f.name)),
      )
      const transfer = new DataTransfer()
      transfer.items.add(new File(['x'], 'a.png', { type: 'image/png' }))
      transfer.items.add(new File(['x'], 'b.png', { type: 'image/png' }))
      area.dispatchEvent(
        new DragEvent('drop', {
          bubbles: true,
          cancelable: true,
          composed: true,
          dataTransfer: transfer,
        }),
      )
      return received
    })
    await react.locator('[data-demo="drop-single"] > div').evaluate(element => {
      const transfer = new DataTransfer()
      transfer.items.add(new File(['x'], 'a.png', { type: 'image/png' }))
      transfer.items.add(new File(['x'], 'b.png', { type: 'image/png' }))
      element.dispatchEvent(
        new DragEvent('drop', {
          bubbles: true,
          cancelable: true,
          composed: true,
          dataTransfer: transfer,
        }),
      )
    })

    expect(litNames).toEqual([['a.png']])
    const events = await react.evaluate(() => (window as unknown as { events: unknown[] }).events)
    expect(events).toContainEqual({ type: 'drop-single', detail: ['a.png'] })
  })
})
