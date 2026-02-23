import { GlobalFonts } from '@napi-rs/canvas'
import { FONTS } from './paths.js'

let loaded = false

export function loadFonts() {
  if (loaded) return
  GlobalFonts.registerFromPath(FONTS.black,  'BlackHanSans')
  GlobalFonts.registerFromPath(FONTS.noto_b, 'NotoSansKR-Bold')
  GlobalFonts.registerFromPath(FONTS.noto_r, 'NotoSansKR')
  GlobalFonts.registerFromPath(FONTS.bold,   'Pretendard-Bold')
  GlobalFonts.registerFromPath(FONTS.semi,   'Pretendard-Semi')
  GlobalFonts.registerFromPath(FONTS.reg,    'Pretendard')
  GlobalFonts.registerFromPath(FONTS.emoji,  'NotoColorEmoji')
  loaded = true
}

// 이모지 폴백 포함 폰트 스택
const EMOJI = 'NotoColorEmoji'

/** 카드뉴스 역할별 폰트 반환 (이모지 폴백 포함) */
export const F = {
  title:  (size) => `bold ${size}px BlackHanSans, ${EMOJI}`,        // 표지/CTA 타이틀
  head:   (size) => `bold ${size}px NotoSansKR-Bold, ${EMOJI}`,     // 카드 제목
  body:   (size) => `${size}px NotoSansKR, ${EMOJI}`,               // 본문
  bold:   (size) => `bold ${size}px NotoSansKR-Bold, ${EMOJI}`,     // 강조 본문
  label:  (size) => `${size}px Pretendard, ${EMOJI}`,               // 소형 레이블
  badge:  (size) => `bold ${size}px Pretendard-Bold, ${EMOJI}`,     // 배지 번호
}
