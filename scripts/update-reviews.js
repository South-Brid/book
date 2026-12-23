// 从项目根目录运行。只替换已有离线课件中的章首汇总，正文保持原样。
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

const folder = new URL('../books/高等数学/离线版/', import.meta.url)
const files = await readdir(folder)
const css = await readFile('src/components/review.css', 'utf8')
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
})
try {
  const { books, groupLessons } = await server.ssrLoadModule('/src/course.js')
  const book = books.find(item => item.title === '高等数学')
  const { default: ReviewTable } = await server.ssrLoadModule('/src/components/ReviewTable.vue')
  const { default: ReviewCards } = await server.ssrLoadModule('/src/components/ReviewCards.vue')
  const { default: MathFormula } = await server.ssrLoadModule('/src/components/MathFormula.vue')
  for (const group of groupLessons(book)) {
    if (!group.review) continue
    const lessons = group.lessons.map(lesson => ({
      ...lesson, file: files.find(file => file === lesson.number + ' ' + lesson.title + '.html'),
    }))
    if (!lessons.some(item => item.file)) continue
    const { default: tables, core } = await group.review()
    for (const current of lessons.filter(item => item.file)) {
      const url = new URL(current.file, folder)
      const source = await readFile(url, 'utf8')
      const content = []
      for (const lesson of lessons) {
        const path = current === lesson ? '' : lesson.file
        content.push('<h3>' + lesson.number + ' · ' + lesson.title + '</h3>')
        // 旧版第二课把奇偶性和周期性放在函数性质一节。
        const place = rows => rows.map(([anchor, ...cells]) =>
          [lesson.slug === 'functions' && anchor === 'parity' ? 'properties' : anchor, ...cells])
        const render = async (component, props) => {
          const app = createSSRApp(component, { ...props, offline: true, path })
          app.component('MathFormula', MathFormula)
          content.push(await renderToString(app))
        }
        await render(ReviewCards, { items: place(core[lesson.slug]) })
        content.push('<details class="review-more"><summary>更多细节与易错点</summary>')
        for (const block of tables[lesson.slug]) {
          await render(ReviewTable, { table: { ...block, rows: place(block.rows) } })
        }
        content.push('</details>')
      }
      const start = '<!-- chapter-review -->'
      const end = '<!-- /chapter-review -->'
      const review = [start, '<style>', css,
        '.offline-review{grid-column:1/-1;min-width:0;margin:16px 0}.offline-review summary{cursor:pointer;color:var(--accent);font-weight:bold;padding:10px 14px;background:var(--panel)}',
        '</style>', '<details class="offline-review"><summary>本章汇总 · ' + group.name + '　公式、含义与适用条件</summary>',
        ...content, '</details>', end].join('\n')
      const before = source.indexOf(start)
      const after = source.indexOf(end)
      if (!source.includes('<main>') || (before >= 0 && after < before) || review.includes('katex-error')) {
        throw new Error('请检查离线版结构和公式 ' + current.file)
      }
      const html = before < 0 ? source.replace('<main>', () => '<main>\n' + review)
        : source.slice(0, before) + review + source.slice(after + end.length)
      if (source !== html) await writeFile(url, html)
      console.log(current.file, source === html ? '已同步' : '已更新')
    }
  }
} finally {
  await server.close()
}
