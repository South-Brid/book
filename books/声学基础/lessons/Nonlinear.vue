<script>
export const terms = [
  ['线性响应', '关系，无单位', '输入变两倍，输出也变两倍。两路输入一起作用，结果等于各自输出相加。'],
  ['非线性', '现象，无单位', '上面的比例或相加关系不再成立。声波很强时，波形上不同位置可能以不同的速度向前走。'],
  ['波形畸变', '形状变化，无固定单位', '把两段波形的大小和时刻对齐后，形状仍然不同。比如原来的圆滑曲线，有一边变得更陡。'],
  ['二次谐波', '频率用赫兹（Hz）', '基频两倍处的成分。原来只有 1000 Hz 的纯音，发生非线性畸变后可能多出 2000 Hz。'],
  ['削顶', '现象，限幅值看纵轴', '输入超出设备能记录的范围，波峰或波谷被截平。频谱上也可能冒出新的峰。'],
]
</script>
<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { trace, spectrum, sampleRate } from './signal'
import { usePlayback } from './usePlayback'
import './acoustics.css'

const { progress, playing, toggle, reset, seek } = usePlayback(4200)
const clipped = ref(false)
// Before the shock forms, a sinusoid steepens according to x = phase + a sin(phase).
const samples = computed(() => Array.from({ length: 96 }, (_, i) => {
  const x = 2 * Math.PI * 1000 * i / sampleRate
  const a = .84 * progress.value
  if (clipped.value) {
    const limit = 1 - .68 * progress.value
    return Math.max(-limit, Math.min(limit, Math.sin(x)))
  }
  let phase = x
  for (let n = 0; n < 9; n++) phase -= (phase + a * Math.sin(phase) - x) / (1 + a * Math.cos(phase))
  return Math.sin(phase)
}))
const original = trace(samples.value.concat(0), 40, 80, 302, 42)
const bins = computed(() => spectrum(samples.value, 5000).filter(b => b.hz && b.hz % 1000 === 0))
function choose(mode) {
  clipped.value = mode
  seek(1)
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="shape" data-group="强声下的变化">
      <h2>如果只是变小，轮廓还能对齐</h2>
      <p>先看一条平滑的单音曲线。声音很强时，受挤压的部分可能走得更快，逐渐追上前面的部分。原本平缓的一侧会越来越陡。</p>
      <Concepts :items="terms.slice(0,3)" />
      <p class="source">原书第 10 章、§10.3.1 · 图 10-3-1 · 书页 307、312 · PDF 321、326</p>
    </section>
    <section id="harmonics" data-group="强声下的变化">
      <h2>发一个音，为什么频谱多出几根线？</h2>
      <Concepts :items="terms.slice(3)" />
      <figure class="lab">
        <div class="options">
          <button :aria-pressed="!clipped" @click="choose(false)">传播中变陡</button>
          <button :aria-pressed="clipped" @click="choose(true)">设备削顶</button>
        </div>
        <svg viewBox="0 0 370 300" role="img" aria-label="上图为两轮单音和畸变后的对照，下图画出基频和前几次谐波的相对幅度。">
          <g font-size="13" fill="currentColor">
            <text x="10" y="22">相对读数</text>
            <text x="344" y="22" text-anchor="end">灰虚线为原单音</text>
            <path d="M40 36V126M40 80H342M40 183V260H342" stroke="#94a9b6" fill="none"/>
            <text v-for="n in [1,0,-1]" :key="n" x="28" :y="84-n*42" text-anchor="end">{{ n }}</text>
            <path :d="original" stroke="#94a9b6" fill="none" stroke-dasharray="5 3" stroke-width="2"/>
            <path :d="trace(samples.concat(0),40,80,302,42)" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
            <text x="40" y="146">0</text><text x="191" y="146" text-anchor="middle">1</text><text x="342" y="146" text-anchor="end">2 ms</text>
            <text x="10" y="172">相对幅度</text>
            <text x="342" y="172" text-anchor="end">频谱 · 前五项</text>
            <text x="24" y="193">1</text><text x="24" y="264">0</text>
            <path d="M40 190H342" stroke="var(--line)" stroke-dasharray="4 3"/>
            <g v-for="(b,i) in bins" :key="i">
              <rect :x="60+i*60" :y="260-70*b.value" :height="70*b.value" width="20" :fill="i ? 'var(--copper)' : 'var(--accent)'"/>
              <text :x="70+i*60" y="281" text-anchor="middle">{{ b.hz }} Hz</text>
            </g>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <label class="slider">变化程度<input type="range" min="0" max="100" :value="progress*100" @input="seek($event.target.valueAsNumber/100)" /></label>
          <button @click="reset">复位</button>
        </div>
        <figcaption>跟着曲线看下方新长出的橙柱。{{ clipped ? '这里只模拟上下对称地截平，两端平整，主要出现三倍、五倍频率。' : '强声传播时波形一侧逐渐变陡，二倍频率处也长出谱峰。' }}图示只比较形状，横轴是单音两轮的时间，滑块不代表真实距离。</figcaption>
      </figure>
      <p class="source">原书 §10.3.3 · 图 10-3-2 · 书页 313–314 · PDF 327–328。设备削顶为软件对照演示。</p>
      <p class="definition">频谱多了几根线，别急着数声源。先查原始波形有没有连续顶在量程上限，再对比调低接收增益后重新采集的记录。仅调低画面缩放比例，恢复不了被截掉的部分。</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>检查录音有没有碰到上限</h2>
      <LessonExample label="程序题 · 找连续满刻度点">
        <p>测试设备的最高读数是 100。依次记录到 30、85、100、100、100、82。若连续至少三点达到上限就提示检查削顶，用 Python 判断这次是否要提示。</p>
        <template #solution>
          <p>低于上限时把连续次数归零。到达三点就发出提示。</p>
          <pre><code>count = 0
for value in [30, 85, 100, 100, 100, 82]:
    count = count + 1 if value == 100 else 0
    if count == 3:
        print("检查削顶")
        break</code></pre>
          <p>连续三点触顶，触发提示。这项检查只给出线索，还要看设备量程和原信号。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
<style scoped>
svg { max-width: 470px; margin-top: .5rem; }
</style>
