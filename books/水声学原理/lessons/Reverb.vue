<script>
export const terms = [
  ['海洋混响', '现象，无单位', '发出的脉冲被许多地方散回来，各路回声在接收端叠成一片，听起来像一段拖尾。'],
  ['体积混响', '现象，无单位', '声波遇到水中的小生物、悬浮颗粒或不均匀的水团，散回的声音叠在一起。'],
  ['界面混响', '现象，无单位', '由水面或海底及其附近的散射体引起，分别叫海面混响、海底混响。'],
  ['混响级', '分贝（dB）', '衡量某一时刻混响有多强。若用水下声压级表示，常以一微帕为参考，还要注明接收频带和时段。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, seek } = usePlayback(6000)
seek(0.36)
const mode = ref(1)
// One SVG unit in the upper panel represents one metre. Propagation speed is 1500 m/s.
const point = (x, y, level) => ({ x, y, range: Math.hypot(x - 26, y - 64), level })
const target = point(176, 64, 1)
const water = Array.from({ length: 52 }, (_, i) =>
  point(60 + i * 4.4, 62 + 42 * Math.sin(i * i + 3.7), .08 + (i * 13 % 11) * .014))
const floor = Array.from({ length: 42 }, (_, i) =>
  point(128 + i * 4.5, 118 + 6 * Math.sin(i * .82) + 2 * Math.sin(i * 3), .14 + (i * 17 % 11) * .012))
const bed = floor.map(p => p.x + ',' + p.y).join(' ')
const scatterers = computed(() => [[], water, floor][mode.value])
const paths = computed(() => [...scatterers.value, target])
const travelled = computed(() => 600 * progress.value)
const returns = computed(() => paths.value.filter(p => travelled.value >= p.range && travelled.value <= p.range * 2))
const along = p => 2 - travelled.value / p.range
// A smoothed illustrative envelope, not a phase-resolved acoustic simulation.
function envelope(points) {
  return Array.from({ length: 301 }, (_, r) => {
    const value = points.reduce((sum, p) => sum + p.level * Math.exp(-(((r - p.range) / 4) ** 2)), 0)
    return (26 + r) + ',' + (238 - 53 * value).toFixed(2)
  }).join(' ')
}
const background = computed(() => envelope(scatterers.value))
const single = envelope([target])
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="reverb" data-group="听懂混响">
      <h2>一声“嘀”出去，许多小回声回来</h2>
      <p>做水下测量时，你想看清一颗标定球。探头发出的声音也照到了周围的水和海底。远近不同的小回声陆续赶到，叠在标定球回波附近，就可能把它盖住。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §6.1.2、§6.1.4 · 图 6-1 · 书页 217–219、221 · PDF 230–232、234</p>
    </section>

    <section id="return-time" data-group="听懂混响">
      <h2>看同一颗球，换一换周围环境</h2>
      <figure class="lab">
        <div class="options" aria-label="散射来源">
          <button v-for="(label, i) in ['只看球', '加水中颗粒', '加粗糙海底']" :key="i"
            type="button" :aria-pressed="mode === i" @click="mode = i">{{ label }}</button>
        </div>
        <svg viewBox="0 0 356 282" role="img" aria-label="一次脉冲传到标定球和许多散射点，回波陆续回到探头。下图画出球的单峰和散射体的连续起伏。">
          <defs>
            <clipPath id="rv-clip"><rect width="356" height="140" rx="10" /></clipPath>
            <linearGradient id="rv-water" x2="0" y2="1"><stop stop-color="#136675"/><stop offset="1" stop-color="#06314d"/></linearGradient>
          </defs>
          <g clip-path="url(#rv-clip)">
            <rect width="356" height="140" fill="url(#rv-water)"/>
            <polygon v-if="mode === 2" :points="'0,140 0,118 ' + bed + ' 356,112 356,140'" fill="#907a60" stroke="#e3ceb4" stroke-width="2"/>
            <path d="M26 64H176" stroke="#dafff6" stroke-dasharray="3 4" opacity=".56"/>
            <circle cx="26" cy="64" :r="travelled" fill="none" stroke="#83ede4" stroke-width="3" />
            <circle v-for="(p,i) in scatterers" :key="i" :cx="p.x" :cy="p.y" r="2.3" fill="#8dcaca" />
            <g v-for="p in returns" :key="p.x + '-' + p.y">
              <circle :cx="26+(p.x-26)*along(p)" :cy="64+(p.y-64)*along(p)"
                :r="p === target ? 5 : 2.4" :fill="p === target ? '#ffab64' : '#d8fffc'" />
            </g>
            <rect x="15" y="47" width="11" height="34" rx="5" fill="white"/>
            <circle cx="176" cy="64" r="8" fill="#ffad68" stroke="white" stroke-width="1.6"/>
            <g fill="white" font-size="13">
              <text x="6" y="37">探头</text>
              <rect x="142" y="76" width="68" height="22" rx="5" fill="#07344a"/>
              <text x="176" y="92" text-anchor="middle">标定球</text>
            </g>
          </g>
          <g font-size="13" fill="var(--deep)">
            <text x="6" y="161">相对幅度</text>
            <text x="176" y="176" text-anchor="middle" fill="var(--copper)">球的回波</text>
            <text v-if="mode" x="277" y="192" text-anchor="middle" fill="var(--plot)">{{ mode === 1 ? '体积混响' : '海底混响' }}</text>
            <path d="M26 171V238H326" fill="none" stroke="var(--axis)"/>
            <polyline v-if="mode" :points="background" stroke="var(--plot)" fill="#d4f2ef" stroke-width="1.9"/>
            <polyline :points="single" stroke="var(--copper)" fill="none" stroke-width="2.4"/>
            <line :x1="26+travelled/2" :x2="26+travelled/2" y1="180" y2="238" stroke="var(--deep)" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text v-for="ms in [0,100,200,300,400]" :key="ms" :x="26+.75*ms" y="255" text-anchor="middle">{{ ms }}</text>
            <text x="176" y="276" text-anchor="middle">发出后经过的时间 (ms)</text>
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <button type="button" @click="seek(.5)">停在球的回波</button>
          <label class="slider">时间 <MathFormula :tex="Math.round(400*progress) + '\\,\\mathrm{ms}'" />
            <input type="range" min="0" max="400" :value="progress*400" @input="seek($event.target.value / 400)"/>
          </label>
        </div>
        <figcaption>上方的弧线是传出去的声音，亮点是返回的声音。下方橙峰固定在 <MathFormula tex="200\,\mathrm{ms}" />，青色起伏随环境改变。为了看清来源，图中分开画两种回声的外轮廓，实际接收时它们会叠在一起。</figcaption>
      </figure>
      <p>图中球距探头 <MathFormula tex="150\,\mathrm{m}" />，示意声速为每秒 1500 米。混响出现的早晚，取决于散射体离探头多远。海底混响也可能与球的回波同时到达。</p>
      <p class="source">原书 §6.2、§6.4、§6.5 · 书页 221、234、239 · PDF 234、247、252。动画为自编示意。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>回放时，别把最高峰直接标成球</h2>
      <LessonExample label="程序题 · 标出值得复查的峰">
        <p>根据标定距离，预计球的回波在发出后 195 至 205 毫秒之间到达，包含两端。一条记录在 175、198、203、240 毫秒出现峰值。用 Python 列出时间符合的峰。只看时刻，能确定哪一个来自球吗？</p>
        <template #solution>
          <pre><code>peaks_ms = [175, 198, 203, 240]
for t in peaks_ms:
    if 195 &lt;= t &lt;= 205:
        print(t)</code></pre>
          <p>198 和 203 毫秒都符合。混响也能落在这段时间里，可以再对照拿走标定球后的记录，看看哪些峰仍然存在。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 512px; margin-top: .85rem; }
</style>
