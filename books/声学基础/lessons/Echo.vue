<script>
export const terms = [
  ['声呐', '系统，无单位', '用水中的声音感知周围。主动声呐自己发声再听返回的声音，被动声呐只听已有的声音。'],
  ['脉冲', '时长常用毫秒（ms）', '只持续很短时间的一段信号。发出一声短促的“嘀”，就能给传播过程标一个起点。'],
  ['反射与回波', '到达时间常用 ms', '声波遇到水底等分界面，一部分折回原来的介质叫反射。接收端听到的返回信号叫回波。'],
  ['时延', '秒（s）或毫秒（ms）', '从一个事件到另一个事件隔了多久。测深时记录的是发射到收到回波的往返时间。'],
  ['多途', '现象，无单位', '同一个声音沿不同路线到达。路线长短不同，一次发声也可能在接收图上出现好几个峰。'],
  ['包络', '与波形纵轴同单位', '沿着快速振动的波形看它的外轮廓。包络能突出每个脉冲何时到、持续多久。'],
  ['相位', '度（°）或弧度（rad）', '描述一轮振动进行到哪里。一轮是 360°。两个同频波差半轮，也就是 180°，叫反相。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import { ref } from 'vue'
import EchoFlight from './EchoFlight.vue'
import './acoustics.css'

const reversed = ref(false)
function wave(y, amplitude) {
  return Array.from({ length: 145 }, (_, i) => {
    const height = amplitude * Math.sin(Math.PI * i / 36)
    return `${82 + i * 1.5},${(y - height).toFixed(2)}`
  }).join(' ')
}
const first = wave(34, 11)
const second = [wave(75, 11), wave(75, -11)]
const sum = [wave(129, 22), wave(129, 0)]
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="reflection" data-group="从计时到距离">
      <h2>声音到水底时，船上还听不到回波</h2>
      <p>船底的探头朝下发一声短促的“嘀”，等声音反射回来。软件用等待的时间估计探头离水底多远。</p>
      <Concepts :items="terms.slice(0, 4)" />
      <p class="source">原书 §4.10.2 · 图 4-10-2 · 书页 132–134 · PDF 146–148。应用补充 · <a href="https://oceanservice.noaa.gov/facts/sonar.html">NOAA 主动和被动声呐</a></p>
      <p>让船停在平坦的水底上方。先点「播放」，再点「停在水底」，看看右边的计时走到了哪儿。</p>
      <EchoFlight />
    </section>

    <section id="multipath" data-group="读懂接收波形">
      <h2>多途 · 一次发射也能收到两次</h2>
      <p class="source">原书 §4.12.1 · 式 4-12-3 · 书页 148 · PDF 162</p>
      <Concepts :items="terms.slice(4, 6)" />
      <div class="theorem">
        <h3>声波的叠加原理</h3>
        <p>声波很弱、介质和边界的响应能按比例叠加时，同一地点、同一时刻，各路声压会带着正负号相加。这里相加的是以帕为单位的声压，不能直接把分贝数相加。</p>
      </div>
      <p>把发射器和水听器分开放。同一声“嘀”走了不同的路，先后到达水听器，这就叫<strong>多途</strong>。按叠加原理，两路声音都会出现在同一条记录里。</p>
      <figure class="lab">
        <div class="echo-pair">
          <svg viewBox="0 0 280 154" role="img" aria-label="同一个发射器到同一个水听器有两条路。蓝绿色实线直达，橙色虚线经水面反射。">
            <rect y="24" width="280" height="130" fill="var(--pale)" />
            <path d="M0 24 H280" stroke="#74b9c3" stroke-width="3" />
            <text x="140" y="16">水面</text>
            <path d="M30 106 L140 24 L250 106" stroke="var(--copper)" stroke-dasharray="6 4" stroke-width="2.5" fill="none" />
            <path d="M30 106 H250" stroke="var(--accent)" stroke-width="3" />
            <path d="M174 101 l11 5 -11 5Z" fill="var(--accent)" />
            <path d="M184 50 l7 12 -13 -4Z" fill="var(--copper)" />
            <circle cx="30" cy="106" r="7" /><circle cx="250" cy="106" r="7" />
            <text x="140" y="63" fill="var(--copper)">反射</text>
            <text x="140" y="98" fill="var(--accent)">直达</text>
            <text x="30" y="136">发射器</text><text x="250" y="136">水听器</text>
          </svg>
          <svg viewBox="0 0 280 154" role="img" aria-label="接收包络随时间出现两个峰。直达峰早，水面反射峰晚。两个峰对应同一次发射。">
            <path d="M19 13 V124 H267 M15 20 L19 13 L23 20 M259 120 L267 124 L259 128"
              fill="none" stroke="var(--axis)" stroke-width="1.5" />
            <text x="62" y="18">接收包络</text><text x="239" y="145">时间</text>
            <path d="M20 123 H59 C83 123 78 45 95 45 S107 123 131 123 H151"
              fill="#e7f7f6" stroke="var(--accent)" stroke-width="2.5" />
            <path d="M151 123 C176 123 171 73 188 73 S200 123 224 123 H252"
              fill="#fff3e6" stroke="var(--copper)" stroke-width="2.5" stroke-dasharray="6 3" />
            <text x="96" y="37" fill="var(--accent)">直达</text>
            <text x="188" y="65" fill="var(--copper)">反射</text>
          </svg>
        </div>
        <figcaption>顺着线看，经过水面的路更长，脉冲就到得更晚。第二幅图只画波形外轮廓（包络）。两次到达分得足够开，便能看到两个峰。只凭峰数无法判断目标数。</figcaption>
      </figure>
      <p class="source">延伸 · 原书 §6.3.5 镜像原理 · 图 6-3-4 · 书页 217 · PDF 231</p>
    </section>

    <section id="phase" data-group="读懂接收波形">
      <h2>两路声音重叠，为什么反而变弱？</h2>
      <p class="source">原书 §4.12.3 · 书页 149–150 · PDF 163–164</p>
      <Concepts :items="terms.slice(6)" />
      <p>点一下「反相」，原先对齐的两个波峰变成一个峰、一个谷，相加时就会互相抵消。</p>
      <figure class="lab">
        <div class="options" aria-label="两路等幅正弦波的相位关系">
          <button type="button" :aria-pressed="!reversed" @click="reversed = false">同相</button>
          <button type="button" :aria-pressed="reversed" @click="reversed = true">反相</button>
        </div>
        <svg class="echo-phase" viewBox="0 0 320 181" role="img"
          :aria-label="reversed ? '两路等幅正弦声压反相，相加得到零。' : '两路等幅正弦声压同相，相加后振幅加倍。'">
          <g fill="none" stroke="var(--sea-line)">
            <path d="M76 34 H305 M76 75 H305 M76 129 H305 M76 12 V158" />
            <path d="M109 12 V158 M163 12 V158" stroke-dasharray="3 3" />
          </g>
          <g fill="var(--deep)" font-size="14">
            <text x="8" y="39">第一路</text><text x="8" y="80">第二路</text>
            <text x="8" y="134" font-weight="700">总声压</text>
            <text x="190" y="174" text-anchor="middle">时间 →</text>
          </g>
          <g stroke-width="2.5" fill="none">
            <polyline :points="first" stroke="var(--accent)" />
            <polyline :points="second[+reversed]" stroke="var(--copper)" />
            <polyline :points="sum[+reversed]" stroke="var(--deep)" />
          </g>
          <circle cx="109" cy="23" r="3" fill="var(--accent)" />
          <circle cx="109" :cy="reversed ? 86 : 64" r="3" fill="var(--copper)" />
          <circle cx="109" :cy="reversed ? 129 : 107" r="3" fill="var(--deep)" />
        </svg>
        <figcaption>沿第一条竖虚线看同一时刻的声压。这里两路振幅相等，{{ reversed ? '正负相抵，合成声压为零。' : '同向相加，合成振幅加倍。' }}实际两路振幅不等时，即使反相也会剩下一部分。</figcaption>
      </figure>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>用 Python 从采样点编号读出距离</h2>
        <LessonExample label="程序题 · 发射时刻不在第一个采样点">
          <p>同一探头向下测深，声速恒为 <MathFormula tex="1500\,\mathrm{m/s}" />，采样率为 <MathFormula tex="48\,\mathrm{kHz}" />。发射脉冲和水底回波的起点在同一时间轴上，编号分别为 240 和 3120。两程等长，设备延迟已扣除。用 Python 求往返毫秒数和探头距水底的米数。</p>
          <p class="source">自编应用 · 原书 §4.10.2 · 书页 132 · PDF 146</p>
          <template #solution>
            <p>先减去发射点编号，得到两个起点相隔的采样间隔数。采样率换成每秒的采样次数。</p>
            <MathFormula display tex="\Delta t=\frac{3120-240}{48000}\,\mathrm{s}=60\,\mathrm{ms}" />
            <MathFormula display tex="R=\frac{1500\times0.060}{2}\,\mathrm{m}=45\,\mathrm{m}" />
            <pre><code>fs = 48_000
c = 1500
tx, rx = 240, 3120
dt = (rx - tx) / fs
print(dt * 1000, "ms")
print(c * dt / 2, "m")</code></pre>
            <p>只在显示时间时换成毫秒。计算距离时，<code>dt</code> 保留秒。</p>
          </template>
        </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.echo-pair { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.echo-pair svg { flex: 1 1 244px; min-width: 0; max-width: 302px; text-anchor: middle; fill: var(--deep); font-size: 15px; }
.echo-phase { max-width: 360px; margin-top: 12px; }
</style>
