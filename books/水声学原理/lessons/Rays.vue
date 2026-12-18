<script>
export const terms = [
  ['声线', '路径用米（m）标示', '表示声音传播方向的线。沿它走过的距离叫声程。'],
  ['波阵面', '无单位', '同一时刻振动处在同一阶段的点组成的面。这里声线垂直于它。'],
  ['声速梯度', '每米深度的声速变化量（m/s 每米）', '深度向下增加。越深声速越大是正梯度，越深越小是负梯度。'],
  ['掠射角', '度（°）', '声线与水平线的夹角。水平出发时这个角是零。'],
  ['折射', '无单位', '声速在不同位置有差异，声波经过时传播方向可能改变。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const modes = [
  { name: '上快下慢', g: -.08, result: '向下弯', sign: '负梯度' },
  { name: '一样快', g: 0, result: '走直线', sign: '零梯度' },
  { name: '上慢下快', g: .08, result: '向上弯', sign: '正梯度' },
]
const mode = ref(modes[0])
const { progress, playing, toggle, seek } = usePlayback(5200)
const distance = computed(() => Math.round(1500 * progress.value))
// Circular ray for a horizontal launch in a constant vertical sound-speed gradient.
// Rationalized sagitta is well behaved even in the zero-gradient case.
function depth(x) {
  const gx = mode.value.g * x
  return 100 - gx * x / (1500 + Math.sqrt(1500 ** 2 - gx ** 2))
}
const px = x => 61 + .2 * x
const py = z => 42 + z
const line = computed(() => Array.from({ length: 151 }, (_, i) =>
  [px(i * 10), py(depth(i * 10))].join(',')).join(' '))
const stops = computed(() => mode.value.g === 0 ? ['#0a6777', '#0a6777']
  : mode.value.g > 0 ? ['#0a3c62', '#20806e'] : ['#20806e', '#0a3c62'])
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="ray" data-group="声线与折射">
      <h2>同样朝正前方发声，声音会一直水平走吗？</h2>
      <p>同事说“算声场”，用<strong>波动声学</strong>可以求水中各处的声压。想先看声音往哪儿传，可以用<strong>射线声学</strong>画出传播路线。声线图上往右是水平距离，往下是深度。和上一课的声速剖面相比，横轴换了。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §3.2、§3.3 · 图 3-9 · 书页 72、84–86 · PDF 85、97–99。声速梯度见 §2.1.2 · 书页 23–24 · PDF 36–37</p>
    </section>
    <section id="refraction" data-group="声线与折射">
      <h2>哪一侧慢，就往哪一侧弯</h2>
      <div class="theorem">
        <h3>斯涅尔定律（Snell）</h3>
        <p>在静止、水平分层的水中，声速只随深度变化。同一条声线进入声速较高的水层时，会更接近水平。由此可以判断，声速连续变化时，斜着走或水平出发的声线会朝慢的一侧弯。</p>
      </div>
      <figure class="lab">
        <div class="options">
          <button v-for="item in modes" :key="item.name" :aria-pressed="item.g === mode.g" @click="mode = item">{{ item.name }}</button>
        </div>
        <svg viewBox="0 0 398 298" role="img" :aria-label="`声源在 100 米深处水平发声。当前${mode.name}，声线${mode.result}。横轴是水平距离，纵轴是深度。`">
          <defs>
            <linearGradient id="ray-speed" x2="0" y2="1">
              <stop :stop-color="stops[0]" /><stop offset="1" :stop-color="stops[1]" />
            </linearGradient>
          </defs>
          <rect x="61" y="42" width="300" height="200" rx="4" fill="url(#ray-speed)" />
          <g fill="currentColor" font-size="15">
            <text x="7" y="24">深度 (m)</text><text x="361" y="24" text-anchor="end">由左向右传播 →</text>
            <g v-for="z in [0,50,100,150,200]" :key="z">
              <text x="46" :y="py(z) + 5" text-anchor="end">{{ z }}</text>
              <path :d="`M61 ${py(z)} H361`" stroke="white" :opacity="z === 100 ? .65 : .2" stroke-dasharray="4 4" />
            </g>
            <g v-for="d in [0,500,1000,1500]" :key="d">
              <text :x="px(d)" y="263" text-anchor="middle">{{ d }}</text>
              <path :d="`M${px(d)} 42 V242`" stroke="white" opacity=".2" />
            </g>
            <text x="211" y="288" text-anchor="middle">水平距离 (m)</text>
          </g>
          <g fill="white" font-size="15">
            <text x="76" y="64">上层　{{ 1500 - mode.g * 100 }} m/s</text>
            <text x="76" y="231">下层　{{ 1500 + mode.g * 100 }} m/s</text>
            <text x="71" y="124">声源</text>
          </g>
          <polyline :points="line" fill="none" stroke="#ffe5a3" stroke-width="2" />
          <polyline :points="line" fill="none" stroke="#ffb856" stroke-width="4" pathLength="1" :stroke-dasharray="`${progress} 1`" />
          <rect x="55" y="132" width="13" height="20" rx="3" fill="#0d3750" stroke="#fff" stroke-width="2" />
          <circle :cx="px(distance)" :cy="py(depth(distance))" r="12" fill="#ffda90" opacity=".42" />
          <circle :cx="px(distance)" :cy="py(depth(distance))" r="5" stroke="white" stroke-width="2" fill="#de691c" />
        </svg>
        <div class="metrics">
          <div><small>{{ mode.sign }}</small><b>{{ mode.result }}</b></div>
          <div><small>水平距离</small><b>{{ distance }} m</b></div>
          <div><small>此处深度</small><b>{{ depth(distance).toFixed(1) }} m</b></div>
        </div>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <label class="slider">水平距离<input type="range" min="0" max="1500" step="10" :value="distance" :aria-valuetext="distance + ' 米'" @input="seek($event.target.valueAsNumber / 1500)" /></label>
        </div>
        <figcaption>沿金线看。声源始终水平发声，切换快慢，比较同一水平距离处的深度。这里声速随深度均匀变化，纵向放大了 5 倍，方便看弯曲。</figcaption>
      </figure>
      <p>声线向上或向下弯，没碰到任何东西也能改变方向。这就是折射。图中假定波长远小于水体特性发生明显变化的尺度，此时用声线近似比较合适。</p>
      <p class="source">原书 §3.4.1–3.4.3 · 图 3-15、式 3-100 · 书页 95–97 · PDF 108–110</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>给剖面预览加一句方向提示</h2>
      <LessonExample label="程序题 · 水平出发后往哪边弯">
        <p>某层水的上边界声速为每秒 1492 米，下边界为每秒 1508 米，中间均匀变化。声线在层内水平出发。用 Python 比较上下声速，输出向上弯、向下弯或走直线。</p>
        <p class="source">自编应用 · 原书 §3.4.1 · 书页 95–96 · PDF 108–109</p>
        <template #solution>
          <p>上层声速更低，因此声线向上弯。</p>
          <pre><code>top, bottom = 1492, 1508
if top &lt; bottom:
    print("向上弯")
elif top &gt; bottom:
    print("向下弯")
else:
    print("走直线")</code></pre>
          <p>整条剖面中间有转折时，要分层判断。只比较海面和海底会漏掉中间的变化。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 490px; margin-top: 12px; }
</style>
