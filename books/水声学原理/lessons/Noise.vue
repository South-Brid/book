<script>
export const terms = [
  ['频谱', '横轴用赫兹（Hz）', '把声音按频率拆开的一张图。不同频率的声音分别有多强，看纵轴和刻度。'],
  ['底噪', '与频谱纵轴相同', '背景在频谱底部形成的起伏。没有明显声音的时候，接收电路也可能留下底噪。'],
  ['线谱', '谱线位置用赫兹（Hz）', '能量集中在个别频率上，图上冒出细窄的峰，转动的机械可能留下这样的痕迹。'],
  ['连续谱', '频率范围用赫兹（Hz）', '能量分布在一整段频率中，例如风浪声能把图上一大片背景抬高。'],
  ['海洋环境噪声', '噪声级常用 dB re 1 μPa', '海里本来就有的背景声，包括风浪声、远处的航船声和生物声等。'],
  ['自噪声', '折算到水下声压级可用 dB re 1 μPa', '自己的测量平台产生、又干扰自己接收的声音，例如本船的机组振动传到了船底探头。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle } = usePlayback(6000, true)
const motor = ref(true)
const wind = ref(false)
const phase = computed(() => 2 * Math.PI * progress.value)
const surface = computed(() => Array.from({ length: 91 }, (_, i) => {
  const wave = Math.sin(i * .32 + phase.value * 2) + .36 * Math.cos(i * .9 - phase.value * 3)
  return (i * 4) + ',' + (49 + (wind.value ? 6 : 1.6) * wave).toFixed(1)
}).join(' '))
const bins = computed(() => Array.from({ length: 49 }, (_, i) => {
  const hz = (i + 1) * 20
  const varying = Math.sin(i * 8.7 + phase.value * 5) + Math.cos(i * 1.8 - phase.value * 7)
  const base = 10 + 2.2 * varying
  const waves = wind.value ? 21 + 6 * varying + 5 * Math.sin(i * .3) : 0
  const line = motor.value ? ({ 100: 68, 200: 50, 300: 33 }[hz] || 0) : 0
  return { hz, height: base + waves + line, line }
}))
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="noise-sources" data-group="听懂底噪">
      <h2>“没开声呐，底噪怎么还这么高？”</h2>
      <p>关掉发射，水听器还在收声。回放里那层持续存在的背景，大家常叫<strong>底噪</strong>。它可能来自海里、船上，也可能来自接收电路。先看频谱里是几根尖峰，还是一片都在变。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §7.1–7.2 · 图 7-2、7-3 · 书页 264、266–269 · PDF 277、279–282。自噪声见 §7.6 · 书页 305–306 · PDF 318–319</p>
    </section>

    <section id="spectrum" data-group="听懂底噪">
      <h2>把船上的机组关掉，哪些峰跟着消失？</h2>
      <figure class="lab">
        <div class="lab-header"><strong>船底水听器 · 只听，不发声</strong><small>模拟频谱</small></div>
        <svg viewBox="0 0 360 272" role="img" aria-label="船上机组运行时低频多出几个窄峰。风浪加大时，多段频率的背景同时升高。">
          <defs>
            <linearGradient id="noise-sea" x2="0" y2="1"><stop stop-color="#127481"/><stop offset="1" stop-color="#0b3b55"/></linearGradient>
          </defs>
          <rect width="360" height="103" fill="#ebf7f8" rx="8"/>
          <g v-if="wind" stroke="#39868b" stroke-width="1.6" stroke-linecap="round" fill="none" :transform="'translate(' + 7*Math.sin(phase*3) + ' 0)'">
            <path d="M35 17H98q12 0 7 -9M55 26H142q9 0 9 7M212 14H280q12 0 7 -8"/>
          </g>
          <polygon :points="'0,103 ' + surface + ' 360,103'" fill="url(#noise-sea)"/>
          <polyline :points="surface" stroke="#46b5bb" stroke-width="2" fill="none"/>
          <g :transform="'translate(0 ' + (wind ? 3 : .6)*Math.sin(phase*2) + ')'">
            <path d="M125 36H234L220 53H141Z" fill="#07344a"/>
            <path d="M163 36V15H196L206 36Z" fill="white" stroke="#285b6b" stroke-width="1.5"/>
            <path d="M169 21h10v8h-10ZM184 21h10l4 8h-14Z" fill="#518c9e"/>
            <rect x="145" y="25" width="12" height="15" rx="2" :fill="motor ? '#e48848' : '#86a0ab'"/>
            <rect x="193" y="51" width="13" height="8" rx="2" fill="#95f1ea"/>
            <g v-if="motor" fill="none" stroke="#ffc189" stroke-width="2">
              <path v-for="s in [1,2,3]" :key="s" :opacity=".6+.35*Math.cos(phase*6-s)" :d="'M'+(147-s*6)+' 56q'+(4+s*6)+' '+(8*s)+' '+(8+s*12)+' 0'"/>
            </g>
          </g>
          <g fill="white" font-size="13">
            <text x="14" y="88">{{ wind ? '风浪较大' : '水面平静' }}</text>
            <text x="344" y="88" text-anchor="end">{{ motor ? '本船机组运转' : '本船机组停机' }}</text>
          </g>
          <g fill="var(--deep)" font-size="13">
            <text x="6" y="123">频带内相对能量</text>
            <text x="344" y="123" text-anchor="end" fill="var(--copper)">{{ motor ? '橙色柱含机组声' : '只剩背景声' }}</text>
            <path d="M28 135V233H338" stroke="var(--axis)" fill="none"/>
            <path d="M28 159H338M28 196H338" stroke="var(--line)" stroke-dasharray="3 3"/>
            <rect v-for="bin in bins" :key="bin.hz" :x="26+bin.hz*.31" :y="233-bin.height*.84" width="4.5" :height="bin.height*.84" rx="1.3"
              :fill="bin.line ? 'var(--copper)' : 'var(--plot)'"/>
            <text v-for="hz in [0,200,400,600,800,1000]" :key="hz" :x="28+hz*.31" y="250" text-anchor="middle">{{ hz }}</text>
            <text x="180" y="269" text-anchor="middle">频率 (Hz)</text>
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
          <label><input type="checkbox" v-model="motor"/>本船机组运行</label>
          <label><input type="checkbox" v-model="wind"/>风浪加大</label>
        </div>
        <figcaption>先保持风浪不变，切换机组，观察左侧窄峰。再停机、打开风浪，看看多少频带一起升高。每根柱代表同样宽的一小段频带。示例只画相对高低，真实船机声也可能铺开一片。</figcaption>
      </figure>
      <p class="source">原书 §7.3.1、§7.4、§7.6.1 · 书页 279、284、306 · PDF 292、297、319</p>
      <p><strong>看日志时要对齐时间。</strong>问清是哪台机组、何时启动，拿同一通道、同一增益和同样宽的频带做对比。某根谱线跟着开关一起变化，是排查线索，单凭频率还认不出是哪台机器。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>找出开机后变化最大的频带</h2>
      <LessonExample label="程序题 · 给排查记录标个频率">
        <p>三个等宽频带的中心分别为 100、200、300 赫兹。相同接收设置下，停机时的相对能量依次为 8、10、7，开机时为 12、39、9。数据是线性能量读数。用 Python 找出能量增加最多的频带，并输出增加量。</p>
        <template #solution>
          <pre><code>off = {100: 8, 200: 10, 300: 7}
on = {100: 12, 200: 39, 300: 9}
rise = {f: on[f] - off[f] for f in off}
freq = max(rise, key=rise.get)
print(freq, rise[freq])</code></pre>
          <p>中心频率为 <MathFormula tex="200\,\mathrm{Hz}" /> 的频带增加了 29 个相对单位。可以在回放里先标出这一段，继续核对机组日志。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 500px; }
</style>
