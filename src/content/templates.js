/**
 * 기본 콘텐츠 템플릿
 * 주제별 카드 구성 반환
 */

/** 클로드 코드 활용법 */
export const CLAUDE_CODE = {
  cover: {
    main: '클로드 코드',
    sub:  '활용법 완전 정복',
    hook: '지금 바로 써보세요 🚀',
  },
  cards: [
    { num:'01', icon:'🤖', title:'클로드 코드란?',
      lines:['터미널에서 실행하는','**AI 코딩 에이전트**','파일 편집·명령 실행을','자동으로 처리합니다'] },
    { num:'02', icon:'⚡', title:'핵심 슬래시 명령어',
      lines:['/build  → 프로젝트 빌드','/analyze → **코드 분석**','/implement → 기능 구현','/improve → 품질 개선'] },
    { num:'03', icon:'🔀', title:'멀티에이전트 활용',
      lines:['복잡한 작업을','**여러 에이전트**가','동시에 병렬 처리','시간을 70% 절약'] },
    { num:'04', icon:'🧩', title:'스킬 시스템',
      lines:['SKILL.md 파일 하나로','**커스텀 기능** 추가','카드뉴스·인포그래픽 등','무한 확장 가능'] },
    { num:'05', icon:'💡', title:'--think 플래그',
      lines:['복잡한 문제엔','**--think-hard** 사용','더 깊은 분석이 필요하면','--ultrathink 적용'] },
  ],
  cta: {
    main: '저장하고 다시 보세요 📌',
    sub:  '도움이 됐다면 공유해주세요',
    tags: '#ClaudeCode  #AI코딩  #개발생산성',
  },
}

/**
 * 빈 템플릿 생성 (커스텀 주제용)
 * @param {string} topic - 주제
 * @param {number} count - 카드 수
 */
export function emptyTemplate(topic, count = 5) {
  return {
    cover: {
      main: topic,
      sub:  '핵심 정리',
      hook: '지금 바로 확인하세요 🚀',
    },
    cards: Array.from({ length: count }, (_, i) => ({
      num:   String(i + 1).padStart(2, '0'),
      icon:  ['📌','⚡','🔑','💡','🎯','🚀','✅','🔥','📊','🌟'][i % 10],
      title: `핵심 포인트 ${i + 1}`,
      lines: ['내용을 입력하세요','**강조** 텍스트 가능','최대 4줄 권장',''],
    })),
    cta: {
      main: '저장하고 다시 보세요 📌',
      sub:  '도움이 됐다면 공유해주세요',
      tags: `#${topic.replace(/\s/g, '')}  #카드뉴스  #정보공유`,
    },
  }
}
