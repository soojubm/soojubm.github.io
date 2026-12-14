import '@/components/common'
import { html } from 'lit'
import { styleMap } from 'lit/directives/style-map.js'

import type { ComponentReferenceItemData } from '@/components/domains/component'
import type { OptionItem } from '@/types'

import { ICON_NAMES } from '@/components/common'
import { code } from '@/components/domains/component'
import '@/components/domains/component/component-notice'

const conversationReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://pair.withgoogle.com/guidebook/',
    label: 'Google PAIR - People + AI Guidebook',
    external: true,
  },
  {
    href: 'https://www.microsoft.com/en-us/haxtoolkit/',
    label: 'Microsoft - HAX Toolkit',
    external: true,
  },
  {
    href: 'https://www.w3.org/TR/wai-aria-1.2/#log',
    label: 'WAI-ARIA 1.2 - log role',
    external: true,
  },
]

// 데모라 동작은 연결하지 않는다. 이벤트를 구독해야 중단·닫기 버튼이 나타난다.

const handleGenerationStop = () => {}

const handleFeedbackDismiss = () => {}

// 말풍선의 max-width가 부모 폭의 비율이라, 내용 폭에 맞춰 줄어드는 카드 안에서는 글이 일찍 줄바꿈된다.
const messageFigureStyles = styleMap({
  width: '100%',
  padding: '0 var(--space-4)',
  boxSizing: 'border-box',
})

const answerFeedbackOptions: OptionItem[] = [
  { value: 'up', icon: ICON_NAMES.THUMBS_UP, label: '도움이 됐어요' },
  { value: 'down', icon: ICON_NAMES.THUMBS_DOWN, label: '도움이 안 됐어요' },
]

