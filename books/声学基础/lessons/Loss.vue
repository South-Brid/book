<script>
export const terms = [
  ['传播衰减', '总量常用 dB', '声音从一处传到另一处时变弱。扩散到更大的范围、被水吸收或被散射到别处，都会影响接收到的强弱。'],
  ['传播损失（TL）', '分贝（dB）', '相对指定参考点，声音沿这段路总共弱了多少。水声中常按距声源 1 米的参考值起算，要看软件采用的起点。'],
  ['吸收', '描述能量转化的过程', '传播时部分声能变成热。它是传播损失的一部分。'],
  ['吸收系数', '分贝每千米（dB/km）或分贝每米（dB/m）', '指定水体和频率下，每走一千米或一米，单因吸收损失多少分贝。2 dB/km 就是每千米少 2 dB。'],
  ['显示阈值', '与所比较的数值同单位', '软件用来决定哪些信号显示出来的门槛。调高它会隐藏一些弱信号，原始录音没有改变。'],
  ['时变增益（TVG）', '增益常用 dB', '从发射时刻开始，按经过的时间调整接收放大倍数。常让晚到的回波放大得更多。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import { computed, onBeforeUnmount, ref } from 'vue'
import './acoustics.css'

// Distances in km. Both curves start at the same measurement, 1 km from the source.
const distance = ref(3)
const referenceKm = 1
const spreading = km => 20 * Math.log10(km / referenceKm)
const rate = ref(2)
const absorption = km => rate.value * (km - referenceKm)
const combined = km => spreading(km) + absorption(km)
const x = km => 18 + 64 * km
const y = db => 246 - 6 * db
const receiverX = computed(() => x(distance.value))
const curves = computed(() => [
  { label: '仅球面扩展', loss: spreading, color: 'var(--accent)' },
  { label: '扩展加吸收', loss: combined, color: '#b74b19' },
].map(curve => ({
  ...curve,
  points: Array.from({ length: 81 }, (_, i) => {
    const km = 1 + i / 20
    return [x(km), y(curve.loss(km))].join(',')
  }).join(' '),
})))
const decibels = value => value.toFixed(2) + '\\,\\mathrm{dB}'

const playing = ref(false)
let timer
function pause() {
  clearInterval(timer)
  playing.value = false
}
function toggle() {
  if (playing.value) return pause()
  if (distance.value >= 5) distance.value = 1
  playing.value = true
  timer = setInterval(() => {
    distance.value = Math.round(distance.value * 20 + 1) / 20
    if (distance.value >= 5) pause()
  }, 80)
}
onBeforeUnmount(pause)
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="absorption" data-group="声音去了哪里">
      <h2>传播衰减是什么？用什么单位？</h2>
      <p>同一台水下发声器一直在响。你把水听器移远，保持设备设置不变，收到的声音通常会变弱。</p>
      <Concepts :items="terms.slice(0, 4)" />
      <p class="definition"><strong>读数时看单位。</strong>同一参考下，声压级降低约 6 dB，有效声压就减半。假如吸收系数是 2 dB/km，走 3 千米，单是水的吸收就损失 6 dB。整段传播还得考虑声音向四周扩展等影响。</p>
      <p>别和第 8 章的墙面吸声系数混淆。墙面那个数说的是每次有多少比例没反射回来，没有单位。这里说的是每段距离损失多少。</p>
      <p class="source">原书第 9 章、§9.1.3–9.1.4 · 书页 292、294–295 · PDF 306、308–309。传播损失的定义见《水声学原理》§1.3.2 · 书页 9 · PDF 22。</p>
    </section>
    <section id="loss-demo" data-group="声音去了哪里">
      <h2>分开看扩展和吸收</h2>
      <p>第 6 章的球面扩展，是同一份声能铺到了更大的球面上。第 9 章的吸收，是部分声能变成了热。下图两条曲线只比较这两种影响。</p>
      <figure class="lab loss-lab">
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : distance >= 5 ? '重播' : '播放' }}</button>
          <label for="loss-range">声源到水听器 <MathFormula :tex="distance.toFixed(2) + '\\,\\mathrm{km}'" /></label>
          <input id="loss-range" v-model.number="distance" type="range" min="1" max="5" step="0.05"
            :aria-valuetext="distance + ' 千米'" @pointerdown="pause" @input="pause" />
        </div>
        <div class="controls">
          <label class="slider">吸收系数 <input type="range" v-model.number="rate" min="0" max="2.5" step="0.5" aria-label="吸收系数" :aria-valuetext="rate+' 分贝每千米'" /></label>
          <output>{{ rate.toFixed(1) }} dB/km</output>
          <button @click="pause(); distance = 3; rate = 2">复位</button>
        </div>
        <svg viewBox="0 0 364 286" role="img" aria-label="水听器逐渐远离声源，图中两条曲线从一千米处起算。有吸收时橙色实线在扩展虚线上方。吸收系数为零时两线重合。">
          <rect width="364" height="68" rx="10" fill="var(--deep)" />
          <g stroke="#8cdad8" fill="none" stroke-width="1.5">
            <path v-for="r in [14, 25, 36]" :key="r" :d="'M ' + (18 + r * 0.8) + ' ' + (43 - r * 0.6) + ' a ' + r + ' ' + r + ' 0 0 1 0 ' + (1.2 * r)" />
          </g>
          <circle cx="18" cy="43" r="6" fill="#8cdad8" />
          <path :d="'M58 43H' + receiverX" stroke="#a5cbd2" stroke-dasharray="3 4" />
          <g :transform="'translate(' + receiverX + ' 0)'">
            <path d="M0 0V35" stroke="#c9e9ed" stroke-width="1.6" />
            <rect x="-5" y="32" width="10" height="21" rx="5" fill="#ffbc86" />
            <path d="M0 53V68" stroke="#ffbc86" stroke-dasharray="3 2" />
            <path d="M0 68V246" stroke="var(--axis)" stroke-dasharray="3 3" />
          </g>
          <g font-size="13" fill="white">
            <text x="7" y="20">声源</text>
            <text :x="receiverX > 304 ? receiverX - 8 : receiverX + 8" :text-anchor="receiverX > 304 ? 'end' : 'start'" y="20">水听器</text>
          </g>
          <g font-size="13" fill="var(--muted)">
            <text x="8" y="84">损失 (dB)</text>
            <g v-for="db in [0, 5, 10, 15, 20, 25]" :key="db">
              <line x1="82" x2="338" :y1="y(db)" :y2="y(db)" stroke="var(--line)" />
              <text x="71" :y="y(db) + 4" text-anchor="end">{{ db }}</text>
            </g>
            <path d="M82 96V246H338" fill="none" stroke="var(--axis)" />
            <text v-for="km in [1, 2, 3, 4, 5]" :key="km" :x="x(km)" y="263" text-anchor="middle">{{ km }}</text>
            <text x="210" y="281" text-anchor="middle">离声源的距离 (km)</text>
          </g>
          <line :x1="receiverX" :x2="receiverX" :y1="y(combined(distance))" :y2="y(spreading(distance))" stroke="#ffbc86" stroke-width="6" />
          <g v-for="(curve, i) in curves" :key="curve.label" :stroke="curve.color">
            <polyline :points="curve.points" fill="none" :stroke-dasharray="i === 0 ? '5 3' : null" stroke-width="2.6" />
            <circle :cx="receiverX" :cy="y(curve.loss(distance))" r="4" stroke-width="2.5" fill="white" />
          </g>
        </svg>
        <div class="legend">
          <span v-for="curve in curves" :key="curve.label" :style="{ color: curve.color }">
            {{ curve.label }} <MathFormula :tex="decibels(curve.loss(distance))" />
          </span>
        </div>
        <figcaption>曲线越高，损失越大。水听器从 1 km 处又走了 {{ (distance-1).toFixed(2) }} km，吸收额外造成了 {{ absorption(distance).toFixed(2) }} dB 损失。把吸收系数拖到零，两条线就重合了。</figcaption>
      </figure>
      <p class="footnote">这张图以 1 km 处的接收值作比较起点，画的是此后的新增损失。这里只考虑单程、直达的声音，假设频率和水体条件不变。滑块数值仅供演示。</p>
    </section>

    <section id="gain" data-group="软件排查">
      <h2>“远处没信号，先看一下增益”</h2>
      <Concepts :items="terms.slice(4)" />
      <p>先问一句，<strong>原始录音里也找不到，还是只在界面上看不到？</strong> 回放同一段录音，先查阈值再查增益。调高增益会同时放大噪声。</p>
      <p>如果只是听信标，又不知道它何时发声，就不能拿录音开始后的时间当距离来补偿。</p>
      <p class="source">软件应用补充 · Simrad 操作手册中的<a href="https://www.simrad.online/sh90/opm_english/xxx_theory-sect1sect1.html">时变增益</a>与<a href="https://www.simrad.online/dfs75/ref_english/xxx_sonar_head_control.html">接收增益</a></p>
    </section>

    <section id="calculation" data-group="软件应用">
      <h2>同样的距离，换一种水会怎样？</h2>
        <LessonExample label="习题改编 · 淡水和海水中的声压级差多少？">
          <p>同一频率 <MathFormula tex="10\,\mathrm{kHz}" /> 的平面波（用一组平行平面表示波向前推进，不计向四周的扩展），在两种水中起始声压相同，各传播 <MathFormula tex="1\,000\,\mathrm m" />。题给每米吸收损失，淡水为 <MathFormula tex="7\times10^{-5}\,\mathrm{dB}" />，海水为 <MathFormula tex="10^{-3}\,\mathrm{dB}" />。只计吸收，哪边声压级更低？相差多少？</p>
          <p class="source">原书习题 9-2 · 书页 306 · PDF 320 · 直接采用题给系数，仅适用于本题条件。</p>
          <template #solution>
            <p>平面波没有球面扩展。每米损失乘以传播的米数，就得到吸收损失，单位为分贝。</p>
            <p>淡水中</p>
            <MathFormula display tex="7\times 10^{-5}\times 1\,000=0.07" />
            <p>海水中</p>
            <MathFormula display tex="10^{-3}\times 1\,000=1" />
            <p>起点相同，海水中的声压级比淡水中低 <MathFormula tex="(1-0.07)\,\mathrm{dB}=0.93\,\mathrm{dB}" />。</p>
          </template>
        </LessonExample>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>用 Python 检查距离单位</h2>
        <LessonExample label="程序题 · 接收声压级为什么掉了几百分贝？">
          <p>同一声源的单程直达声在 <MathFormula tex="100\,\mathrm m" /> 处测得 <MathFormula tex="110\,\mathrm{dB\ re\ 1\,\mu Pa}" />。按球面扩展计算，另给定每千米吸收 <MathFormula tex="2\,\mathrm{dB}" />。软件显示到 <MathFormula tex="300\,\mathrm m" /> 处仅吸收就损失了 <MathFormula tex="400\,\mathrm{dB}" />。用 Python 检查哪里出了错，并估算该处声压级。</p>
          <template #solution>
            <p>参考测点以前的损失已经包含在实测值里。只需把多走的 <MathFormula tex="200\,\mathrm m" /> 换成 <MathFormula tex="0.2\,\mathrm{km}" />。若直接乘以米数，吸收损失会被放大一千倍。</p>
            <pre><code>from math import log10

