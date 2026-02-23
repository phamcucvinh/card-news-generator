/**
 * Base Canvas 유틸리티
 * 그라디언트, 쉐도우 텍스트, 하이라이트 파싱 등 공통 함수
 */

/** 스케일 계산 (1080 기준) */
export function sc(W, H, v) {
  return Math.round(v * Math.min(W, H) / 1080)
}

/** 세로 위치 (H 기준) */
export function sy(H, v) {
  return Math.round(v * H / 1080)
}

/** 가로 위치 (W 기준) */
export function sx(W, v) {
  return Math.round(v * W / 1080)
}

/** 상하 선형 그라디언트 배경 */
export function gradientBg(ctx, W, H, color1, color2) {
  const grad = ctx.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, color1)
  grad.addColorStop(1, color2)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)
}

/** 3단 그라디언트 배경 */
export function gradientBg3(ctx, W, H, c1, c2, c3) {
  const grad = ctx.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0,   c1)
  grad.addColorStop(0.5, c2)
  grad.addColorStop(1,   c3)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)
}

/** 상단 액센트 바 */
export function accentBar(ctx, W, color, h = 10) {
  ctx.fillStyle = color
  ctx.fillRect(0, 0, W, h)
}

/** 하단 액센트 바 */
export function bottomBar(ctx, W, H, color, h = 12) {
  ctx.fillStyle = color
  ctx.fillRect(0, H - h, W, h)
}

/** 그림자 텍스트 */
export function shadowText(ctx, x, y, text, font, color, shadowColor = 'rgba(0,0,0,0.35)', offX = 3, offY = 4) {
  ctx.font = font
  ctx.fillStyle = shadowColor
  ctx.fillText(text, x + offX, y + offY)
  ctx.fillStyle = color
  ctx.fillText(text, x, y)
}

/** 원형 배지 (카드 번호) */
export function circleBadge(ctx, cx, cy, r, text, font, bgColor, textColor) {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = bgColor
  ctx.fill()

  ctx.font = font
  ctx.fillStyle = textColor
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, cx, cy + 2)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
}

/** 워터마크 (브랜드 + 번호) */
export function watermark(ctx, W, H, brand, num, pad, font, color) {
  const y = H - sc(W, H, 20)
  ctx.font = font
  ctx.fillStyle = color
  ctx.textAlign = 'left'
  ctx.fillText(brand, pad, y)
  ctx.textAlign = 'right'
  ctx.fillText(`● ${num}`, W - pad, y)
  ctx.textAlign = 'left'
}

/**
 * **굵게** 마크업 파싱 → [{text, bold}] 배열 반환
 */
export function parseBold(line) {
  const parts = line.split(/\*\*(.*?)\*\*/)
  return parts.map((p, i) => ({ text: p, bold: i % 2 === 1 })).filter(p => p.text)
}

/**
 * 인라인 볼드 하이라이트 텍스트 그리기
 */
export function drawHighlightLine(ctx, x, y, line, bodyFont, boldFont, baseColor, hlColor) {
  const parts = parseBold(line)
  let cx = x
  for (const { text, bold } of parts) {
    ctx.font      = bold ? boldFont : bodyFont
    ctx.fillStyle = bold ? hlColor  : baseColor
    ctx.fillText(text, cx, y)
    cx += ctx.measureText(text).width
  }
}

/** 반원형 장식 */
export function decorCircle(ctx, cx, cy, r, color) {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}
