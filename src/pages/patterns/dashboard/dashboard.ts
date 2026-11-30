import { html, render } from 'lit'

import type { IconName } from '@/components/common/icon/icon-names'

import { ICON_NAMES } from '@/components/common'
import { renderPage } from '@/components/layouts/base-layouts'

type Period = 'week' | 'month' | 'quarter'

const periods: Record<Period, { label: string; comparison: string }> = {
  week: { label: '주간', comparison: '지난주' },
  month: { label: '월간', comparison: '지난달' },
  quarter: { label: '분기', comparison: '지난 분기' },
}

const periodOptions = (Object.keys(periods) as Period[]).map(period => ({
  value: period,
  label: periods[period].label,
}))

const defaultPeriod: Period = 'quarter'

const componentGroups = [
  { label: '공통', tone: 'pink', count: 113 },
  { label: '도메인', tone: 'orange', count: 75 },
  { label: '오버레이', tone: 'cyan', count: 14 },
  { label: '레이아웃', tone: 'purple', count: 10 },
] as const

// 통계 카드의 컴포넌트 수와 구성 차트가 같은 합계를 쓴다.
const componentTotal = componentGroups.reduce((sum, { count }) => sum + count, 0)

const componentGroupItems = componentGroups.map(({ label, tone, count }) => ({
  label,
  tone,
  share: (count / componentTotal) * 100,
  value: `${count}개`,
}))

const accessibilityWarningCount = 7

type SystemStat = {
  icon: IconName
  label: string
  unit: string
  value: number
  /** 기간마다 비교하는 바로 앞 기간의 값 */
  previous: Record<Period, number>
  caption: string
}

const systemStats: SystemStat[] = [
  {
    icon: ICON_NAMES.CUBE_SCAN,
    label: '컴포넌트',
    unit: '개',
    value: componentTotal,
    previous: { week: 211, month: 208, quarter: 200 },
    caption: '커스텀 엘리먼트 기준',
  },
  {
    icon: ICON_NAMES.DOCUMENT,
    label: '문서 페이지',
    unit: '개',
    value: 34,
    previous: { week: 33, month: 32, quarter: 31 },
    caption: '패턴 25개 별도',
  },
  {
    icon: ICON_NAMES.PALETTE,
    label: '디자인 토큰',
    unit: '개',
    value: 148,
    previous: { week: 150, month: 153, quarter: 156 },
    caption: '테마 3벌에 공통 적용',
  },
  {
    icon: ICON_NAMES.WARNING,
    label: '접근성 경고',
    unit: '건',
    value: accessibilityWarningCount,
    previous: { week: 8, month: 9, quarter: 10 },
    caption: '자동 검사 기준',
  },
]

const trends = {
  up: { icon: ICON_NAMES.TREND_UP, tone: 'red', direction: '증가' },
  down: { icon: ICON_NAMES.TREND_DOWN, tone: 'blue', direction: '감소' },
} as const

