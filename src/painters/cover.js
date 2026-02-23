import { createCanvas } from '@napi-rs/canvas'
import { F } from '../utils/fonts.js'
import {
  sc, sy, gradientBg, accentBar, shadowText,
  decorCircle, watermark
} from './base.js'

export function paintCover(W, H, cover, palette, brand) {
  const canvas = createCanvas(W, H)
  const ctx    = canvas.getContext('2d')
  const s  = (v) => sc(W, H, v)
  const yp = (v) => sy(H, v)
  const pad = s(80)

  // 배경
  gradientBg(ctx, W, H, palette.bg1, palette.bg2)

  // 장식 원형
  decorCircle(ctx, W - s(200), -s(100), s(300), 'rgba(92,92,158,0.15)')
  decorCircle(ctx, -s(75),  H - s(150), s(250), 'rgba(61,61,122,0.25)')

  // 상단 바
  accentBar(ctx, W, palette.accent, s(10))

  // 라벨
  ctx.font      = F.label(s(34))
  ctx.fillStyle = palette.accent
  ctx.globalAlpha = 0.9
  ctx.fillText('✦  CLAUDE CODE GUIDE  ✦', pad, yp(155))
  ctx.globalAlpha = 1

  // 메인 타이틀 (Black Han Sans)
  shadowText(ctx, pad, yp(245),
    cover.main, F.title(s(100)), palette.text,
    'rgba(0,0,0,0.45)', s(4), s(5))

  // 서브 타이틀
  shadowText(ctx, pad, yp(360),
    cover.sub, F.title(s(86)), palette.text,
    'rgba(0,0,0,0.35)', s(3), s(4))

  // 구분선
  ctx.fillStyle = palette.highlight
  ctx.fillRect(pad, yp(490), s(200), s(5))

  // 훅 문구
  ctx.font      = F.head(s(44))
  ctx.fillStyle = palette.sub
  ctx.fillText(cover.hook, pad, yp(535))

  // 하단 배너
  ctx.fillStyle = `${palette.accent}99`
  ctx.fillRect(0, H - s(120), W, s(120))
  ctx.font      = F.body(s(32))
  ctx.fillStyle = palette.sub
  ctx.fillText(cover.desc || `${cover.cards}가지 핵심을 카드로 정리했습니다`, pad, H - s(68))

  // 워터마크
  watermark(ctx, W, H, brand, 'COVER', pad, F.label(s(28)), `${palette.accent}CC`)

  return canvas
}
