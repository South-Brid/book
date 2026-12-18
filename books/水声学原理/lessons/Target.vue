<script>
export const terms = [
  ['反向散射', '无单位', '声波碰到物体后，向来时的方向散回去。收发探头在一起时，收到的就是这部分回波。'],
  ['目标强度（TS）', '分贝（dB）', '把回声折算到距目标等效声中心一米处，再与照到目标的入射声强比较，描述目标把声音送回来的能力。'],
  ['目标姿态角', '度（°）', '描述目标朝向的角度。要先看零度定在哪儿，本图以鱼头正对探头为零度。'],
]
</script>

<script setup>
import { computed } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, seek } = usePlayback(8000, true)
const angle = computed(() => 90 * (1 - Math.abs(2 * progress.value - 1)))
// An illustrative response, not a species-specific fish scattering model.
const response = computed(() => 0.18 + 0.82 * Math.sin(angle.value * Math.PI / 180) ** 2)
const pulse = computed(() => (progress.value * 6 + .15) % 1)
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="target-strength" data-group="听懂鱼探仪">
      <h2>“这个目标的 TS 变了”</h2>
      <p>鱼探仪发出一声短响，鱼把一部分声音送回来。想比较两条鱼谁“回得响”，就得先把声源强弱和路上损失的影响扣掉。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §5.1.1 · 图 5-1 · 书页 167–168 · PDF 180–181。姿态角按下图约定。</p>
    </section>

    <section id="fish" data-group="听懂鱼探仪">
      <h2>同一条鱼，也会忽明忽暗</h2>
      <p>许多鱼体内有充气的鱼鳔，能把声音散向不同方向。鱼一转身，回到探头的那一份就可能变。拖动角度，看看鱼的位置没变时，下面的回波条会怎样变化。</p>
      <figure class="lab">
        <div class="lab-header"><strong>俯视水下 · 探头在左侧</strong><small>固定距离、频率和增益</small></div>
        <svg viewBox="0 0 356 238" role="img" aria-label="鱼绕中心转动，左边探头到鱼的距离保持不变。示意模型中侧身时回波比头朝探头时强。">
          <defs>
            <linearGradient id="ts-water" x2="1" y2=".4">
              <stop stop-color="#062d48"/><stop offset="1" stop-color="#0c6577"/>
            </linearGradient>
            <linearGradient id="ts-body" x2="0" y2="1">
              <stop stop-color="#78c8cc"/><stop offset=".5" stop-color="#d8eee7"/><stop offset="1" stop-color="#82c8c8"/>
            </linearGradient>
          </defs>
          <rect width="356" height="180" fill="url(#ts-water)" rx="12"/>
          <path d="M37 90L191 29Q219 90 191 151Z" fill="#7be3d9" opacity=".09" />
          <g fill="none" stroke="#a0d6db" opacity=".46" stroke-dasharray="3 4">
            <circle cx="251" cy="90" r="77" />
            <path d="M37 90H330M251 12V168" />
          </g>
          <rect x="13" y="77" width="17" height="26" rx="5" fill="#afcfd3"/>
          <rect x="28" y="70" width="8" height="40" rx="4" fill="#f3fdff"/>
          <g fill="#e3ffff" font-size="13">
            <text x="10" y="54">探头</text>
            <text x="88" y="55">发出 →</text>
            <text x="88" y="136" fill="#ffcc91">← 返回</text>
            <text x="171" y="101" text-anchor="end">0°</text>
            <text x="266" y="21">90°</text>
          </g>
          <g fill="none" stroke-linecap="round">
            <path d="M48 73H151l-7 -4" stroke="#93ebe7" stroke-width="2"/>
            <path d="M151 107H48l7 4" stroke="#ffc077" :stroke-width="1 + response * 4"/>
            <path v-if="pulse < .5" d="M-5 -12Q5 0 -5 12" :transform="'translate(' + (46 + pulse * 208) + ' 73)'" stroke="white" stroke-width="3"/>
            <path v-else d="M5 -12Q-5 0 5 12" :transform="'translate(' + (46 + (1 - pulse) * 208) + ' 107)'" stroke="#ffc077" :stroke-width="1 + response * 4"/>
          </g>
          <g :transform="'translate(251 90) rotate(' + angle + ')'">
            <path d="M-14 -12L9 -31 4 -12M-14 12L9 31 4 12M37 0Q52 -14 68 -16L62 0 68 16Q52 14 37 0Z" fill="#68c6c3" stroke="#b3ece5"/>
            <path d="M-56 0Q-45 -24 -10 -20Q17 -18 46 0Q17 18 -10 20Q-45 24 -56 0Z" fill="url(#ts-body)" stroke="#d6fffb"/>
            <path d="M-29 -17Q-20 0 -29 17" fill="none" stroke="#326f78" stroke-width="1.3"/>
            <circle v-for="side in [-1,1]" :key="side" cx="-41" :cy="side*8" r="3" fill="#154254"/>
            <ellipse cx="-1" cy="0" rx="20" ry="6" fill="#ffbd76" stroke="#a76124" stroke-width="1.2"/>
          </g>
          <g font-size="13" fill="var(--deep)">
            <text x="6" y="204">相对回波</text>
            <text x="83" y="229">弱</text><text x="334" y="229">强</text>
          </g>
          <rect x="83" y="192" width="264" height="13" rx="6.5" fill="#eef1f2"/>
          <rect x="83" y="192" :width="264 * response" height="13" rx="6.5" fill="var(--copper)"/>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : '播放转身' }}</button>
          <label class="slider">朝向 <MathFormula :tex="Math.round(angle) + '^\\circ'" />
            <input type="range" min="0" max="90" step="1" :value="angle" :aria-valuetext="Math.round(angle) + ' 度'" @input="seek($event.target.value / 180)" />
          </label>
        </div>
        <figcaption>鱼身内的橙色椭圆代表鱼鳔。这个示意里，鱼侧身时回波较强。不同鱼种、姿态和频率下，最强方向会变。条长只表示相对强弱，不能当作实测 TS。</figcaption>
      </figure>
      <p class="source">原书 §5.2.3–5.2.4 · 图 5-5、充气鱼鳔模型与体长模型 · 书页 175–177 · PDF 188–190</p>
      <p><strong>看图时先分清字段。</strong>“回波幅度”还受距离和接收增益影响。即使已经换算成 TS，同样长的鱼也会有不同读数。原书图 5-5 中，沿同一鱼长往上看，测量点就散在不同高度。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>给回放页面挑两条可比较的记录</h2>
      <LessonExample label="程序题 · 同频率下，哪次 TS 更高？">
        <p>同一条鱼的三条记录依次写成（频率 kHz，朝向 °，TS dB）。数据为（38，0，−42）、（38，90，−34）、（120，90，−30）。其余测量条件一致。用 Python 只比较 38 kHz 的两条记录，输出 TS 较高的朝向和相差的分贝数。</p>
        <template #solution>
          <p>先筛频率，再按带符号的 TS 比较。负值也有大小，取绝对值会把顺序颠倒。</p>
          <pre><code>rows = [(38, 0, -42), (38, 90, -34),
        (120, 90, -30)]
by_angle = {a: ts for f, a, ts in rows if f == 38}
print(max(by_angle, key=by_angle.get))
print(max(by_angle.values()) - min(by_angle.values()))</code></pre>
          <p>这组记录中，<MathFormula tex="90^\circ" /> 时高出 <MathFormula tex="8\,\mathrm{dB}" />。这是对示例数据的比较，不能据此推算另一条鱼的体长。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 494px; }
</style>
