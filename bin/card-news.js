#!/usr/bin/env node
import { Command }          from 'commander'
import chalk                 from 'chalk'
import ora                   from 'ora'
import { CardNewsGenerator } from '../src/generator.js'
import { CLAUDE_CODE, emptyTemplate } from '../src/content/templates.js'

const program = new Command()

program
  .name('card-news')
  .description('SNS 카드뉴스 자동 생성기 🎨')
  .version('1.0.0')
  .argument('[topic]', '카드뉴스 주제 (기본: 클로드 코드 활용법)')
  .option('-p, --platform <platform>', '플랫폼: instagram|story|youtube|twitter|linkedin', 'instagram')
  .option('-s, --style <style>',       '스타일: dark|light|gradient', 'dark')
  .option('-c, --cards <n>',           '카드 장수 (3~10)', '5')
  .option('-b, --brand <name>',        '브랜드명', '@claude_code_tips')
  .option('-o, --output <dir>',        '출력 폴더')
  .action(async (topic, opts) => {
    console.log()
    console.log(chalk.bold.magenta('  ╔══════════════════════════════╗'))
    console.log(chalk.bold.magenta('  ║  카드뉴스 생성기  Node.js v1 ║'))
    console.log(chalk.bold.magenta('  ╚══════════════════════════════╝'))
    console.log()

    // 설정 출력
    console.log(chalk.cyan('  📐 플랫폼 :'), chalk.white(opts.platform))
    console.log(chalk.cyan('  🎨 스타일  :'), chalk.white(opts.style))
    console.log(chalk.cyan('  📇 브랜드  :'), chalk.white(opts.brand))
    console.log()

    // 콘텐츠 선택
    let content
    if (!topic || topic === '클로드 코드' || topic === '클로드 코드 활용법') {
      content = CLAUDE_CODE
      console.log(chalk.green('  ✦ 기본 템플릿: 클로드 코드 활용법'))
    } else {
      content = emptyTemplate(topic, parseInt(opts.cards, 10))
      console.log(chalk.green(`  ✦ 커스텀 주제: ${topic}`))
    }
    console.log()

    const spinner = ora({ text: '이미지 생성 중...', color: 'magenta' }).start()

    try {
      const gen = new CardNewsGenerator({
        platform:  opts.platform,
        style:     opts.style,
        brand:     opts.brand,
        outputDir: opts.output,
      })

      const { outDir, results } = await gen.generate(content)

      spinner.succeed(chalk.green('생성 완료!'))
      console.log()
      console.log(chalk.bold('  📁 저장 위치:'), chalk.underline(outDir))
      console.log()

      for (const r of results) {
        console.log(chalk.gray('    ✅'), chalk.white(r.name.padEnd(18)), chalk.dim(`(${r.size})`))
      }

      console.log()
      console.log(chalk.bold(`  📊 총 ${results.length}장 생성`))
      console.log()
    } catch (err) {
      spinner.fail(chalk.red('생성 실패'))
      console.error(chalk.red(err.message))
      process.exit(1)
    }
  })

program.parse()