export const conversationPanel = html`
  <fff-tab-panel value="conversation">
    <fff-content-section-list>
      <fff-content-section
        heading-level="3"
        heading="대화의 종류"
        description="대화는 상대가 AI인지 사용자인지에 따라 쓰는 구성요소가 달라집니다."
      >
        <fff-flex direction="column" gap="2">
          <fff-tag-group>
            <fff-code-tag tone="orange">AI와 대화</fff-code-tag>
            <fff-code-tag>fff-ai-chat-message</fff-code-tag>
            <fff-code-tag>fff-ai-chat-bubble</fff-code-tag>
            <fff-code-tag>fff-process-status</fff-code-tag>
            <fff-code-tag>fff-chat-source</fff-code-tag>
            <fff-code-tag>fff-chat-confirmation</fff-code-tag>
            <fff-code-tag>fff-chat-feedback</fff-code-tag>
            <fff-code-tag>fff-chat-suggestions</fff-code-tag>
            <fff-code-tag>fff-prompt-input</fff-code-tag>
          </fff-tag-group>
          <fff-tag-group>
            <fff-code-tag tone="pink">사용자와 대화</fff-code-tag>
            <fff-code-tag>fff-my-chat-message</fff-code-tag>
            <fff-code-tag>fff-my-chat-bubble</fff-code-tag>
            <fff-code-tag>fff-participant-chat-message</fff-code-tag>
            <fff-code-tag>fff-participant-chat-bubble</fff-code-tag>
          </fff-tag-group>
        </fff-flex>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="응답의 단계"
        description="한 번의 응답은 생성 중, 응답 완료, 다음 입력 순서로 진행하며 단계마다 보이는 요소가 바뀝니다."
      >
        <fff-flex direction="column" gap="2">
          <fff-tag-group>
            <fff-code-tag tone="purple">생성 중</fff-code-tag>
            <fff-code-tag>fff-ai-chat-bubble</fff-code-tag>
            <fff-code-tag>fff-process-status</fff-code-tag>
            <fff-code-tag>fff-prompt-input</fff-code-tag>
          </fff-tag-group>
          <fff-tag-group>
            <fff-code-tag tone="cyan">응답 완료</fff-code-tag>
            <fff-code-tag>fff-ai-chat-bubble</fff-code-tag>
            <fff-code-tag>fff-chat-source</fff-code-tag>
            <fff-code-tag>fff-chat-attachment</fff-code-tag>
            <fff-code-tag>fff-chat-confirmation</fff-code-tag>
          </fff-tag-group>
          <fff-tag-group>
            <fff-code-tag tone="blue">다음 입력</fff-code-tag>
            <fff-code-tag>fff-chat-feedback</fff-code-tag>
            <fff-code-tag>fff-chat-suggestions</fff-code-tag>
            <fff-code-tag>fff-prompt-input</fff-code-tag>
          </fff-tag-group>
        </fff-flex>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="생성 중"
        description="답이 나오기 전의 기다림을 채우는 단계입니다."
        .texts=${[
          html`
            답이 시작되기 전에는 입력 중임을 알린다. 빈 화면으로 두면 사용자는 요청이 전달됐는지 알
            수 없다. ${code('fff-ai-chat-bubble')}에 ${code('typing')}을 주면 말풍선 자리에서 점으로
            응답을 준비 중임을 보여 준다
          `,
          '진행 단계를 목록으로 보여 준다. 아무 변화가 없으면 사용자는 멈춘 것인지 기다려야 하는 것인지 알 수 없다. 끝낸 단계, 진행 중인 단계, 남은 단계를 한 목록에 두어 지금 위치를 알린다',
        ]}
      >
        <fff-component-example width="narrow">
          <fff-flex direction="column" gap="4">
            <fff-ai-chat-message>
              <fff-ai-chat-bubble typing></fff-ai-chat-bubble>
            </fff-ai-chat-message>
            <fff-process-status
              .items=${[
                { variant: 'success', label: '요청을 확인함' },
                { label: '관련 자료를 탐색함' },
                { variant: 'pending', label: '답변 문장 다듬기' },
              ]}
            ></fff-process-status>
          </fff-flex>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="생성 중단"
        description="답이 만들어지는 동안 사용자가 기다림을 끝낼 수 있게 하는 단계입니다."
        .texts=${[
          html`
            생성을 중단할 수 있게 한다. 잘못 보낸 질문이나 긴 답을 끝까지 기다리게 하면 사용자는
            아무것도 할 수 없다. ${code('fff-prompt-input')}은 ${code('loading')} 동안 전송을 막고,
            ${code('stop')} 이벤트를 구독하면 중단 버튼을 보여 준다
          `,
        ]}
      >
        <fff-component-example width="narrow">
          <fff-prompt-input
            loading
            placeholder="메시지를 입력하세요..."
            @stop=${handleGenerationStop}
          ></fff-prompt-input>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="ChatSource"
        description="답변이 어디에 근거하는지 밝히는 자료입니다."
        .texts=${[
          '근거 자료는 답변 아래에 출처로 붙인다. 답변만 있으면 사용자는 그 내용을 믿어도 되는지 판단할 수 없다. 출처 이름과 설명이 있어야 자료를 열기 전에 어떤 자료인지 알 수 있다',
        ]}
      >
        <fff-component-example width="narrow">
          <fff-chat-source
            href="https://github.com/amzn/style-dictionary"
            heading="Style Dictionary – Amazon"
            description="토큰을 플랫폼별 변수로 변환하는 오픈소스 빌드 시스템입니다."
            label="GitHub"
            icon=${ICON_NAMES.GITHUB}
          ></fff-chat-source>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="승인 요청"
        description="AI가 사용자의 데이터를 바꾸는 일을 하기 전에 허락을 구하는 단계입니다."
        .texts=${[
          '되돌릴 수 없는 작업은 실행하기 전에 승인을 받는다. 삭제처럼 결과를 돌릴 수 없는 일을 사용자 모르게 실행하면 피해를 복구할 수 없다. 승인과 거부를 한 쌍으로 두어 어느 쪽이든 고를 수 있게 한다',
          '요청 문장에 작업의 대상을 구체적으로 적는다. "이 작업" 같은 말로 쓰면 사용자는 무엇을 승인하는지 모른 채 누르게 된다',
        ]}
      >
        <fff-component-example width="narrow">
          <fff-chat-confirmation
            message="example.txt 파일을 삭제하려고 합니다. 이 작업을 승인하시겠어요?"
          ></fff-chat-confirmation>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="ChatMessage"
        description="말한 사람별로 말풍선을 묶어 보여 주는 단위입니다."
      >
        <fff-grid columns="3" gap="6">
          <fff-figure-card
            description="AI의 답은 왼쪽에 놓습니다. 같은 사람이 이어서 한 말은 한 메시지 안에 말풍선으로 쌓고, 시간은 메시지마다 한 번만 보여 줍니다."
          >
            <fff-flex slot="figure" direction="column" style=${messageFigureStyles}>
              <fff-ai-chat-message datetime="2022-05-17T00:00">
                <fff-ai-chat-bubble>안녕하세요</fff-ai-chat-bubble>
              </fff-ai-chat-message>
            </fff-flex>
            <fff-code-tag slot="tags" tone="blue">AI</fff-code-tag>
            <fff-code-tag slot="tags">fff-ai-chat-message</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="내 메시지는 오른쪽에 놓습니다. 같은 사람이 이어서 보낸 말풍선은 한 메시지 안에 묶습니다."
          >
            <fff-flex slot="figure" direction="column" style=${messageFigureStyles}>
              <fff-my-chat-message>
                <fff-my-chat-bubble>확인했어요</fff-my-chat-bubble>
              </fff-my-chat-message>
            </fff-flex>
            <fff-code-tag slot="tags" tone="blue">Me</fff-code-tag>
            <fff-code-tag slot="tags">fff-my-chat-message</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="여럿이 나누는 대화에서는 아바타와 이름을 함께 보여 줘 누가 한 말인지 구별하게 합니다."
          >
            <fff-flex slot="figure" direction="column" style=${messageFigureStyles}>
              <fff-participant-chat-message name="수주" datetime="2022-05-17T00:01">
                <fff-participant-chat-bubble>같이 볼게요</fff-participant-chat-bubble>
              </fff-participant-chat-message>
            </fff-flex>
            <fff-code-tag slot="tags" tone="blue">Participant</fff-code-tag>
            <fff-code-tag slot="tags">fff-participant-chat-message</fff-code-tag>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="대화 평가"
        description="대화 전체가 도움이 되었는지 사용자에게 묻는 단계입니다."
        .texts=${[
          html`
            평가는 닫을 수 있게 한다. 평가 요청이 남아 있으면 사용자가 답을 읽는 자리를 계속
            차지한다. ${code('dismiss')} 이벤트를 구독하면 닫기 버튼을 보여 준다
          `,
        ]}
      >
        <fff-component-example width="narrow">
          <fff-chat-feedback
            question="이번 대화는 어떤가요?"
            @dismiss=${handleFeedbackDismiss}
          ></fff-chat-feedback>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="ChatMessageToolbar"
        description="개별 답변이 도움이 되었는지 그 답변 바로 아래에서 묻는 단계입니다."
        .texts=${[
          html`
            평가는 평가할 답변 바로 아래에 둔다. 대화 끝에서만 물으면 사용자는 어느 답변을 두고 하는
            말인지 기억해야 한다. ${code('fff-chat-message-toolbar')} 안에 엄지 올림·내림을 한 번
            눌러 고르는 버튼으로 둔다
          `,
          '답변을 복사하거나 다시 생성하는 동작을 평가 곁에 둔다. 답이 마음에 들지 않을 때 사용자는 평가를 남기기 전에 다시 받는 쪽을 먼저 찾는다',
          '아이콘만 보이므로 각 버튼의 label이 접근성 이름이 된다. 엄지 아이콘의 뜻을 글로 밝혀 스크린리더도 올림과 내림을 구별한다',
        ]}
      >
        <fff-component-example width="narrow">
          <fff-flex direction="column" gap="2">
            <fff-chat-message-toolbar>
              <fff-toggle-button-group
                hidden-label
                .options=${answerFeedbackOptions}
              ></fff-toggle-button-group>
              <fff-icon-button icon=${ICON_NAMES.COPY} aria-label="답변 복사"></fff-icon-button>
              <fff-icon-button icon=${ICON_NAMES.RETRY} aria-label="다시 생성"></fff-icon-button>
            </fff-chat-message-toolbar>
          </fff-flex>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="ChatSuggestions"
        description="답에 이어서 사용자가 물을 만한 말을 미리 내놓는 단계입니다."
        .texts=${[
          html`
            제안은 버튼으로 내놓는다. 빈 입력창 앞에서는 무엇을 물어야 할지 막힌다.
            ${code('fff-chat-suggestions')} 안에 ${code('fff-chat-suggestion')}을 두면 답에 이어질
            말을 한 번 눌러 대화를 이어 간다
          `,
        ]}
      >
        <fff-component-example width="narrow">
          <fff-chat-suggestions>
            <fff-chat-suggestion>다시 설명해 주세요</fff-chat-suggestion>
            <fff-chat-suggestion icon=${ICON_NAMES.DATE}>일정 잡기</fff-chat-suggestion>
            <fff-chat-suggestion>나중에 할게요</fff-chat-suggestion>
          </fff-chat-suggestions>
        </fff-component-example>
      </fff-content-section>

      <fff-component-notice heading="새 메시지의 자동 스크롤 규칙을 정한다">
        바닥에 있으면 따라 내려가고, 위로 올려 둔 상태에서는 새 메시지를 알리는 방식은 아직 정하지
        않았다
      </fff-component-notice>

      <fff-content-section
        heading-level="3"
        heading="접근성"
        .texts=${[
          html`
            대화 영역은 ${code('role="log"')}로 알린다. 스크린리더가 새 메시지를 따로 찾지 않고도
            읽어 준다. ${code('fff-chat-feed')}가 ${code('role="log"')}와 ${code('aria-label')}을
            직접 갖는다
          `,
          html`
            전송 실패는 ${code('role="alert"')}로 즉시 알린다. 화면을 보지 못하는 사용자도 메시지가
            전달되지 않았다는 사실을 바로 알아야 다시 보낼 수 있다
          `,
          html`
            장식 이모지는 ${code('aria-hidden')}으로 가린다. 스크린리더가 이모지 이름을 읽으면
            문장이 끊겨 들린다
          `,
        ]}
      ></fff-content-section>

      <fff-separator variant="wave" level="section"></fff-separator>
      <fff-component-references .items=${conversationReferences}></fff-component-references>
    </fff-content-section-list>
  </fff-tab-panel>
`
