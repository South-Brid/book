<script>
export const terms = [
  ['声接收', '过程，无单位', '传感器感受到水里的声波，把它变成可记录的电信号。'],
  ['接收灵敏度', '例如毫伏每帕（mV/Pa）', '每受到 1 帕声压，水听器能给出多少电压。1 毫伏是千分之一伏。比较时要看频率和单位。'],
  ['散射', '现象，无单位', '声波碰到气泡等物体后，一部分声能改向别处传播。'],
  ['后向散射', '方向描述，无单位', '被散射的声音中，朝声源方向返回的部分。它能在原地的接收器上留下回波。'],
  ['共振', '发生的频率用 Hz', '物体受外力反复推动，在某些频率下振动特别强。气泡也会共振，这时很小的气泡就能散射出明显的声音。'],
]
</script>
<script setup>
import { ref, computed } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback'
import './acoustics.css'

const bubble = ref(true)
const { progress, playing, toggle, reset, seek } = usePlayback(4400)
const x = computed(() => 42 + progress.value * 320)
const radius = computed(() => Math.max(0, x.value - 202))
</script>
<template>
  <article class="lesson-body acoustics">
    <section id="receive" data-group="从声到电">
      <h2>两只水听器放在一起，电压为什么不同？</h2>
      <Concepts :items="terms.slice(0,2)" />
      <p>同一频率下，两只探头同时感受到 1 帕声压。一只每帕输出 2 毫伏，另一只每帕输出 4 毫伏。后者的电压波形高一倍，水里的声压却相同。软件里每路都要用自己的换算值。</p>
      <p class="source">原书 §7.1.1 · 图 7-1-1 · 书页 252–253 · PDF 266–267。电压数值为教学假设。</p>
    </section>
    <section id="scattering" data-group="从声到电">
      <h2>气泡为什么也能留下回波？</h2>
      <Concepts :items="terms.slice(2)" />
      <p class="source">原书 §7.2、§7.2.3 · 书页 260、265–268 · PDF 274、279–282</p>
      <figure class="lab">
        <div class="options">
          <button :aria-pressed="bubble" @click="bubble=true; reset()">有气泡</button>
          <button :aria-pressed="!bubble" @click="bubble=false; reset()">无气泡</button>
        </div>
        <svg viewBox="0 0 386 240" role="img" aria-label="左侧探头向右发射声音，声波碰到气泡时出现向各处扩散的散射声，其中一部分回到探头。">
          <defs><clipPath id="receive-field"><rect width="386" height="176" rx="12"/></clipPath></defs>
          <g clip-path="url(#receive-field)">
            <rect width="386" height="176" fill="var(--deep)"/>
            <path d="M42 87H367" stroke="white" stroke-opacity=".35" stroke-dasharray="4 4"/>
            <path d="M35 0V80" stroke="white"/>
            <rect x="24" y="69" width="18" height="36" rx="5" fill="#8bf3de"/>
            <path :d="'M'+x+' 45v84'" stroke="#6fe6ee" stroke-width="4"/>
            <circle v-if="bubble" cx="202" cy="87" r="10" stroke="#e2f4ff" stroke-width="2" fill="#3084a1"/>
            <circle v-if="bubble" cx="199" cy="83" r="2" fill="white"/>
            <g v-if="bubble && progress >= .5" stroke="#ffbc71" fill="none">
              <circle cx="202" cy="87" :r="radius" stroke-width="2.5"/>
              <path :d="'M202 87h-'+radius" stroke-dasharray="4 5"/>
              <circle :cx="202-radius" cy="87" r="5" fill="#ffbc71"/>
            </g>
            <g font-size="14" fill="white">
              <text x="9" y="128">收发探头</text><text x="202" y="62" text-anchor="middle">{{ bubble ? '气泡' : '清水' }}</text>
              <text x="316" y="26" fill="#8bf3de">入射声 →</text>
              <text v-if="bubble && progress >= .5" x="121" y="156" fill="#ffcb8a" stroke="var(--deep)" stroke-width="5" paint-order="stroke">← 返回探头的散射声</text>
            </g>
          </g>
          <path d="M42 199H362" stroke="#b7ccda" stroke-width="3"/>
          <circle :cx="x" cy="199" r="6" fill="var(--accent)"/>
          <g font-size="13" fill="currentColor">
            <text x="25" y="226">发射</text><text x="202" y="226" text-anchor="middle">{{ bubble ? '碰到气泡' : '经过中点' }}</text>
            <text x="378" y="226" text-anchor="end">{{ bubble ? '收到回波' : '没有回波' }}</text>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <button @click="seek(.75)">停在四分之三处</button>
          <button @click="reset">复位</button>
        </div>
        <figcaption>青色竖线代表向右走的声波。{{ bubble ? '经过气泡时，橙圈向各处扩散，盯住橙点看它如何回到探头。' : '清水里没有这个气泡，便少了这一路回波。' }}示意图只画传播方向，忽略水面和水底。</figcaption>
      </figure>
      <p class="definition">船尾附近突然多出一片亮点，先核对当时有没有搅起气泡。回波很强只说明收到的声音很强，不能单凭它断定水里有个大物体。</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>让两路电压可以比较</h2>
      <LessonExample label="程序题 · 电压换成声压">
        <p>同一单音下，两路水听器的输出有效值分别为 6 和 9 毫伏。对应的灵敏度是每帕 2 和 3 毫伏，均未额外放大。用 Python 比较两路的有效声压。</p>
        <template #solution>
          <p>每一路都用自己的电压除以每帕对应的毫伏数。</p>
          <pre><code>for mv, sensitivity in [(6, 2), (9, 3)]:
    print(mv / sensitivity, "Pa")</code></pre>
          <p>两路均为 3 帕。如果标定表给的是分贝形式的灵敏度，应先按标明的参考值换成线性单位。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
<style scoped>
svg { max-width: 480px; margin-top: 1rem; }
</style>
