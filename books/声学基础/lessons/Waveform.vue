<script>
export const terms = [
  ['振动', '位移可用米（m）', '一个物体或其中一小部分在原来的位置附近来回运动。位移就是偏离原位置的距离和方向。'],
  ['声源与声波', '声压用帕（Pa）', '发出声音的物体叫声源。它的振动使附近的水一会儿挤紧、一会儿松开，这种变化传向远处就是声波。'],
  ['波形', '横轴是时间，纵轴看数据类型', '把每个时刻的读数连成线。原始数据可以是设备记下的数字。声波引起的压强变化叫声压，换算成声压后才用帕。'],
  ['振幅', '与纵轴同单位', '正弦波从中线到峰顶的高度。同一刻度下，曲线越高，振幅越大。'],
  ['周期', '秒（s）或毫秒（ms）', '完整重复一轮花的时间。1 秒等于 1000 毫秒。'],
  ['频率', '赫兹（Hz）', '每秒重复几轮。1 千赫兹（kHz）就是每秒重复 1000 轮。'],
  ['采样率', '次/秒，常标 Hz', '设备每秒为一路信号记多少个数。它描述记录的速度，与声音振动的频率不同。'],
  ['采样点', '计数用“点”', '定时记录的一次读数。编号只告诉你它排在哪儿，要结合采样率才能知道它对应的时间。'],
  ['固有频率', '赫兹（Hz）', '由物体自身和支撑条件决定的振动频率。像拨一下琴弦，松手后弦会按自己的节奏振动。'],
  ['阻尼', '耗能作用，阻尼比无单位', '振动中能量逐渐损失的作用。轻敲一下后，振幅越快变小，通常说明阻尼越强。'],
  ['共振', '共振频率用 Hz', '外力反复推动的节奏合适时，振动特别强。阻尼较弱时，共振频率通常接近固有频率。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import { computed, onUnmounted, ref } from 'vue'
import { burst, echoStart, perMs, trace } from './signal'
import './acoustics.css'

const hz = ref(1000)
const echo = ref(false)
const dots = ref(true)
const cursor = ref(12)
const playing = ref(false)
const peak = computed(() => echo.value ? 0.5 : 1)
const start = computed(() => echo.value ? echoStart : 0)
const period = computed(() => 1000 / hz.value)
const samples = computed(() => burst(hz.value))
const count = 4 * perMs
const zoom = computed(() => samples.value.slice(0, count + 1).map(v => v * peak.value))
const overview = computed(() => trace([...samples.value, 0], 48, 54, 66, 19))
const path = computed(() => trace(zoom.value, 48, 197, 396, 57))
const x = computed(() => 48 + 396 * cursor.value / count)
const y = computed(() => 197 - zoom.value[cursor.value] * 57)
const crest = computed(() => 48 + 99 * period.value / 4)

let frame
function pause() {
  cancelAnimationFrame(frame)
  playing.value = false
}
function scan() {
  if (playing.value) return pause()
  if (cursor.value === count) cursor.value = 0
  const initial = cursor.value
  const t0 = performance.now()
  playing.value = true
  function step(now) {
    cursor.value = Math.min(count, initial + Math.floor(Math.max(0, now - t0) / 25))
    if (cursor.value < count) frame = requestAnimationFrame(step)
    else pause()
  }
  frame = requestAnimationFrame(step)
}
onUnmounted(pause)
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="scope" data-group="读一段录音">
      <h2>“把回波那段放大看看。”</h2>
      <p>船上的测深设备用声音量水有多深。设备发一声，水下的麦克风（水听器）收到水底反射回来的声音，这就是<strong>回波</strong>。左边记录发射时的声音，右边记录回波。</p>
      <Concepts :items="terms.slice(0, 4)" />
      <figure class="lab">
        <div class="lab-header">
          <strong>模拟测深 · 局部放大</strong>
          <div class="options">
            <button :aria-pressed="!echo" @click="echo = false">发射参考</button>
            <button :aria-pressed="echo" @click="echo = true">回波</button>
          </div>
        </div>
        <svg viewBox="0 0 468 296" role="img" aria-label="总览中两段信号相隔一百毫秒。下方放大所选片段的前四毫秒，橙色游标对准一个采样点。">
          <g font-size="13" fill="currentColor">
            <text x="48" y="16">发射参考</text>
            <text x="444" y="16" text-anchor="end">回波</text>
            <text x="246" y="16" text-anchor="middle" fill="#536b7a">总览 · 时间 (ms)</text>
            <rect x="48" y="25" width="396" height="56" rx="6" fill="var(--pale)" />
            <path d="M48 54H444" stroke="#9ebac0" />
            <path :d="overview" fill="none" stroke="var(--accent)" stroke-width="1.25"/>
            <path :d="overview" transform="translate(330 27) scale(1 .5)" fill="none" stroke="var(--accent)" stroke-width="1.25" vector-effect="non-scaling-stroke"/>
            <rect :x="echo ? 378 : 48" y="26" width="13.2" height="54" stroke="var(--copper)" stroke-width="1.8" fill="#ffb55c44" />
            <text v-for="t in [0, 20, 60, 100, 120]" :key="t" :x="48 + 3.3 * t" y="97" text-anchor="middle">{{ t }}</text>
            <text x="4" y="124">相对值</text>
            <text x="444" y="124" text-anchor="end">局部时间 (ms)</text>
            <rect x="48" y="140" :width="99 * period" height="114" fill="var(--tint)" />
            <path v-for="i in 5" :key="i" :d="'M' + (48 + (i-1)*99) + ' 140v114'" stroke="#ccdce2" stroke-dasharray="3 4" />
            <path d="M48 140H444M48 254H444" stroke="#dce6e8" />
            <path d="M48 140V254M48 197H444" stroke="#89a4af" />
            <text v-for="v in [-1,0,1]" :key="v" x="36" :y="202-57*v" text-anchor="end">{{ v }}</text>
            <text v-for="t in [0,1,2,3,4]" :key="t" :x="48+99*t" y="277" text-anchor="middle">{{ t }}</text>
            <path :d="path" stroke="var(--accent)" stroke-width="2" fill="none" />
            <g v-if="dots" fill="var(--accent)">
              <circle v-for="(v,n) in zoom" :key="n" :cx="48+396*n/count" :cy="197-57*v" r="1.7" />
            </g>
            <path :d="'M'+crest+' '+(197-57*peak)+'V132h'+99*period+'V'+(197-57*peak)" stroke="var(--accent)" stroke-dasharray="3 2" fill="none" />
            <text :x="crest+49.5*period" y="124" text-anchor="middle" fill="var(--accent)">一周期</text>
            <path :d="'M'+x+' 138V257'" stroke="var(--copper)" stroke-width="1.5" />
            <circle :cx="x" :cy="y" r="4.8" fill="var(--copper)" stroke="white" stroke-width="1.5"/>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="scan">{{ playing ? '暂停' : cursor === count ? '重新扫描' : '慢放采样' }}</button>
          <label class="slider">游标<input v-model.number="cursor" type="range" min="0" :max="count" @input="pause" aria-label="放大图采样点" /></label>
          <label><input v-model="dots" type="checkbox"/>显示采样点</label>
        </div>
        <div class="readout">采样点编号 {{ start + cursor }}　局部 {{ (cursor / perMs).toFixed(3) }} ms　读数 {{ Number(zoom[cursor].toFixed(3)) }}</div>
        <div class="controls">
          <label class="slider">频率<input type="range" min="500" max="2000" step="250" v-model.number="hz" aria-label="信号频率" :aria-valuetext="hz + ' 赫兹'" /></label>
          <button @click="pause(); hz = 1000; echo = false; dots = true; cursor = 12">恢复初始值</button>
        </div>
        <div class="metrics">
          <div><small>每秒重复</small><MathFormula :tex="hz+'\\,\\mathrm{Hz}'" /></div>
          <div><small>一周期用时</small><MathFormula :tex="Number(period.toFixed(3))+'\\,\\mathrm{ms}'" /></div>
          <div><small>振幅</small><MathFormula :tex="String(peak)" /></div>
        </div>
        <figcaption>上图橙框是下图放大的区间。切到「回波」，看峰变矮，峰间距不变。再调高频率，同样长的时间里装下了更多个周期。这里用相对值，未换算成声压。</figcaption>
      </figure>
      <p class="source">原书 §1.2.2 · 图 1-2-2 · 书页 3–4 · PDF 17–18。原图画的是振子位移，这里用相同的读图方法看模拟信号。</p>
    </section>

    <section id="period" data-group="读一段录音">
      <h2>“幅度小了，频率没变。”</h2>
      <Concepts :items="terms.slice(4, 6)" />
      <p>初始设置下，图中的单音每毫秒重复一次，也就是每秒一千次。切到回波，两个波峰之间的间隔没变，峰顶到中线的距离只有原来的一半。</p>
      <p>放大图里看的是<strong>相邻波峰的时间间隔</strong>，总览里看的是<strong>发射到回波</strong>。前者告诉你单音的频率，后者用来<RouterLink to="/books/acoustics/echo">算距离</RouterLink>。</p>
    </section>

    <section id="resonance" data-group="读一段录音">
      <h2>敲一下，声音为什么会慢慢消失？</h2>
      <Concepts :items="terms.slice(8)" />
      <figure class="lab">
        <svg viewBox="0 0 320 155" style="max-width: 340px" role="img" aria-label="两次相同的敲击，阻尼较强时振幅消失得更快。">
          <g v-for="(d,i) in [1.6,6]" :key="i" :transform="'translate(0 '+i*64+')'">
            <path d="M69 6V63 M69 34H312" stroke="#9aafba" />
            <text x="5" y="38" font-size="13" fill="currentColor">{{ i ? '阻尼强' : '阻尼弱' }}</text>
            <path :d="trace(Array.from({length:241},(_,n)=>Math.sin(n*Math.PI/15)*Math.exp(-d*n/240)),69,34,242,26)" :stroke="i ? 'var(--copper)' : 'var(--accent)'" fill="none" stroke-width="2" />
          </g>
          <text x="68" y="147" font-size="12" fill="currentColor">敲击时刻</text>
          <text x="308" y="147" font-size="12" text-anchor="end" fill="currentColor">时间 →</text>
        </svg>
        <figcaption>上下两行用相同的振动读数刻度。看波峰从左往右变矮的速度。下排更快回到中线，余振更短。</figcaption>
      </figure>
      <p class="source">原书 §1.3.2、§1.4.3 · 图 1-4-2 · 书页 10、13–15 · PDF 24、27–29。上图为阻尼对照示意。</p>
    </section>
    <section id="sampling" data-group="从图到数组">
      <h2>“采样率开的是 48 kHz 吗？”</h2>
      <Concepts :items="terms.slice(6,8)" />
      <p><strong>采集卡</strong>负责把电信号记成一串数字。这里每秒记四万八千次，初始的声音每秒只重复一千次。调高声音的频率，采样点的时间间隔依然不变。</p>
      <p class="footnote">回放时，如果所有声音都快了一倍、频率也翻倍，先查文件头里的采样率和播放器设置是否一致。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>用两个峰的下标估计频率</h2>
      <LessonExample label="程序题 · 核对回放界面的频率">
        <p>一段干净的单频记录，每秒采样 <MathFormula tex="48\,000" /> 次。相邻两个波峰的下标是 <MathFormula tex="96" /> 和 <MathFormula tex="128" />。求周期和频率，检查回放界面标的 <MathFormula tex="1\,000\,\mathrm{Hz}" /> 是否正确。</p>
        <template #solution>
          <p>先数间隔，再用采样率把间隔换成秒。</p>
          <MathFormula display tex="T=\frac{128-96}{48\,000}\,\mathrm{s}=\frac{1}{1\,500}\,\mathrm{s}" />
          <MathFormula display tex="f=\frac{1}{T}=1\,500\,\mathrm{Hz}" />
          <pre><code>fs = 48000
first, second = 96, 128
period = (second - first) / fs
print(round(period * 1000, 3), round(1 / period))</code></pre>
          <p>程序给出约 <MathFormula tex="0.667\,\mathrm{ms}" /> 和 <MathFormula tex="1\,500\,\mathrm{Hz}" />。界面的标注不符，先核对采样率。波形混有其他频率时，局部小峰会让这种算法误判。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.readout { color: var(--copper); font-variant-numeric: tabular-nums; font-size: .9rem; margin-block: .6rem; }
svg { max-width: 575px; }
@media (max-width: 540px) {
  svg g { font-size: 16px; }
  .controls .slider { flex-basis: 10rem; }
}
</style>
