import { join } from 'path'
import { mkdirSync, writeFileSync } from 'fs'
import { loadFonts } from './utils/fonts.js'
import { PALETTE } from './utils/colors.js'
import { OUTPUT_DIR, RATIOS } from './utils/paths.js'
import { paintCover }   from './painters/cover.js'
import { paintContent } from './painters/content.js'
import { paintCta }     from './painters/cta.js'

export class CardNewsGenerator {
  constructor(opts = {}) {
    this.platform = opts.platform || 'instagram'
    this.style    = opts.style    || 'dark'
    this.brand    = opts.brand    || '@claude_code_tips'
    this.outputDir = opts.outputDir || OUTPUT_DIR
    loadFonts()
  }

  /** 팔레트 선택 */
  get palette() {
    return PALETTE[this.style] || PALETTE.dark
  }

  /** 캔버스 크기 */
  get size() {
    return RATIOS[this.platform] || RATIOS['instagram']
  }

  /**
   * 카드뉴스 생성
   * @param {object} content - { cover, cards[], cta }
   * @returns {string} 출력 폴더 경로
   */
  async generate(content) {
    const [W, H] = this.size
    const slug   = this.platform.replace(/[:/\s]/g, 'x')
    const outDir = join(this.outputDir, slug)
    mkdirSync(outDir, { recursive: true })

    const jobs = []

    // 표지
    const coverCanvas = paintCover(W, H, {
      ...content.cover,
      cards: content.cards.length,
    }, this.palette, this.brand)
    jobs.push({ name: 'cover.png', canvas: coverCanvas })

    // 본문 카드
    for (const card of content.cards) {
      const c = paintContent(W, H, card, this.palette, this.brand)
      jobs.push({ name: `${card.num}.png`, canvas: c })
    }

    // CTA
    const ctaCanvas = paintCta(W, H, content.cta, this.palette, this.brand, content.cards.length)
    const ctaNum    = String(content.cards.length + 1).padStart(2, '0')
    jobs.push({ name: `${ctaNum}_cta.png`, canvas: ctaCanvas })

    // 저장
    const results = []
    for (const { name, canvas } of jobs) {
      const buf  = canvas.toBuffer('image/png')
      const path = join(outDir, name)
      writeFileSync(path, buf)
      results.push({ name, path, size: `${W}×${H}` })
    }

    return { outDir, results }
  }
}
