# 学习书架

Vue 3 + Vite 本地学习项目。首页可打开《高等数学》《英语词汇》《模电基础》《声学基础》和《水声学原理》。英语读本按原课板书顺序编排，每个单词一张卡，默认收起释义，支持逐词朗读和回看。

## 本地运行

使用 Node.js 22.12 或兼容的新版本，在仓库根目录执行：

```sh
npm ci
npm run dev
```

打开 http://127.0.0.1:5173 。用 `npm run build` 生成 `dist/`，用 `npm run preview` 预览构建结果。静态部署时将应用路由回退至 index.html。

## 维护课程

每本书在 `books/` 下有独立文件夹，文件夹里的 `book.js` 登记这本书。书架会自动找到 `books/*/book.js`，加书、加课都不用改 `src/`。

加一课时，在该书的 `book.js` 的 `lessons` 里加一项，写 `slug`、`group`、`number`、`title`、`description` 和 `load`。有原课视频时再填 `source` 和 `duration`。所有课都填有时长时，书架和目录才显示全书总时长。`load` 是按需加载讲义的函数，例如 `() => import('./lessons/Derivatives.vue')`，打开这一课时才下载它。相邻且 `group` 同名的课在首页、目录页和顶栏菜单里合为一组，新的一章只要换一个 `group` 名。

加一本书：新建 `books/书名/book.js`，默认导出 `title`、`path`、`author`、`edition`、`format`、`lessons`，以及下面几项。

- `order`：在书架上的先后。
- `colors`：`accent`、`tint`、`deep` 三个颜色，分别用于强调色、浅底和深色标题块。
- `mark`：封面上的装饰字样，如 `lim`。
- `outline: 'chips'`：可选，鸟瞰图把当前小节的条目排成一行行小标签，适合单词。

讲义里每个 `<section>` 的 `data-group` 决定它在「本课鸟瞰图」中归入哪一组，相邻且同名的小节合为一组。小节标题写成「定义 2 · 名称」时，鸟瞰图把圆点前的类别显示为标签。回看链接统一写 `class="tc"`，文字只留时间。

- `books/高等数学/` 的 `lessons/` 存放各课讲义，`assets/plots/` 存放配图，`绘图/` 存放对应的 Python 脚本。`离线版/` 中的三份 HTML 可直接双击阅读。
- `books/英语词汇/` 的 `lessons/` 存放词汇读本、词条和练习。词卡用浏览器的英语语音朗读单词和例句；缺少英语音色或合成失败时，分别播放 `音频/` 和 `例句音频/` 中的备用 MP3。双读音示范使用预制音频。例句录音以英文句子命名，转为小写，连续的非字母数字字符用一个连字符分隔，首尾不留连字符。
- `books/模电基础/` 存放自编的图解讲义。第一章用本地交互图演示硅晶格中的载流子、PN 结的形成与偏置、二极管的伏安特性及微变等效电路。第三节的串联电路和半波整流题共用 `SeriesCircuit.vue`。第四节用 `DiodeTangent.vue` 对照工作点与切线，用 `SmallSignalCircuit.vue` 绘制原电路和两种分析通路。
- [声学基础](books/声学基础/) 覆盖第三版 11 章，共 14 课，入口为 `/books/acoustics`。从读取波形、认识声压到水下衰减、非线性和固体中的波。
- [水声学原理](books/水声学原理/) 覆盖第三版 9 章，共 9 课，入口为 `/books/underwater-acoustics`。从声呐的收发过程到海洋声学层析。

两本声学教材均按原书章号编排，显示印刷页和对应扫描件的 PDF 页码。动画用模拟数据，正文列出术语、单位和物理含义。课堂程序题和练习的解答默认折叠。讲义具名导出 `terms`，每条依次填写名称、单位、通俗释义。在正文相应位置用 `Concepts` 显示同一组词条。目录的 `TermLookup` 会在使用时自动汇总并链接到对应讲义。

## 高数章首汇总

《高等数学》每章目录第一项是「本章汇总」。各课标题旁的同名链接直达该课的表格，表格中的知识点链接回正文。汇总不计入课号和时长。

新增高数课程时，在 `books/高等数学/reviews/` 对应章节文件中按原课顺序补上以课程 `slug` 为键的表格。同类知识点放在一张表中，每行依次写正文小节的 `id`、知识点名称、LaTeX 公式或公式数组、含义与适用条件。只收录复习要点，例题和解答保留在正文。新章在高数 `book.js` 的 `reviews` 中按章名登记加载函数。

在项目根目录运行 `node scripts/update-reviews.js`，将同一份表格嵌入已有的离线 HTML。没有对应离线文件的课仍显示知识点和公式，不生成无效链接。

## 讲义公式库

在任意 Vue 讲义中使用全局组件 `<MathFormula>`。`tex` 接受 LaTeX，`display` 用于独立成行的推导。静态属性里的反斜杠只写一次。

```vue
<MathFormula tex="\frac{n}{n+1}" />
<MathFormula display tex="\lim_{x\to1}\frac{2x^2-x+3}{x+1}=2" />
```

| 用途 | LaTeX 写法 |
| --- | --- |
| 分式 | `\frac{a}{b}` |
| 极限 | `\lim_{x\to0} f(x)` |
| 平方根、立方根 | `\sqrt{x}`、`\sqrt[3]{x}` |
| 求和、积分 | `\sum_{k=1}^{n} k`、`\int_a^b f(x)\,dx` |
| 集合与希腊字母 | `\mathbb{R}`、`\in`、`\varepsilon`、`\delta` |

组件使用本地 KaTeX 生成 MathML。完整命令可查 [KaTeX 符号表](https://katex.org/docs/supported.html)。
