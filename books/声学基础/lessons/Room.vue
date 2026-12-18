<script>
export const terms = [
  ['扩散声场', '无单位', '声音从许多方向传来，各处平均声能密度相近。可以把它当作反射充分混合的理想情况。'],
  ['吸声系数', '无单位', '入射声能中没有反射回来的比例。比如 0.1 表示每次遇到这个表面，约有一成能量没有返回。'],
  ['混响', '无单位', '声波多次反射，许多迟到的声音连成一片，听起来像声音拖了尾巴。'],
  ['混响时间（T60）', '秒（s）', '在扩散声场中，声源停止后，声压级比停止时降低 60 分贝所用的时间。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback.js'
import './acoustics.css'

const { progress, playing, toggle, reset, seek } = usePlayback(6000)
const rooms = [
  { label: '硬墙房间', absorption: 0.05, color: '#006c77' },
  { label: '加吸声材料', absorption: 0.15, color: '#b74b19' },
]
// Book equation (8-1-9), uniform diffuse field in a 5 × 4 × 3 m room.
const t60 = a => -0.161 * 60 / (94 * Math.log1p(-a))
const selected = ref(0)
const room = computed(() => rooms[selected.value])
const elapsed = computed(() => 2.4 * progress.value)
const drop = computed(() => elapsed.value * 60 / t60(room.value.absorption))
const rays = Array.from({ length: 22 }, (_, i) => 2 * Math.PI * i / 22 + 0.1)
function reflect(offset, size) {
  const period = 2 * size
  const folded = ((offset % period) + period) % period
  return Math.min(folded, period - folded)
}
const dots = computed(() => rays.map(angle => ({
  x: 30 + reflect(56 + Math.cos(angle) * 660 * elapsed.value, 316),
  y: 28 + reflect(47 + Math.sin(angle) * 660 * elapsed.value, 94),
})))
function restore() {
  reset()
  selected.value = 0
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="reverb" data-group="室内声场">
      <h2>拍一下手，听声音怎么消失</h2>
      <p>在空房间里拍一下手，先听到的是直接传来的拍手声。接着，墙壁、地面和天花板把声音一次次反射回来。能单独听清又响了一声，叫<strong>回声</strong>。许多反射声挤在一起，拖出一段尾音，叫<strong>混响</strong>。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §8.1.1、§8.1.3–8.1.4 · 图 8-1-1 · 书页 270–273 · PDF 284–287</p>
      <figure class="lab room">
        <div class="lab-header">
          <strong>同一个房间，换两种墙面</strong>
          <small>从停声时开始计时</small>
        </div>
        <div class="options">
          <button v-for="(option, i) in rooms" :key="option.label" :aria-pressed="i === selected" type="button" @click="selected = i">{{ option.label }}</button>
        </div>
        <svg viewBox="0 0 380 302" role="img" :aria-label="room.label + '，平均吸声系数' + room.absorption + '，预计混响时间' + t60(room.absorption).toFixed(2) + '秒'">
          <rect x="25" y="23" width="326" height="104" rx="3" fill="#07344a" stroke="#7b97a5" stroke-width="5" />
          <rect v-if="selected" x="26" y="24" width="324" height="102" rx="3" fill="none" stroke="#ee945e" stroke-width="7" stroke-dasharray="14 4" />
          <g fill="none" stroke="#92babf" stroke-width="1.5" stroke-dasharray="4 4">
            <path d="M86 75 L180 28 L346 111 L324 122 L136 28 L30 81 L112 122" />
          </g>
          <path d="M64 68 H71 L80 60 V90 L71 82 H64 Z" fill="white" />
          <g :opacity="Math.max(0, 1 - drop / 60)" fill="#ffe0a6">
            <circle v-for="(dot, i) in dots" :key="i" :cx="dot.x" :cy="dot.y" r="3.7" />
          </g>
          <g fill="currentColor">
            <text x="40" y="158">声压级变化（dB）</text>
            <text x="350" y="158" text-anchor="end">停声后（s）</text>
            <path d="M50 178 H350 M50 178 V272" stroke="var(--axis)" />
            <path d="M50 225 H350 M175 178 V272 M300 178 V272" stroke="var(--grid)" />
            <path d="M50 272 H350" stroke="var(--axis)" stroke-dasharray="4 3" />
            <g text-anchor="end"><text x="42" y="183">0</text><text x="42" y="230">−30</text><text x="42" y="277">−60</text></g>
            <text v-for="s in [0, 1, 2, 2.4]" :key="s" :x="50 + 125 * s" y="294" text-anchor="middle">{{ s }}</text>
            <g v-for="(option, i) in rooms" :key="option.label">
              <line x1="50" y1="178" :x2="50 + 125 * t60(option.absorption)" y2="272" :stroke="option.color"
                :stroke-width="i === selected ? 3 : 1.6" :stroke-dasharray="i === selected ? 'none' : '4 4'" />
              <circle :cx="50 + 125 * t60(option.absorption)" cy="272" r="4" :fill="option.color" />
            </g>
            <path :d="'M' + (50 + 125 * elapsed) + ' 178 v94'" stroke="#526579" stroke-dasharray="2 3" />
            <circle v-if="drop <= 60" :cx="50 + 125 * elapsed" :cy="178 + 94 * drop / 60" r="5.5" :fill="room.color" stroke="white" stroke-width="1.5" />
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <button type="button" @click="restore">复位</button>
          <label class="slider">已过 {{ elapsed.toFixed(2) }} s
            <input type="range" :value="elapsed" min="0" max="2.4" step="0.01" aria-label="停声后时间" :aria-valuetext="elapsed.toFixed(2) + ' 秒'" @input="seek($event.target.valueAsNumber / 2.4)" />
          </label>
        </div>
        <div class="metrics">
          <div><small>平均吸声系数</small><strong>{{ room.absorption }}</strong></div>
          <div><small>声压级已降低</small><strong>{{ drop >= 60 ? '至少 60' : drop.toFixed(1) }} dB</strong></div>
          <div><small>混响时间</small><strong>{{ t60(room.absorption).toFixed(2) }} s</strong></div>
        </div>
        <figcaption>上图用亮点示意多次反射，亮度和速度仅作示意。下图实线表示当前房间，虚线是另一种设置。沿实线找到下降 60 dB 的位置，向下读时间。加吸声材料后，尾音消退得更快。</figcaption>
      </figure>
      <p class="source">原书 §8.1.4 · 式（8-1-9） · 书页 273–274 · PDF 287–288。演示假设房间长 5 米、宽 4 米、高 3 米，声场充分扩散，忽略空气吸收。</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>回放水池测试，发射结束后还录到声音</h2>
      <p>先把发射结束时间标在录音上，再看尾音。池壁和池底的多次反射也会让接收信号延续。可以对照不同测点的录音，排查环境影响。上图的房间参数不能直接拿来计算水池的混响时间。</p>
      <LessonExample label="程序题 · 标记下降 60 分贝的时刻">
        <p>一条理想衰减曲线从停声时开始，每隔 0.2 秒记录一次。相对停声时的声压级依次为 0、−15、−30、−45、−60、−75 dB。用 Python 找到首次下降至少 60 dB 的记录时间。</p>
        <template #solution>
          <p>从停声时算起，第一个记录的序号为零。找到符合条件的第一个点，就停止查找。</p>
          <pre><code>levels = [0, -15, -30, -45, -60, -75]
for index, level in enumerate(levels):
    if level &lt;= -60:
        print(index * 0.2)
        break</code></pre>
          <p>结果为 0.8 秒。这组数据恰好在记录点达到目标。真实录音有噪声和起伏，单次越过阈值不能替代正式的混响时间测量。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.room svg { max-width: 480px; font-size: 15px; }
</style>
