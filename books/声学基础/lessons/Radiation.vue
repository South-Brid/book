<script>
export const terms = [
  ['声辐射', '过程，无单位', '振动的物体把能量以声波的形式送到周围。这里的“辐射”指发出声音。'],
  ['声功率', '瓦（W）', '声源每秒发出多少声能。改变接收位置不会改变声源本身的功率。'],
  ['声强', '瓦每平方米（W/m²）', '每秒穿过单位面积的声能。测量面正对传播方向，同样的功率铺得越开，每平方米分到的就越少。'],
  ['球面扩展', '损失常用分贝（dB）', '声音向四周传开，所经过的球面越来越大。即使水没有吸收声能，远处测到的声压也会变小。'],
  ['阵元与阵列', '阵元按个计数', '把多个发声或接收单元按一定位置排在一起，就是阵列。每一个单元叫阵元。'],
  ['指向性', '方向用度（°）描述', '在相同距离上，不同方向发出或接收到的声音强弱不同。图上伸得远的方向表示相对响应更强。'],
  ['波束与主瓣', '波束宽度常用度（°）', '较集中的发射或接收方向形成波束。在指向图上，围绕主要方向的那一瓣叫主瓣。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback'
import './acoustics.css'

const { progress, playing, toggle, reset } = usePlayback(4500, true)
const distance = ref(2)
const pair = ref(true)
const angle = ref(45)
const response = deg => pair.value ? Math.cos(Math.PI / 2 * Math.sin(deg * Math.PI / 180)) : 1
const point = (deg, r) => [190 + r * Math.sin(deg * Math.PI / 180), 164 - r * Math.cos(deg * Math.PI / 180)]
const outline = computed(() => Array.from({ length: 181 }, (_, i) =>
  point(i - 90, 121 * response(i - 90)).join(',')).join(' '))
const direction = computed(() => point(angle.value, 121))
const marker = computed(() => point(angle.value, 121 * response(angle.value)))
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="spreading" data-group="距离与强弱">
      <h2>声音传开，同一份能量分给更大的面积</h2>
      <p>想象一个很小的发声器悬在水里，向四周均匀发声。先把水面、水底和吸收的影响都拿掉，单看距离。</p>
      <Concepts :items="terms.slice(0,4)" />
      <p class="source">原书 §6.1.1 · 图 6-1-1、式（6-1-5） · 书页 202–203 · PDF 216–217</p>
      <figure class="lab">
        <div class="lab-header"><strong>移动水听器</strong><small>相对 1 米处 · 单程</small></div>
        <svg viewBox="0 0 380 188" role="img" aria-label="声源向外发出一圈圈波，水听器越远，右边声压和声强的柱子就越矮。">
          <rect width="190" height="188" rx="11" fill="var(--deep)"/>
          <circle v-for="n in 5" :key="n" cx="95" cy="94" :r="(n-1+progress)*18" stroke="#87ebdf" fill="none" stroke-width="2" :opacity="1-(n-1+progress)*.18"/>
          <circle cx="95" cy="94" :r="distance*20" stroke="white" stroke-dasharray="3 3" fill="none"/>
          <circle cx="95" cy="94" r="6" fill="#fff"/>
          <path :d="'M'+(95+distance*20)+' 0V94'" stroke="#ffcb7f"/>
          <rect :x="90+distance*20" y="84" width="10" height="20" rx="4" fill="#ffbd76"/>
          <text x="95" y="117" text-anchor="middle" fill="white" font-size="13">声源</text>
          <g v-for="(value,i) in [1/distance,1/(distance*distance)]" :key="i" :transform="'translate('+(245+88*i)+' 0)'" text-anchor="middle" font-size="14" fill="currentColor">
            <rect x="-19" y="38" width="38" height="114" rx="4" fill="#e8f1f3"/>
            <rect x="-19" :y="152-114*value" width="38" :height="114*value" rx="3" :fill="i ? 'var(--copper)' : 'var(--accent)'"/>
            <text y="24" font-weight="bold">{{ Number((100*value).toFixed(2)) }}%</text>
            <text y="175">{{ i ? '声强' : '声压幅度' }}</text>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : '播放扩展' }}</button>
          <label class="slider">距离 {{ distance }} m<input v-model.number="distance" type="range" min="1" max="4" step="1"/></label>
          <button @click="distance = 2; reset()">复位</button>
        </div>
        <figcaption>左图是球面的一个切面，橙色是水听器。距离从 1 米变到 2 米，球面积变成四倍。声强剩四分之一，声压幅度剩一半。两个百分数各自和 1 米处比较。</figcaption>
      </figure>
    </section>
    <section id="direction" data-group="方向与强弱">
      <h2>换个方向，为什么也会变弱？</h2>
      <Concepts :items="terms.slice(4)" />
      <p class="source">原书 §6.3.1–6.3.2 · 图 6-3-1、式（6-3-3） · 书页 211–213 · PDF 225–227</p>
      <figure class="lab">
        <div class="options">
          <button :aria-pressed="!pair" @click="pair=false">一个发声点</button>
          <button :aria-pressed="pair" @click="pair=true">两个发声点</button>
        </div>
        <svg viewBox="0 0 380 202" role="img" aria-label="只画前半圈方向，单声源近似半圆，两个同步声源正前方强、左右弱。">
          <path d="M69 164 a121 121 0 0 1 242 0 M69 164H311 M190 43V164" fill="none" stroke="#889ca7" stroke-dasharray="4 4"/>
          <polygon :points="'190,164 '+outline" fill="var(--tint)" stroke="var(--accent)" stroke-width="2.5"/>
          <line x1="190" y1="164" :x2="direction[0]" :y2="direction[1]" stroke="var(--copper)" stroke-width="2"/>
          <circle :cx="marker[0]" :cy="marker[1]" r="5" fill="var(--copper)"/>
          <g fill="currentColor" text-anchor="middle" font-size="14">
            <text x="190" y="29">正前方 0°</text><text x="40" y="169">−90°</text><text x="338" y="169">90°</text>
            <text x="190" y="191">相对声压幅度 {{ Math.round(100 * response(angle)) }}%</text>
          </g>
        </svg>
        <label class="controls">观察角 {{ angle }}°<input v-model.number="angle" type="range" min="-90" max="90" step="5" /></label>
        <figcaption>看中心到橙点的长度。两个相同的发声点同步振动、间隔半个波长时，远处正前方的两路声音互相加强，正侧方恰好抵消。只画前半圈，每种配置都以自己的正前方为 100%。</figcaption>
      </figure>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>检查距离补偿曲线</h2>
      <LessonExample label="程序题 · 只考虑球面扩展">
        <p>同一声源在均匀水中向四周发声，忽略吸收和反射。10 米处有效声压为 2 帕。用 Python 估算 20 米和 40 米处的有效声压。</p>
        <template #solution>
          <p>从原书式（6-1-5）读出，距离变成几倍，声压就除以几。</p>
          <MathFormula display tex="p(r)=p(r_0)\frac{r_0}{r}" />
          <pre><code>for r in (20, 40):
    print(r, 2 * 10 / r)</code></pre>
          <p>20 米处为 1 帕，40 米处为 0.5 帕。测深回波还要考虑来回两段传播和反射。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
<style scoped>
svg { max-width: 480px; margin-top: 8px; }
</style>
