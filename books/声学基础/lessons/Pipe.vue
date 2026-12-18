<script>
export const terms = [
  ['入射波', '声压用帕（Pa）', '朝着管子末端传去的那一列波。'],
  ['反射波', '声压用帕（Pa）', '从末端折返回来的那一列波，会与入射波相加。'],
  ['驻波', '无单位', '来回的波叠加后，有些地方总是振幅大，有些地方总是振幅小，强弱位置固定。'],
  ['驻波比', '无单位', '管内最大声压幅值与最小声压幅值之比。没有反射时为 1，理想的完全反射会让最小幅值降到零。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback.js'
import { trace } from './signal.js'
import './acoustics.css'

const { progress, playing, toggle, reset } = usePlayback(2800, true)
const ends = [
  { label: '硬盖封住', r: 1, note: '末端反射回来的声压和入射声压同号，两者相加，末端是声压波腹。' },
  { label: '理想开口', r: -1, note: '这里把开口近似成声压固定为零的边界。反射声压在末端反号，正好抵消入射声压，末端是声压波节。' },
  { label: '无反射', r: 0, note: '没有返程的波，只剩入射波。波峰不断向右走，各位置的声压振幅一样大。' },
]
const end = ref(0)
const distance = ref(0)
const length = 150 // centimetres, one wavelength
const phase = d => 2 * Math.PI * d / length
function pressure(d) {
  const t = 2 * Math.PI * (progress.value + 0.125)
  return Math.cos(t + phase(d)) + ends[end.value].r * Math.cos(t - phase(d))
}
function amplitude(d) {
  const r = ends[end.value].r
  return Math.sqrt(1 + r * r + 2 * r * Math.cos(2 * phase(d)))
}
const sample = fn => Array.from({ length: length + 1 }, (_, i) => fn(length - i))
const wave = computed(() => sample(pressure))
const limits = computed(() => sample(amplitude))
function restore() {
  reset()
  end.value = 0
  distance.value = 0
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="boundary" data-group="管内的声场">
      <h2>从管口折返回来的声音</h2>
      <p>在一根细直管的左端持续发一个音。声波到达右端，可能被吸收，也可能反射回来。探头在管内某一点记录到的，是去程和返程的声压加在一起的结果。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §5.1.1 · 图 5-1-1 · 书页 156–157 · PDF 170–171</p>
      <figure class="lab">
        <div class="lab-header"><strong>换掉管子右端的边界</strong><small>入射声压振幅取 1</small></div>
        <div class="options">
          <button v-for="(item, i) in ends" :key="item.label" type="button" :aria-pressed="end === i" @click="end = i">{{ item.label }}</button>
        </div>
        <svg viewBox="0 0 380 256" role="img" :aria-label="ends[end].label + '，测点距管末端' + distance + '厘米，声压振幅为入射波的' + amplitude(distance).toFixed(2) + '倍。'">
          <g fill="currentColor">
            <text x="42" y="20">入射波</text>
            <path d="M96 15 H136 l-7 -6 m7 6 -7 6" fill="none" stroke="var(--accent)" stroke-width="2" />
            <g v-if="end !== 2">
              <path d="M200 15 H160 l7 -6 m-7 6 7 6" stroke="var(--copper)" stroke-width="2" fill="none" />
              <text x="207" y="20">反射波</text>
            </g>
            <text x="342" y="20" text-anchor="end">{{ ends[end].label }}</text>
            <rect x="42" y="34" width="300" height="46" fill="#dbf2f5" />
            <path d="M42 34 H342 M42 80 H342" stroke="currentColor" stroke-width="5" />
            <rect v-if="end === 0" x="342" y="31.5" width="10" height="51" fill="currentColor" />
            <path v-if="end === 2" d="M344 35 v44 M350 35 v44 M356 35 v44" stroke="var(--accent)" stroke-width="4" stroke-dasharray="3 3" />
            <g v-for="n in 60" :key="n">
              <rect :x="42 + (n - 1) * 5" y="37" width="5.1" height="40" fill="var(--accent)" :opacity="0.4 + 0.19 * pressure(length - (n - 0.5) * 2.5)" />
            </g>
            <text x="42" y="107">声压（相对值）</text>
            <text x="342" y="107" text-anchor="end">距末端（cm）</text>
            <path d="M42 122 H342 M42 222 H342 M117 122 V222 M192 122 V222 M267 122 V222" stroke="var(--grid)" />
            <path d="M42 122 V222 M42 172 H342" stroke="var(--axis)" />
            <g text-anchor="end"><text x="34" y="127">+2</text><text x="34" y="177">0</text><text x="34" y="227">−2</text></g>
            <text v-for="x in [150, 112.5, 75, 37.5, 0]" :key="x" :x="342 - 2 * x" y="246" text-anchor="middle">{{ x }}</text>
          </g>
          <g fill="none" stroke="var(--accent)">
            <path v-for="sign in [1, -1]" :key="sign" :d="trace(limits, 42, 172, 300, 25 * sign)" stroke-dasharray="4 3" opacity=".6" />
            <path :d="trace(wave, 42, 172, 300, 25)" stroke-width="2.7" />
          </g>
          <g :transform="'translate(' + (342 - 2 * distance) + ' 0)'" fill="var(--copper)" stroke="white" stroke-width="1.5">
            <path d="M0 37 V80 M0 120 V224" stroke="var(--copper)" stroke-dasharray="3 3" />
            <circle cy="57" r="5" />
            <circle :cy="172 - 25 * pressure(distance)" r="5.5" />
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
          <button type="button" @click="restore">复位</button>
          <label class="slider">距末端 {{ distance }} cm
            <input type="range" min="0" max="150" step="2.5" :value="150 - distance" @input="distance = 150 - $event.target.valueAsNumber"
              aria-label="沿管子移动测点" :aria-valuetext="'距末端' + distance + '厘米'" />
          </label>
        </div>
        <p><strong>橙点处的声压振幅{{ amplitude(distance) < 0.001 ? '为零' : '为入射波的 ' + amplitude(distance).toFixed(2) + ' 倍' }}。</strong>{{ ends[end].note }}</p>
        <figcaption>图里展示一个波长。沿下图横轴看位置，实线是此刻的声压，虚线是各点能摆到的上下限。把橙点移到距末端 37.5 cm 处，再切换硬盖和开口，强弱会对调。</figcaption>
      </figure>
      <p class="source">理想开口为补充对照，依据 §4.10.2 的软边界 · 书页 134 · PDF 148。真实开口还会向外辐射声能。</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>换个位置，信号怎么突然变小了？</h2>
      <p>做管内单频测试时，如果某个位置的读数特别低，先保持发射设置不变，沿管子移动探头复测。信号能恢复，说明要把驻波的影响也考虑进去。</p>
      <LessonExample label="程序题 · 找出最弱的测点">
        <p>测试记录的每一对数字依次是距管末端的厘米数和该点的声压振幅（Pa）。数据为 (0, 1.8)、(37.5, 0.2)、(75, 1.8)。用 Python 找出振幅最小的位置，并求这三点中最大与最小振幅的比值。</p>
        <template #solution>
          <p>按每条记录的第二个数比较，保留对应的位置。最小振幅为零时，单独提示，避免除零。</p>
          <pre><code>data = [(0, 1.8), (37.5, 0.2), (75, 1.8)]
pos, low = min(data, key=lambda row: row[1])
high = max(value for _, value in data)
print(pos, high / low if low else "最小值为零")</code></pre>
          <p>最弱点距末端 37.5 cm，比值为 9。只有测到了整段管内的最大和最小振幅，这个比值才是驻波比。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.lab svg { max-width: 490px; margin-top: 1rem; font-size: 15px; }
.lab p strong { color: var(--copper); }
</style>
