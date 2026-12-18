<script>
export const terms = [
  ['声传播起伏', '现象，无单位', '声源保持稳定，但沿途的水体或界面在变，传到接收点的声音就会时强时弱，波峰到来的时机也会变。'],
  ['幅度起伏', '本图用相对值，无单位', '同一段声音重复测量，波形的高度会变化。也可以用帕记录声压幅度。'],
  ['相位起伏', '度（°）或弧度（rad）', '同频率的波与参考波相比，峰和谷有时提前、有时落后，这种相对位置的变化会影响叠加的结果。'],
  ['内波', '现象，无单位', '海水内部密度不同的水层也会上下起伏。即使海面看起来平静，声音经过的水层仍可能在动。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, seek } = usePlayback(10000)
seek(.3)
const moving = ref(true)
// Two coherent paths, source and receiver 30 m apart. For this tone the wavelength is 1 m.
// Model the reflecting patch as locally horizontal. The reflected pressure reverses sign.
function depth(seconds) {
  return 4 + .52 * Math.sin(seconds * 1.18) + .25 * Math.sin(seconds * .67)
}
function received(metres) {
  const reflectedPath = Math.hypot(30, 2 * metres)
  const ratio = .65 * 30 / reflectedPath
  return Math.sqrt(1 + ratio ** 2 - 2 * ratio * Math.cos(2 * Math.PI * (reflectedPath - 30)))
}
const time = computed(() => progress.value * 20)
const seaY = computed(() => 96 - 14 * depth(moving.value ? time.value : 0))
const amplitude = computed(() => received(depth(moving.value ? time.value : 0)))
const chartY = value => 237 - 49 * value
const trace = Array.from({ length: 401 }, (_, i) => (36 + .75 * i) + ',' + chartY(received(depth(i / 20))).toFixed(2)).join(' ')
const steadyY = chartY(received(4))
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="fluctuation" data-group="读懂重复测量">
      <h2>“同一台信标，怎么这次又弱了？”</h2>
      <p>在码头下固定一台声源和一只水听器，连续播放同一个音。两头的位置、音量和增益都没动，接收读数仍可能来回跳。原因之一就在它们之间的海水里。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §8.1–8.1.1 · 书页 325–326 · PDF 338–339。内波见 §8.4 · 书页 346 · PDF 359</p>
    </section>

    <section id="surface" data-group="读懂重复测量">
      <h2>海面升降一点，两路声就对不齐了</h2>
      <p>有一路声音直接传到水听器，另一路先碰到海面再折回来。水面一动，绕路的那一份有时赶上直达声的波峰，有时赶上波谷。两路时而互相加强，时而互相抵消。</p>
      <figure class="lab">
        <div class="options">
          <button type="button" :aria-pressed="!moving" @click="moving = false">水面固定</button>
          <button type="button" :aria-pressed="moving" @click="moving = true">水面起伏</button>
        </div>
        <svg viewBox="0 0 360 282" role="img" aria-label="直达声的路径不变，水面反射的路径会变。两路叠加后，接收幅度随时间起伏。">
          <defs>
            <linearGradient id="fl-sea" x2="0" y2="1"><stop stop-color="#107787"/><stop offset="1" stop-color="#07344a"/></linearGradient>
          </defs>
          <rect width="360" height="133" rx="8" fill="#e7f6f7"/>
          <rect :y="seaY" width="360" :height="133-seaY" fill="url(#fl-sea)"/>
          <path :d="'M0 ' + seaY + 'H360'" stroke="#64c2c7" stroke-width="3"/>
          <text x="180" :y="seaY-8" text-anchor="middle" fill="var(--deep)" font-size="13">水面</text>
          <path :d="'M30 96L180 '+ seaY + 'L330 96'" fill="none" stroke="#ffbf86" stroke-width="2.7" stroke-dasharray="6 4"/>
          <circle cx="180" :cy="seaY" r="4" fill="#ffbf86"/>
          <path d="M30 96H330" fill="none" stroke="#78ece1" stroke-width="2.6"/>
          <path d="M131 91L142 96L131 101Z" fill="#78ece1"/>
          <circle cx="30" cy="96" r="6" fill="#fff"/>
          <rect x="324" y="86" width="12" height="20" rx="5" fill="#fff"/>
          <g font-size="13" fill="white" text-anchor="middle">
            <text x="30" y="122">声源</text><text x="330" y="122">水听器</text>
            <text x="180" y="116" fill="#8efbef">直达</text>
            <text x="180" y="82" fill="#ffd4ad">水面反射</text>
          </g>
          <g font-size="13" fill="var(--deep)">
            <text x="5" y="151">接收幅度（相对值）</text>
            <path d="M36 157V237H336" fill="none" stroke="var(--axis)"/>
            <line x1="36" x2="336" :y1="chartY(1)" :y2="chartY(1)" stroke="var(--axis)" stroke-dasharray="4 3"/>
            <text x="25" y="192" text-anchor="end">1</text>
            <text x="25" y="241" text-anchor="end">0</text>
            <polyline v-if="moving" :points="trace" fill="none" stroke="var(--plot)" stroke-width="2.3"/>
            <line v-else x1="36" x2="336" :y1="steadyY" :y2="steadyY" stroke="var(--plot)" stroke-width="2.3"/>
            <g :transform="'translate('+(36+time*15)+' 0)'">
              <path d="M0 157V237" stroke="var(--copper)" stroke-dasharray="4 3"/>
              <circle :cy="chartY(amplitude)" r="4.5" fill="var(--copper)" stroke="white" stroke-width="1.5"/>
            </g>
            <text v-for="s in [0,5,10,15,20]" :key="s" :x="36+s*15" y="255" text-anchor="middle">{{ s }}</text>
            <text x="186" y="276" text-anchor="middle">时间 (s)</text>
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <label class="slider">时间 <MathFormula :tex="time.toFixed(1) + '\\,\\mathrm{s}'" />
            <input type="range" min="0" max="20" step=".1" :value="time" @input="seek($event.target.value / 20)"/>
          </label>
        </div>
        <figcaption>看下图的橙点。只有直达声时，幅度记作 1。现在两路叠加，幅度是直达声的 <MathFormula :tex="amplitude.toFixed(2)" /> 倍。切换“水面固定”，两路声到达的时间差不再变，读数也就稳定下来。</figcaption>
      </figure>
      <p class="source">原书 §8.3–8.3.1 · 图 8-11 · 书页 341 · PDF 354。动画只模拟单频声和一条水面反射路径，水面高度变化已放大。</p>
      <p><strong>排查时，把时间轴拉长。</strong>读数一会儿高、一会儿低，先对照海况和设备状态。如果连续多次都比原来低，还要检查声源输出、接收增益和安装位置。单个低点不足以确认设备故障。</p>
      <p class="source">原书 §8.5 · 书页 350 · PDF 363。设备排查为应用补充。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>给读数加上最近几次的范围</h2>
      <LessonExample label="程序题 · 同样的最新值，之前也一直低吗？">
        <p>两段记录使用相同的幅度参考。第一段依次为 1.0、0.8、1.1、0.9、0.3，第二段为 0.3、0.4、0.2、0.3、0.3。用 Python 输出每段的中位数、最小值和最大值，看看哪段一直偏低。</p>
        <template #solution>
          <pre><code>from statistics import median

a = [1.0, 0.8, 1.1, 0.9, 0.3]
b = [0.3, 0.4, 0.2, 0.3, 0.3]
for row in (a, b):
    print(median(row), min(row), max(row))</code></pre>
          <p>两段最后一次都是 0.3。第一段中位数为 0.9，范围为 0.3 到 1.1。第二段中位数为 0.3，范围为 0.2 到 0.4，五次读数都低。统计摘要能指出值得回查的时段，原因仍要结合现场记录判断。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 506px; margin-top: .85rem; }
</style>
