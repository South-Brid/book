<script>
export const terms = [
  ['频谱', '横轴常用 Hz，纵轴看谱的类型', '把一段声音按频率拆开，显示各个频率成分有多强。这里画相对幅度，最高的峰代表最强的单音成分。'],
  ['谱峰', '位置用 Hz，高度看纵轴', '频谱上突出的尖峰。横坐标告诉你这个成分每秒振动多少次。'],
  ['谐波', '频率用 Hz', '基频是重复波形每秒重复的次数。频率为基频整数倍的成分叫谐波，例如基频 1000 Hz 的二次谐波在 2000 Hz。'],
  ['底噪', '与当前频谱纵轴同单位', '没有明显信号的频率附近，背景噪声铺成的底部。底噪抬高，原来突出的弱峰可能被遮住。'],
  ['信噪比（SNR）', '常用分贝（dB）', '在相同频带和时间范围内，信号功率和噪声功率的比值。0 dB 表示两者一样大，数值越大，信号相对越强。'],
  ['快速傅里叶变换（FFT）', '算法，无单位', '软件用它快速算出一段数据里有哪些频率成分。看 FFT 窗口，先认频率轴和幅度刻度。'],
  ['瀑布图', '时间、频率、色标', '把一段段频谱按时间排在一起，用颜色表示强弱。看一条亮线能追踪某个音持续了多久。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import { computed, onUnmounted, ref } from 'vue'
import { burst, perMs, spectrum, trace } from './signal'
import './acoustics.css'

const tone = ref(1000)
const extra = ref(false)
const noisy = ref(false)
const running = ref(false)
let timer
function stop() {
  clearInterval(timer)
  running.value = false
}
function sweep() {
  if (running.value) return stop()
  tone.value = 500
  running.value = true
  timer = setInterval(() => {
    tone.value += 50
    if (tone.value >= 1500) stop()
  }, 180)
}
onUnmounted(stop)

// Keep the noise samples identical between settings so the effect is easy to see.
let seed = 31
const noise = burst().map(() => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 2 ** 31 - 1
})
const samples = computed(() => burst(tone.value, 1, extra.value ? .5 : 0)
  .map((v, i) => v + noise[i] * (noisy.value ? 1.25 : .06)))
const wave = computed(() => trace(samples.value.slice(0, 4 * perMs + 1), 40, 80, 384, 19))
const bins = computed(() => spectrum(samples.value, 4000))
const peaks = computed(() => bins.value.filter(b => b.value > .32))
const x = hz => 40 + .096 * hz
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="spectrum" data-group="看频率">
      <h2>“波形这么乱，那个单音还在吗？”</h2>
      <p>一个单音是只有一种频率的声音。想象把合奏里的不同音分开。波形按时间排，频谱则把声音拆开，按频率排。</p>
      <Concepts :items="terms.slice(0, 3)" />
      <figure class="lab">
        <div class="lab-header">
          <strong>同一段信号，两种看法</strong>
          <small>模拟记录 · 20 毫秒</small>
        </div>
        <div class="options">
          <button :aria-pressed="extra" @click="extra = !extra">{{ extra ? '移除第二个音' : '加一个倍频音' }}</button>
          <button :aria-pressed="noisy" @click="noisy = !noisy">{{ noisy ? '恢复低噪声' : '抬高底噪' }}</button>
        </div>
        <svg viewBox="0 0 440 324" role="img" aria-label="上方是前四毫秒的波形，下方是整段的幅度谱。调整频率时波形疏密和谱峰位置一起变。">
          <g fill="currentColor" font-size="14">
            <text x="10" y="23" font-weight="bold">波形 · 相对读数</text>
            <text x="424" y="23" text-anchor="end">时间 (ms)</text>
            <rect x="40" y="29" width="384" height="102" rx="6" fill="var(--pale)" />
            <text x="10" y="181" font-weight="bold">频谱 · 相对幅度</text>
            <text x="424" y="181" text-anchor="end">频率 (Hz)</text>
            <path d="M40 29V131M40 80H424M40 196V294H424" stroke="#7a94a2" fill="none" />
            <text x="31" y="85" text-anchor="end">0</text>
            <g v-for="v in [0,1,2,3,4]" :key="v" text-anchor="middle">
              <path :d="'M'+x(1000*v)+' 29v102m0 65v98'" stroke="#cbdee2" stroke-dasharray="3 4" />
              <text :x="x(1000*v)" y="147">{{ v }}</text>
              <text :x="x(1000*v)" y="314">{{ 1000*v }}</text>
            </g>
            <path :d="wave" fill="none" stroke="var(--accent)" stroke-width="1.8" />
            <g v-for="v in [0,.5,1]" :key="v">
              <line x1="40" x2="424" :y1="294-72*v" :y2="294-72*v" stroke="#dce8ec"/>
              <text x="31" :y="299-72*v" text-anchor="end">{{ v }}</text>
            </g>
            <line v-for="b in bins" :key="b.hz" :x1="x(b.hz)" :x2="x(b.hz)" y1="294" :y2="294-72*b.value"
              :stroke="b.value < .32 ? '#638995' : b.hz === tone ? 'var(--accent)' : 'var(--copper)'" stroke-width="3.4"/>
            <g v-for="b in peaks" :key="b.hz" :fill="b.hz === tone ? 'var(--accent)' : 'var(--copper)'">
              <circle :cx="x(b.hz)" :cy="294-72*b.value" r="4" />
              <text :x="x(b.hz)" :y="284-72*b.value" text-anchor="middle" font-weight="bold">{{ b.hz }} Hz</text>
            </g>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="sweep">{{ running ? '暂停' : '慢放升调' }}</button>
          <label class="slider">主音 <input v-model.number="tone" type="range" min="500" max="1500" step="50" @input="stop" aria-label="主音频率" :aria-valuetext="tone + ' 赫兹'" /></label>
          <button @click="stop(); tone = 1000; extra = false; noisy = false">复位</button>
        </div>
        <figcaption>点「慢放升调」，上面的波越挤，下面的峰越靠右。{{ extra ? '橙色峰的频率总是主音的两倍，叫二次谐波。' : '再加一个倍频音，就能看到两根谱峰。' }}{{ noisy ? '小柱子整体变高，主峰仍在。' : '' }}</figcaption>
      </figure>
      <p class="source">原书 §1.5 · 书页 27–30 · PDF 41–44。书中用周期力说明复杂波形能拆成一组简单波。这里给前一课的发射参考信号加了一点背景噪声。</p>
    </section>
    <section id="floor" data-group="看频率">
      <h2>“底噪抬了，信噪比掉了。”</h2>
      <Concepts :items="terms.slice(3, 5)" />
      <p>点「抬高底噪」。主音没调小，背景却更强了，单音就更难分辨。功率指每秒传递的能量，频带指你正在查看的那一段频率范围。主峰和旁边一根小柱的高度差，不能直接当成整段信噪比。</p>
      <p class="definition">同事发来两张频谱截图，先问<strong>“是同一个通道、同一段时间、同一套频谱设置吗？”</strong> 比较时还要看纵轴刻度。自动缩放会让很弱的峰看起来也很高。</p>
    </section>
    <section id="waterfall" data-group="看频率">
      <h2>FFT 和瀑布图怎么看？</h2>
      <Concepts :items="terms.slice(5)" />
        <figure class="waterfall">
          <svg viewBox="0 0 320 166" role="img" aria-label="时间向下增加，频率向右增加。开始时一千赫兹有一条亮线，中间又出现一条两千赫兹的短线。">
            <rect x="50" y="26" width="252" height="114" fill="var(--deep)" rx="4" />
            <g v-for="i in 18" :key="i">
              <rect v-for="j in 42" :key="j" :x="50+(j-1)*6" :y="29+(i-1)*6" width="6" height="6" fill="#59c0c7" :opacity=".08+.24*(1+noise[(i-1)*42+j])/2" />
            </g>
            <path d="M134 29v108" stroke="#a4f5d7" stroke-width="5" />
            <path d="M218 66v44" stroke="#ffd17a" stroke-width="5" />
            <g font-size="12" fill="currentColor" text-anchor="middle">
              <text x="50" y="18">0</text><text x="134" y="18">1000</text><text x="218" y="18">2000</text><text x="296" y="18">3000</text>
              <text x="176" y="158">频率 (Hz)</text><text x="23" y="47">较早</text><text x="23" y="89">↓</text><text x="23" y="133">较晚</text>
            </g>
          </svg>
          <figcaption>瀑布图把连续的频谱一行行排起来。示意图里，横向看频率，向下看时间，亮度表示强弱。左边的音一直在，右边的音只出现了一会儿。实际软件先认坐标轴和色标。</figcaption>
        </figure>
        <p class="source">软件补充 · <a href="https://dosits.org/science/measurement/how-are-sounds-viewed-and-analyzed/">DOSITS 声音的显示与分析</a></p>

    </section>
    <section id="programming" data-group="软件应用">
      <h2>把频谱格子换成赫兹</h2>
        <LessonExample label="程序题 · 检查光标的频率读数">
          <p>一段实信号以 <MathFormula tex="48\,000\,\mathrm{Hz}" /> 采样，取 <MathFormula tex="960" /> 点做等长 FFT，不补零。从零频开始编号，第一个格子的下标是零。两个峰的下标为 <MathFormula tex="20" /> 和 <MathFormula tex="40" />，对应频率各是多少？</p>
          <template #solution>
            <p>先用采样率除以变换长度，得到相邻格子之间的频率差。再乘峰的下标。</p>
            <MathFormula display tex="\Delta f=\frac{48\,000}{960}\,\mathrm{Hz}=50\,\mathrm{Hz}" />
            <pre><code>fs, size = 48000, 960
for k in (20, 40):
    print(k * fs / size, "Hz")</code></pre>
            <p>这两个峰分别在 <MathFormula tex="1\,000\,\mathrm{Hz}" /> 和 <MathFormula tex="2\,000\,\mathrm{Hz}" />。频率格距和实际分辨相邻两个音的能力要区分开。</p>
          </template>
        </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 528px; }
.waterfall { max-width: 340px; margin: 1rem auto; }
@media (max-width: 540px) {
  .lab svg g { font-size: 16px; }
  .controls .slider { flex-basis: 9rem; }
}
</style>