const changeFormat = new Intl.NumberFormat('ko-KR', {
  style: 'percent',
  signDisplay: 'exceptZero',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const renderStatCard = (
  { icon, label, unit, value, previous, caption }: SystemStat,
  period: Period,
) => {
  const previousValue = previous[period]
  const difference = value - previousValue
  const trend = trends[difference > 0 ? 'up' : 'down']
  const { comparison } = periods[period]
  const summary = `${comparison}보다 ${Math.abs(difference)}${unit} ${trend.direction}`

  return html`
    <fff-surface variant="outlined" radius="large">
      <fff-flex direction="column" gap="3">
        <fff-avatar variant="secondary" size="40" icon=${icon}></fff-avatar>
        <fff-flex direction="column" gap="1">
          <fff-flex direction="column" gap="0">
            <fff-text size="12">${label}</fff-text>
            <fff-text size="24" weight="bold">${value.toLocaleString()}</fff-text>
          </fff-flex>
          <fff-tag icon=${trend.icon} tone=${trend.tone}>
            ${changeFormat.format(difference / previousValue)}
          </fff-tag>
        </fff-flex>
        <fff-flex direction="column" gap="0">
          <fff-text size="12" color="light">${summary}</fff-text>
          <fff-text size="12" color="light">${caption}</fff-text>
        </fff-flex>
      </fff-flex>
    </fff-surface>
  `
}

const releaseVersion = 'v2.4'

/** 단위는 KB. low 아래가 적정 구간, high 위가 경고 구간이다. */
const bundle = { size: 187, budget: 200, low: 100, high: 180 }
const bundleShare = Math.round((bundle.size / bundle.budget) * 100)

// 마감이 가까운 순서로 둔다.
const tasks = [
  {
    icon: ICON_NAMES.WARNING,
    label: `접근성 경고 ${accessibilityWarningCount}건 확인`,
    description: '오늘 오전 11:00까지',
  },
  { icon: ICON_NAMES.CUBE_SCAN, label: '새 계열 제안 2건 검토', description: '오늘 오후 2:00까지' },
  {
    icon: ICON_NAMES.DOCUMENT,
    label: `${releaseVersion} 릴리스 노트 작성`,
    description: '오늘 오후 4:00까지',
  },
]

const main = html`
  <fff-main>
    <fff-page-header heading="🌙 Tender is the night.">
      <fff-button-group slot="action">
        <fff-button icon=${ICON_NAMES.IMPORT}>토큰 가져오기</fff-button>
        <fff-button variant="primary">컴포넌트 추가</fff-button>
      </fff-button-group>
    </fff-page-header>

    <fff-flex direction="column" gap="section">
      <fff-flex direction="column" gap="4">
        <fff-toggle-button-group
          id="dashboard-period"
          aria-label="기간"
          value=${defaultPeriod}
          .options=${periodOptions}
        ></fff-toggle-button-group>

        <fff-grid id="system-stats" columns="4" gap="4"></fff-grid>

        <fff-grid columns="2" gap="4">
          <fff-surface variant="outlined" radius="large">
            <fff-flex direction="column" gap="4">
              <fff-flex justify-content="space-between" align-items="flex-start" gap="4">
                <fff-text-block
                  level="3"
                  heading="오늘 할 일"
                  description="마감이 가까운 업무부터 확인하세요."
                ></fff-text-block>
                <fff-tag>${`${tasks.length}건`}</fff-tag>
              </fff-flex>
              <fff-menu-item-group size="large">
                ${tasks.map(
                  ({ icon, label, description }) => html`
                    <fff-menu-item-action
                      size="medium"
                      icon=${icon}
                      trailing-icon=${ICON_NAMES.FORWARD}
                      label=${label}
                      description=${description}
                    ></fff-menu-item-action>
                  `,
                )}
              </fff-menu-item-group>
            </fff-flex>
          </fff-surface>
          <fff-surface variant="outlined" radius="large">
            <fff-flex direction="column" gap="4">
              <fff-text-block
                level="3"
                heading="컴포넌트 구성"
                description="전체 ${componentTotal}개"
              ></fff-text-block>
              <fff-chart-stacked-bar .items=${componentGroupItems}></fff-chart-stacked-bar>
              <fff-chart-legend .items=${componentGroupItems}></fff-chart-legend>
            </fff-flex>
          </fff-surface>
        </fff-grid>

        <fff-surface variant="outlined" radius="large">
          <fff-flex direction="column" gap="4">
            <fff-text-block
              level="3"
              heading="번들 크기"
              description="${releaseVersion} 예산 ${bundle.budget} KB 중 ${bundle.size} KB 사용"
            ></fff-text-block>
            <meter
              value=${bundle.size}
              min="0"
              max=${bundle.budget}
              low=${bundle.low}
              high=${bundle.high}
              optimum="0"
              aria-label="${releaseVersion} 번들 크기"
            ></meter>
            <fff-flex justify-content="space-between" align-items="center" gap="4">
              <fff-text color="light">${`${bundle.high} KB부터 경고`}</fff-text>
              <fff-text>${`${bundleShare}%`}</fff-text>
            </fff-flex>
          </fff-flex>
        </fff-surface>
      </fff-flex>

      <fff-banner
        variant="ghost"
        heading="새 계열을 제안해 주세요"
        description="기존 기반으로 다루지 못하는 패턴을 발견했다면 알려 주세요."
      >
        <fff-button slot="action" variant="primary">제안하기</fff-button>
      </fff-banner>
    </fff-flex>
  </fff-main>
`

renderPage(main, { initialize: setupPeriod })

// 기간을 바꾸면 통계 카드의 변화율과 비교 기준이 그 기간으로 바뀐다. 값은 현재 합계라 그대로다.
function setupPeriod() {
  const toggle = document.querySelector('#dashboard-period')
  const grid = document.querySelector<HTMLElement>('#system-stats')
  if (!toggle || !grid) return

  const renderStats = (period: Period) => {
    render(
      systemStats.map(stat => renderStatCard(stat, period)),
      grid,
    )
  }

  toggle.addEventListener('change', event => {
    renderStats((event as CustomEvent<{ value: Period }>).detail.value)
  })
  renderStats(defaultPeriod)
}
