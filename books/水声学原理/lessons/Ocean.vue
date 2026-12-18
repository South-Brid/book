<script>
export const terms = [
  ['声速', '米每秒（m/s）', '声波每秒在水里走多远。常用 1500 米每秒粗估，实际值会变。'],
  ['水温', '摄氏度（℃）', '水有多冷或多热。普通海水里，盐度和压力相同时，水越暖，声音通常走得越快。'],
  ['盐度', '原书用千分数（‰）', '描述水有多咸。温度和压力相同时，盐度越高，声速通常越大。'],
  ['静压力', '帕斯卡（Pa）', '水在静止时施加的压强。越深压力越大，其他条件不变时声速会增大。'],
  ['声速剖面（SSP）', '深度用 m，声速用 m/s', '按深度排列的一组声速值。看曲线在某个深度偏左还是偏右，就能比较快慢。'],
]
</script>

<script setup>
import { computed } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, seek } = usePlayback(7200)
// Synthetic observations. The cursor and drawn profile use the same linear segments.
const samples = [[0, 1525], [100, 1524], [300, 1510], [500, 1497],
  [750, 1486], [1000, 1480], [1250, 1482], [1500, 1485], [2000, 1492]]
const depth = computed(() => Math.round(progress.value * 2000))
const speed = computed(() => {
  const index = Math.max(1, samples.findIndex(([z]) => z >= depth.value))
  const [z0, c0] = samples[index - 1]
  const [z1, c1] = samples[index]
  return c0 + (depth.value - z0) * (c1 - c0) / (z1 - z0)
})
const x = c => 162 + 3.45 * (c - 1470)
const y = z => 60 + z * .107
const points = samples.map(([z, c]) => [x(c), y(z)].join(',')).join(' ')
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="seawater" data-group="海水中的声速">
      <h2>“今天的剖面导进来了吗？”</h2>
      <p>做测深软件时，这句话通常是在问有没有导入现场测得的<strong>深度和声速配对数据</strong>。同一片海，表层晒热了，深处还很冷，两处的声音走得就不一样快。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §2.1.1–2.1.2 · 图 2-2 · 书页 21–24 · PDF 34–37</p>
    </section>
    <section id="profile" data-group="海水中的声速">
      <h2>向下看深度，向右看声速</h2>
      <p>把探头慢慢放下去。橙点先向左，后来又向右。上层降温会让声速减小，到了更深处，水温变化变小，压力的作用就可能占上风。</p>
      <figure class="lab">
        <div class="lab-header"><strong>探头和声速剖面</strong><small>模拟数据 · 层间按直线连接</small></div>
        <svg viewBox="0 0 400 310" role="img" :aria-label="`探头深度 ${depth} 米，对应声速 ${speed.toFixed(1)} 米每秒。曲线在一千米处最靠左。`">
          <defs>
            <linearGradient id="probe-water" x2="0" y2="1">
              <stop stop-color="#41b2b2" /><stop offset=".45" stop-color="#126a80" /><stop offset="1" stop-color="#082f4e" />
            </linearGradient>
          </defs>
          <g font-size="15" fill="currentColor" text-anchor="middle">
            <text x="73" y="17">深度 (m)</text>
            <text x="264" y="17">声速 (m/s) →</text>
            <rect x="5" y="60" width="94" height="246" rx="5" fill="url(#probe-water)" />
            <path d="M5 60 H99 M15 69 H29 M69 74 H92" stroke="#74d5da" stroke-width="3" />
            <path d="M26 54 L34 42 H70 L78 54Z" fill="#ffac5b" />
            <path d="M52 29 V42 M22 56 H82" stroke="#0c485e" stroke-width="4" />
            <rect x="162" y="60" width="207" height="214" fill="var(--pale)" />
            <g v-for="c in [1470,1490,1510,1530]" :key="c">
              <text :x="x(c)" y="48">{{ c }}</text>
              <line :x1="x(c)" :x2="x(c)" y1="60" y2="274" stroke="#c6dcde" />
            </g>
            <g v-for="z in [0,500,1000,1500,2000]" :key="z">
              <text x="151" :y="y(z) + 5" text-anchor="end">{{ z }}</text>
              <line x1="162" x2="369" :y1="y(z)" :y2="y(z)" stroke="#c6dcde" />
              <path :d="`M87 ${y(z)} h10`" stroke="white" />
            </g>
            <path d="M162 274 V60 H369" fill="none" stroke="#658790" stroke-width="1.6" />
            <polyline :points="points" fill="none" stroke="var(--accent)" stroke-width="3" />
            <circle v-for="[z,c] in samples" :key="z" :cx="x(c)" :cy="y(z)" r="3" fill="var(--accent)" />
            <line x1="52" x2="52" y1="55" :y2="y(depth)" stroke="#05283a" stroke-width="2" />
            <g :transform="`translate(52 ${y(depth)})`">
              <path d="M-10 -11 H10 V10 H-10Z" fill="#ffb261" stroke="#083853" stroke-width="2" />
              <rect x="-13" y="-4" width="26" height="8" fill="white" />
              <circle r="3" fill="#a94b1e" />
              <path d="M16 0 H47" stroke="white" stroke-dasharray="4 3" stroke-width="2" />
            </g>
            <path :d="`M156 ${y(depth)} H${x(speed)} V59`" stroke="var(--copper)" stroke-dasharray="4 4" fill="none" stroke-width="1.7" />
            <circle :cx="x(speed)" :cy="y(depth)" r="6" fill="#e96b27" stroke="white" stroke-width="2" />
            <text x="264" y="301">慢 ←　　　　　→ 快</text>
          </g>
        </svg>
        <div class="metrics">
          <div><small>探头深度</small><b>{{ depth }} m</b></div>
          <div><small>这层水的声速</small><b>{{ speed.toFixed(1) }} m/s</b></div>
        </div>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重新下潜' : '播放下潜' }}</button>
          <button @click="seek(.5)">停在最低声速处</button>
          <label class="slider">探头深度<input type="range" min="0" max="2000" step="10" :value="depth" :aria-valuetext="depth + ' 米'" @input="seek($event.target.valueAsNumber / 2000)" /></label>
        </div>
        <figcaption>从左边探头水平看向橙点，再向上读声速。图中最慢的一层在 1000 米深，实际深度因地点和季节而异。</figcaption>
      </figure>
      <p><strong>读图时别把纵轴当时间。</strong>曲线向左拐，表示下一层水里的声速变小。声音在水里实际走哪条路，要看下一课的声线图。</p>
      <p class="source">原书 §2.1.4–2.1.5 · 图 2-8、2-9 · 书页 28–30 · PDF 41–43</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>给剖面图标出最低声速</h2>
      <LessonExample label="程序题 · 标记最慢的一层">
        <p>导入三行模拟数据。500 米处声速为每秒 1498 米，900 米处为每秒 1482 米，1400 米处为每秒 1488 米。用 Python 找出这三行里声速最小的一行，输出深度和声速。</p>
        <p class="source">自编应用 · 原书 §2.1.5 · 书页 29 · PDF 42</p>
        <template #solution>
          <p>每一行的第一项是深度，要用第二项声速比较。</p>
          <pre><code>rows = [(500, 1498),
        (900, 1482),
        (1400, 1488)]
print(min(rows,
    key=lambda r: r[1]))</code></pre>
          <p>输出的深度为 900 米，声速为每秒 1482 米。测点之间还可能有更低的声速。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 498px; }
</style>
