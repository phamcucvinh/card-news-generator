import { createCanvas } from '@napi-rs/canvas'
import { F } from '../utils/fonts.js'
import {
  sc, sy, gradientBg, accentBar, bottomBar,
  shadowText, circleBadge, drawHighlightLine, watermark
} from './base.js'

export function paintContent(W, H, card, palette, brand) {
  const canvas = createCanvas(W, H)
  const ctx    = canvas.getContext('2d')
  const s  = (v) => sc(W, H, v)
  const yp = (v) => sy(H, v)
  const pad = s(80)

  // 배경 (라이트 계열)
  gradientBg(ctx, W, H, palette.bg1, palette.bg2)

  // 상단 바
  accentBar(ctx, W, palette.accent, s(10))

  // 번호 배지
  circleBadge(
    ctx, pad + s(44), yp(145),
    s(44), card.num,
    F.badge(s(46)), palette.accent, '#FFFFFF'
  )

  // 아이콘 (우상단)
  ctx.font      = F.title(s(76))
  ctx.textAlign = 'right'
  ctx.fillText(card.icon, W - pad, yp(155))
  ctx.textAlign = 'left'

  // 카드 제목 (Noto Sans KR Bold)
  shadowText(ctx, pad, yp(238),
    card.title, F.head(s(62)), palette.text,
    'rgba(0,0,0,0.12)', s(2), s(3))

  // 구분선
  ctx.strokeStyle = `${palette.accent}55`
  ctx.lineWidth   = s(3)
  ctx.beginPath()
  ctx.moveTo(pad, yp(315))
  ctx.lineTo(W - pad, yp(315))
  ctx.stroke()

  // 본문 라인
  let yLine = yp(370)
  const lineH = s(74)
  for (const line of card.lines) {
    if (line.includes('**')) {
      drawHighlightLine(
        ctx, pad, yLine, line,
        F.body(s(40)), F.bold(s(40)),
        palette.text, palette.highlight
      )
    } else {
      ctx.font      = F.body(s(40))
      ctx.fillStyle = palette.text
      ctx.fillText(line, pad, yLine)
    }
    yLine += lineH
  }

  // 하단 바
  bottomBar(ctx, W, H, palette.accent, s(12))

  // 워터마크
  watermark(ctx, W, H, brand, card.num, pad, F.label(s(28)), `${palette.accent}CC`)

  return canvas
}
