import express    from 'express'
import cors       from 'cors'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { readdirSync, existsSync } from 'fs'
import { CardNewsGenerator }       from './src/generator.js'
import { CLAUDE_CODE, emptyTemplate } from './src/content/templates.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUTPUT_DIR = '/mnt/c/Users/SAMSUNG/Desktop/저작권/card-news-output'

const app = express()
app.use(cors())
app.use(express.json())

// 생성된 이미지 정적 서빙
app.use('/output', express.static(OUTPUT_DIR))

// 프론트엔드 HTML 서빙
app.use(express.static(join(__dirname, 'public')))

// ── API: 카드뉴스 생성 ─────────────────────────────────────
app.post('/api/generate', async (req, res) => {
  try {
    const {
      topic    = '',
      platform = 'instagram',
      style    = 'dark',
      cards    = 5,
      brand    = '@claude_code_tips',
    } = req.body

    // 콘텐츠 선택
    const content = (!topic || topic.includes('클로드 코드'))
      ? CLAUDE_CODE
      : emptyTemplate(topic, parseInt(cards))

    const gen = new CardNewsGenerator({ platform, style, brand })
    const { outDir, results } = await gen.generate(content)

    // 웹 접근 가능한 URL로 변환
    const slug = platform.replace(/[:/\s]/g, 'x')
    const images = results.map(r => ({
      name: r.name,
      url:  `/output/${slug}/${r.name}`,
      size: r.size,
    }))

    res.json({ ok: true, images, platform, style })
  } catch (err) {
    console.error(err)
    res.status(500).json({ ok: false, error: err.message })
  }
})

// ── API: 플랫폼 목록 ───────────────────────────────────────
app.get('/api/platforms', (_, res) => {
  res.json([
    { id: 'instagram', label: 'Instagram',  size: '1080×1080', icon: '📷' },
    { id: 'story',     label: 'Story/Reels',size: '1080×1920', icon: '📱' },
    { id: 'youtube',   label: 'YouTube',    size: '1920×1080', icon: '▶️'  },
    { id: 'twitter',   label: 'Twitter/X',  size: '1200×675',  icon: '🐦' },
    { id: 'linkedin',  label: 'LinkedIn',   size: '1200×627',  icon: '💼' },
  ])
})

const PORT = process.env.PORT || 4000
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  🎨 카드뉴스 웹 생성기`)
  console.log(`  ✅ http://localhost:${PORT}`)
  console.log(`  ✅ http://172.25.95.189:${PORT}  (WSL IP)\n`)
})
