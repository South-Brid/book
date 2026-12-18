<script>
export const terms = [
  ['峰值（Peak）', '声压峰值用 Pa', '一段时间里，声压离零线最远时的大小。短促的尖峰也会把它拉高。'],
  ['有效值（RMS）', '声压有效值用 Pa', '把一段声压的每个数平方、取平均再开方。它同时考虑正负波动，代表这段时间的整体大小。'],
  ['分贝（dB）', '表示比值的对数单位', '先确定拿什么作比较。在同一参考声压下，两段声音的声压级相差约 6 dB，较高那段的有效声压大约是另一段的两倍。'],
  ['参考声压', '帕（Pa）或微帕（μPa）', '声压级的比较基准。水下常用 1 微帕，空气中常用 20 微帕。'],
  ['声压级（SPL）', '水下常用 dB re 1 μPa', '把有效声压和参考声压相比，用分贝表示。re 读作“以……为参考”。0 dB 表示等于参考值。'],
  ['数字满刻度电平（dBFS）', '分贝，参考数字满刻度', '满刻度指数字系统可表示的最大幅度。看峰值表时，0 dBFS 表示已到上限，负值表示还有余量。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import { ref, computed } from 'vue'
import { burst, perMs, trace } from './signal'
import './acoustics.css'

const pressure = ref(1000)
const reference = ref(1)
const level = computed(() => 20 * Math.log10(pressure.value / reference.value))
const change = computed(() => 20 * Math.log10(pressure.value / 1000))
const wave = computed(() => trace(burst(1000, Math.SQRT2 * pressure.value / 1000)
  .slice(0, 3 * perMs + 1), 42, 94, 324, 21))
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="rms" data-group="看分贝">
      <h2>“这段声音比刚才低了 6 dB。”</h2>
      <p>要比较回波强弱，先看软件取的是一瞬间的最高点，还是整段声音的大小。</p>
      <Concepts :items="terms.slice(0, 5)" />
      <p class="source">原书 §4.2、§4.7 · 书页 109、127–128 · PDF 123、141–142</p>
      <figure class="lab">
        <div class="lab-header">
          <strong>给同一个单音换把尺子</strong>
          <small>模拟已标定的声压 · 固定纵轴</small>
        </div>
        <div class="options">
          <button v-for="(name,i) in ['减半','原大小','加倍']" :key="name" :aria-pressed="pressure === 500 * 2**i"
            @click="pressure = 500 * 2**i">{{ name }}</button>
        </div>
        <svg viewBox="0 0 388 199" role="img" aria-label="瞬时声压随时间上下波动，橙色虚线标出正的有效值高度。切换参考值时波形不变。">
          <g fill="currentColor" font-size="13">
            <text x="8" y="21">声压 (mPa)</text>
            <text x="366" y="21" text-anchor="end" fill="var(--copper)">虚线 · 有效值</text>
            <rect x="42" y="31" width="324" height="126" fill="var(--pale)" />
            <path d="M42 31V157 M42 94H366" stroke="#8199a9" />
            <text v-for="p in [3,0,-3]" :key="p" :y="99-21*p" x="30" text-anchor="end">{{ p }}</text>
            <g v-for="t in [0,1,2,3]" :key="t">
              <path :d="'M'+(42+t*108)+' 31V157'" stroke="#c4dce0" stroke-dasharray="3 4" />
              <text :x="42+t*108" y="175" text-anchor="middle">{{ t }}</text>
            </g>
            <path :d="wave" fill="none" stroke="var(--accent)" stroke-width="2.4" />
            <path :d="'M42 '+(94-21*pressure/1000)+'H366'" stroke="var(--copper)" stroke-width="1.8" stroke-dasharray="6 4" />
            <text x="204" y="193" text-anchor="middle">时间 (ms)</text>
          </g>
        </svg>
        <div class="controls">
          <span>参考声压</span>
          <div class="options">
            <button :aria-pressed="reference === 1" @click="reference = 1">水下 1 μPa</button>
            <button :aria-pressed="reference === 20" @click="reference = 20">空气 20 μPa</button>
          </div>
        </div>
        <div class="metrics" aria-live="polite">
          <div><small>有效声压</small><MathFormula :tex="pressure+'\\,\\mu\\mathrm{Pa}'" /></div>
          <div><small>声压级读数</small><MathFormula :tex="level.toFixed(2)+'\\,\\mathrm{dB\\ re\\ }'+reference+'\\,\\mu\\mathrm{Pa}'" /></div>
          <div><small>相对原大小</small><MathFormula :tex="(change > 0 ? '+' : '') + change.toFixed(2)+'\\,\\mathrm{dB}'" /></div>
        </div>
        <figcaption>纵轴用毫帕（mPa），1 毫帕等于 1000 微帕（μPa）。先点「减半」，波形变矮。再切到「空气」，波形没动，声压级读数却小了约 26 分贝。这里仅替换参考值，声音始终是同一段。</figcaption>
      </figure>
    </section>
    <section id="units" data-group="看分贝">
      <h2>“你这个 dB 是相对什么算的？”</h2>
      <Concepts :items="terms.slice(5)" />
      <p>书里第 127 页用空气中的参考值。实测水下声压级时还要核对采集设备的标定信息。单看数字录音的满刻度读数，无法直接知道水里的声压有多大。</p>
      <p class="source">水声补充 · <a href="https://dosits.org/glossary/underwater-db/">DOSITS 水下分贝</a> · <a href="https://dosits.org/decision-makers/units-page-for-regulators/">声压参考值和测量方式</a></p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>软件怎样算出声压级</h2>
        <LessonExample label="程序题 · 核对水下声压级">
          <p>某段模拟信号已完成标定，四个等间隔采样的声压依次为 <MathFormula tex="0,\ 200,\ 0,\ -200" /> 微帕。用 Python 求这四点的有效声压和以一微帕为参考的声压级。</p>
          <template #solution>
            <p>按原书第 127 页式（4-7-1），先算有效值，再和同单位的参考声压相比。</p>
            <MathFormula display tex="L_p=20\log_{10}\frac{p_{\mathrm{rms}}}{p_{\mathrm{ref}}}\;\mathrm{dB}" />
            <p>先平方。两个零没有贡献，另外两项平方后相同。把平方和除以点数再开方，最后和参考值比。</p>
            <MathFormula display tex="p_{\mathrm{rms}}=\sqrt{\frac{2\times 200^2}{4}}\,\mu\mathrm{Pa}" />
            <pre><code>from math import sqrt, log10

p = [0, 200, 0, -200]  # 微帕
rms = sqrt(sum(x*x for x in p) / len(p))
print(round(rms, 2))
print(round(20 * log10(rms / 1), 2))</code></pre>
            <p>有效声压约为 <MathFormula tex="141.42\,\mu\mathrm{Pa}" />，声压级约为 <MathFormula tex="43.01\,\mathrm{dB\ re\ }1\,\mu\mathrm{Pa}" />。如果全部为零，程序要在取对数前单独处理。</p>
          </template>
        </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 470px; margin-top: .65rem; }
</style>
