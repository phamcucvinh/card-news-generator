import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)

export const FONT_DIR   = '/mnt/c/Users/SAMSUNG/Desktop/저작권/card-news-skill/fonts'
export const OUTPUT_DIR = '/mnt/c/Users/SAMSUNG/Desktop/저작권/card-news-output'

export const FONTS = {
  black:  join(FONT_DIR, 'BlackHanSans.ttf'),
  noto_b: join(FONT_DIR, 'NotoSansKR-Bold.otf'),
  noto_r: join(FONT_DIR, 'NotoSansKR-Regular.otf'),
  bold:   join(FONT_DIR, 'Pretendard-Bold.otf'),
  semi:   join(FONT_DIR, 'Pretendard-SemiBold.otf'),
  reg:    join(FONT_DIR, 'Pretendard-Regular.otf'),
  emoji:  join(FONT_DIR, 'NotoColorEmoji.ttf'),
}

export const RATIOS = {
  'instagram': [1080, 1080],
  'story':     [1080, 1920],
  'youtube':   [1920, 1080],
  'twitter':   [1200,  675],
  'linkedin':  [1200,  627],
  '1:1':       [1080, 1080],
  '9:16':      [1080, 1920],
  '16:9':      [1920, 1080],
  '4:3':       [1440, 1080],
  '3:4':       [1080, 1440],
}
