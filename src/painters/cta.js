import { createCanvas } from '@napi-rs/canvas'
import { F } from '../utils/fonts.js'
import {
  sc, sy, gradientBg3, accentBar, shadowText,
  decorCircle, watermark
} from './base.js'

export function paintCta(W, H, cta, palette, brand, totalCards) {
  const canvas = createCanvas(W, H)
  const ctx    = canvas.getContext('2d')
  const s  = (v) => sc(W, H, v)
  const yp = (v) => sy(H, v)
  const pad = s(80)

  // 그라디언트 배경 (3단)
  const c1 = palette.bg2 || palette.bg1
  const c2 = palette.accent
  gradientBg3(ctx, W, H, c1, palette.accent, c1)

  // 장식 원
  decorCircle(ctx, W / 2, H / 2, s(300), 'rgba(255,255,255,0.06)')
  decorCircle(ctx, W / 2, H / 2, s(480), 'rgba(255,255,255,0.03)')

  // 상단 바
  accentBar(ctx, W, 'rgba(255,255,255,0.3)', s(12))

  // 메인 CTA (Black Han Sans)
  ctx.font = F.title(s(60))
  const mainW = ctx.measureText(cta.main).width
  shadowText(ctx, (W - mainW) / 2, yp(330),
    cta.main, F.title(s(60)), '#FFFFFF',
    'rgba(0,0,0,0.4)', s(3), s(3))

  // 서브 문구
  ctx.font = F.body(s(38))
  const subW = ctx.measureText(cta.sub).width
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.fillText(cta.sub, (W - subW) / 2, yp(425))

  // 구분선
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.fillRect((W - s(160)) / 2, yp(470), s(160), s(4))

  // 해시태그
  ctx.font = F.bold(s(32))
  const tagW = ctx.measureText(cta.tags).width
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.fillText(cta.tags, (W - tagW) / 2, yp(516))

  // 워터마크
  const numStr = String(totalCards + 1).padStart(2, '0')
  watermark(ctx, W, H, brand, numStr, pad, F.label(s(28)), 'rgba(255,255,255,0.5)')

  return canvas
}