ref_m, end_m = 100, 300
db_per_km = 2
spread = 20 * log10(end_m / ref_m)
extra_km = (end_m - ref_m) / 1000
absorbed = db_per_km * extra_km
print(round(absorbed, 2))
print(round(110 - spread - absorbed, 2))</code></pre>
            <p>吸收损失是 <MathFormula tex="0.40\,\mathrm{dB}" />，球面扩展损失约 <MathFormula tex="9.54\,\mathrm{dB}" />，接收声压级约 <MathFormula tex="100.06\,\mathrm{dB\ re\ 1\,\mu Pa}" />。如果处理的是回波，还要分别考虑去程、返程和目标的反射。</p>
          </template>
        </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.loss-lab svg { display: block; width: min(100%, 485px); margin: .8rem auto; }
.loss-lab .legend { display: flex; flex-wrap: wrap; justify-content: center; gap: .3rem 1.1rem; font-size: .94rem; }
.loss-lab .legend > span { white-space: nowrap; }
.loss-lab .legend > span::before { content: ''; display: inline-block; width: 1.45rem; border-top: 3px solid; margin-right: .45rem; vertical-align: middle; }
.loss-lab .legend > span:first-child::before { border-top-style: dashed; }
.loss-lab .controls input { min-width: 0; flex: 1 1 150px; }
</style>
