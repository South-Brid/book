<script>
export const terms = [
  ['振型（模态形状）', '无单位', '一个部件按某种方式振动时，哪些地方动得多、哪些地方几乎不动。'],
  ['基频', '赫兹（Hz）', '这里指弦能自由振动的最低频率。理想弦还可以按基频的整数倍振动。'],
  ['波节', '位置用米（m）', '在某个振型下始终不动的位置。换一个振型，波节可能会换地方。'],
  ['波腹', '位置用米（m）', '在这个振型下，来回摆动幅度最大的位置。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback.js'
import { trace } from './signal.js'
import './acoustics.css'

const { progress, playing, toggle, reset } = usePlayback(3200, true)
const mode = ref(1)
const position = ref(50)
const shapeAt = x => Math.sin(Math.PI * mode.value * x)
const swingAt = t => Math.cos(2 * Math.PI * mode.value * t)
const shape = computed(() => Array.from({ length: 121 }, (_, i) => shapeAt(i / 120)))
const local = computed(() => shapeAt(position.value / 100))
const history = computed(() => Array.from({ length: 121 }, (_, i) => local.value * swingAt(i / 120)))
const displacement = computed(() => local.value * swingAt(progress.value))
function restore() {
  reset()
  mode.value = 1
  position.value = 50
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="modes" data-group="弦的振动">
      <h2>同一根弦，有好几种振法</h2>
      <p>把一根均匀的细弦拉紧，固定两头。整根弦可以一起上下摆，也能左半段往上、右半段往下。每种振法都有自己的频率，几种振法还可以同时出现。</p>
      <Concepts :items="terms" />
      <p>同事说“一阶、二阶”，就是把振型按频率从低到高编号。这里的理想弦，一阶有一个波腹，二阶有两个，三阶有三个。</p>
      <p class="source">原书 §2.1.1、§2.1.3 · 图 2-1-3 · 书页 37、40–41 · PDF 51、54–55</p>
      <figure class="lab">
        <div class="lab-header">
          <strong>在弦上选一个测点</strong>
          <div class="options">
            <button v-for="n in 3" :key="n" type="button" :aria-pressed="mode === n" @click="mode = n">{{ n }} 阶</button>
          </div>
        </div>
        <svg viewBox="0 0 376 270" role="img" :aria-label="mode + ' 阶弦振动，橙色测点距左端为全长的 ' + position + '%。下图记录这个点的上下位移。'">
          <g fill="currentColor">
            <text x="28" y="18">弦的形状</text>
            <text x="348" y="18" text-anchor="end" font-weight="700">{{ mode * 100 }} Hz</text>
            <rect x="18" y="34" width="340" height="105" rx="9" fill="var(--pale)" />
            <path d="M28 86 H348" stroke="#86a4b1" stroke-dasharray="3 3" />
            <path d="M24 66 V106 M352 66 V106" stroke="currentColor" stroke-width="8" />
            <g fill="none" stroke="var(--accent)">
              <path v-for="direction in [-1, 1]" :key="direction" :d="trace(shape, 28, 86, 320, direction * 42)" stroke-dasharray="4 3" opacity=".45" />
              <path :d="trace(shape, 28, 86, 320, 42 * swingAt(progress))" stroke-width="3" />
            </g>
            <circle v-for="i in mode + 1" :key="i" :cx="28 + 320 * (i - 1) / mode" cy="86" r="4" />
            <g :transform="'translate(' + (28 + 3.2 * position) + ' 0)'">
              <path d="M0 34 V139" stroke="var(--copper)" stroke-dasharray="3 3" />
              <circle :cy="86 - 42 * displacement" r="6" fill="var(--copper)" stroke="white" stroke-width="1.6" />
            </g>
            <text x="28" y="167" fill="var(--copper)">测点位移（相对值）</text>
            <text x="348" y="167" text-anchor="end">时间（ms）</text>
            <path d="M28 182 H348 M28 242 H348 M188 182 V242" stroke="var(--grid)" />
            <path d="M28 182 V242 M28 212 H348" stroke="var(--axis)" />
            <g text-anchor="end"><text x="22" y="187">上</text><text x="22" y="247">下</text></g>
            <g text-anchor="middle"><text x="28" y="263">0</text><text x="188" y="263">5</text><text x="348" y="263">10</text></g>
          </g>
          <path :d="trace(history, 28, 212, 320, 30)" fill="none" stroke="var(--copper)" stroke-width="2" />
          <circle :cx="28 + 320 * progress" :cy="212 - 30 * displacement" r="4.5" fill="var(--copper)" />
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
          <button type="button" @click="restore">复位</button>
          <label class="slider">
            距左端 {{ position }}%
            <input v-model.number="position" type="range" min="5" max="95" step="5" aria-label="测点在弦上的位置" :aria-valuetext="'距左端为全长的' + position + '%'" />
          </label>
        </div>
        <figcaption>动画逐个展示三种振型，虚线标出摆动范围。选「2 阶」后播放，弦的中点是波节，下方记录成一条直线。把测点拖到 25%，这里是波腹，曲线就出现了。</figcaption>
      </figure>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>频谱上有三个峰，就有三个声源吗？</h2>
      <p>同一根弦就能贡献好几个峰。联调时可以先看峰的位置有没有倍数关系，再核对测点位置和设备结构。水下设备的外壳也有多种振型，频率未必像理想弦这样整齐。</p>
      <LessonExample label="程序题 · 标记可能的谐波">
        <p>测试弦的基频是 100 Hz。程序在 100、200、245、300 Hz 找到峰。只考虑精确的整数倍，列出基频以上可能属于这根弦的谐波频率。</p>
        <template #solution>
          <p>先排除基频本身，再检查频率除以基频有没有余数。</p>
          <pre><code>base = 100
peaks = [100, 200, 245, 300]
print([f for f in peaks if f > base and f % base == 0])</code></pre>
          <p>得到 200 和 300 Hz。这个筛选只提示可能的关联，实际测量还要考虑读数误差。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.lab svg { max-width: 485px; font-size: 15px; }
</style>
