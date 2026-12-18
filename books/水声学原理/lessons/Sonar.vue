<script>
export const terms = [
  ['声呐', '设备或系统，无单位', '利用水中的声音探测周围环境。既能主动发声后听回波，也能只接收别处的声音。'],
  ['水听器', '器件，无单位', '水下的麦克风。把声音引起的压强变化，也就是声压，变成电信号。'],
  ['回波', '到达时间常用毫秒（ms）', '发出去的声音遇到物体，反射或散射后又传回接收端的那部分。'],
  ['声源级（SL）', '分贝（dB）', '发声有多强。水下通常折算到距声源 1 米处，以 1 微帕为声压参考。'],
  ['传播衰减', '总量常用分贝（dB）', '声音走过一段水路后变弱。可能是声音传向更大范围，也可能是水把声能转成热，或声波碰到气泡后分散到其他方向。'],
  ['传播损失（TL）', '分贝（dB）', '从参考位置传到接收点，声级一共降了多少。这里的 TL 指单程。'],
  ['目标强度（TS）', '分贝（dB）', '同样的声音照到物体上，它朝指定方向反射声音的能力。鱼的朝向也会影响它。'],
  ['吸收系数', '分贝每千米（dB/km）', '在指定频率和水体条件下，每走一千米，单因水的吸收损失多少分贝。'],
  ['频带', '赫兹（Hz）', '接收或分析时取的一段频率范围。赫兹表示每秒振动多少次。'],
  ['环境噪声级（NL）', '分贝（dB）', '接收频带里的背景声有多强。比较两次读数前先核对频带。'],
  ['信噪比（SNR）', '常用分贝（dB）', '同一频带、同一段时间里，信号功率与噪声功率之比。比值越高，信号从背景里分辨出来通常越容易。'],
  ['指向性指数（DI）', '分贝（dB）', '描述设备集中向某个方向发声，或优先接收某个方向声音的能力。'],
  ['检测阈（DT）', '分贝（dB）', '在规定的检出和误报要求下，系统需要达到的信噪比。它会随算法和要求变化。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const active = ref(true)
const { progress, playing, toggle, reset, seek } = usePlayback(4800)
const outgoing = computed(() => active.value && progress.value < .5)
const fraction = computed(() => active.value ? 1 - Math.abs(1 - 2 * progress.value) : 1 - progress.value)
const stage = computed(() => {
  if (progress.value === 1) return active.value ? '收到回声' : '听到鲸声'
  if (!active.value) return '鲸声传向水听器'
  if (progress.value === .5) return '鱼体反射'
  return outgoing.value ? '探头发声' : '回声返回'
})
function choose(mode) {
  active.value = mode
  reset()
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="mode" data-group="声呐怎样工作">
      <h2>先分清谁发声，谁在听</h2>
      <Concepts :items="terms.slice(0,3)" />
      <p><strong>主动声呐</strong>自己发声、等回声，像鱼探仪。<strong>被动声呐</strong>只听已有的声音，像水下录音站听鲸叫。</p>
      <p class="source">原书 §1.1、§1.2.1 · 图 1-1、1-2 · 书页 3–4 · PDF 16–17</p>
      <figure class="lab">
        <div class="options">
          <button :aria-pressed="active" @click="choose(true)">主动 · 鱼探仪</button>
          <button :aria-pressed="!active" @click="choose(false)">被动 · 听鲸声</button>
        </div>
        <svg viewBox="0 0 386 203" role="img" :aria-label="active ? '船底探头向鱼发声，回声沿原路返回。' : '鲸叫从右侧传向左侧水听器，接收器不发声。'">
          <defs>
            <linearGradient id="sonar-sea" x2="0" y2="1">
              <stop stop-color="#217e86" /><stop offset="1" stop-color="#082f4c" />
            </linearGradient>
          </defs>
          <rect width="386" height="202" rx="10" fill="#eaf6f8" />
          <circle cx="341" cy="20" r="12" fill="#ffc679" />
          <path d="M0 39 Q16 34 32 39 T64 39 T96 39 T128 39 T160 39 T192 39 T224 39 T256 39 T288 39 T320 39 T352 39 T386 39 V192 Q386 202 376 202 H10 Q0 202 0 192Z" fill="url(#sonar-sea)" />
          <path d="M112 40 H164 L84 201 H32 M187 40 H201 L138 201 H111" fill="white" opacity=".055" />
          <g v-if="active">
            <path d="M53 25 V8 H62 M34 35 V21 H85 L97 35" fill="none" stroke="#174359" stroke-width="3" />
            <path d="M19 33 H87 L118 27 L102 48 H32Z" fill="#09344b" />
            <path d="M28 42 H107" stroke="#f29a4e" stroke-width="4" />
            <path d="M289 141 Q309 113 351 139 L370 124 L369 155 L351 145 Q309 168 289 141" fill="#ffd08e" />
            <path d="M310 129 Q318 112 339 132 M318 150 L334 162 L333 148" fill="#eb904d" />
            <circle cx="303" cy="139" r="3" fill="#16374d" />
          </g>
          <g v-else>
            <path d="M65 11 V92" stroke="#17394c" stroke-width="3" />
            <path d="M42 41 L49 25 H81 L88 41Z" fill="#f2873b" />
            <path d="M283 142 Q296 108 330 132 Q353 147 369 117 Q371 107 360 105 Q380 101 378 121 Q363 173 305 160 Q288 156 283 142" fill="#a4dbed" />
            <path d="M285 145 Q298 162 344 151 Q315 169 292 155Z" fill="white" />
            <path d="M316 145 Q320 165 344 169 L331 146" fill="#569cae" />
            <circle cx="299" cy="140" r="3" fill="#16374d" />
          </g>
          <rect x="54" :y="active ? 48 : 84" width="22" height="16" rx="4" fill="#062d3c" stroke="white" />
          <g font-size="16" fill="white" text-anchor="middle">
            <text x="50" :y="active ? 106 : 140">{{ active ? '收发探头' : '水听器' }}</text>
            <text x="329" y="187">{{ active ? '鱼' : '发声的鲸' }}</text>
            <text x="222" y="69" fill="#fff2cb">{{ stage }}</text>
          </g>
          <g :transform="`translate(65 ${active ? 64 : 100}) rotate(${active ? 19.05 : 10.4})`">
            <line :x2="active ? 237 : 222" stroke="#c2e4ed" stroke-width="2" stroke-dasharray="4 6" />
            <g :transform="`translate(${(active ? 237 : 222) * fraction} 0) scale(${outgoing ? 1 : -1} 1)`">
              <circle r="11" fill="#fff" opacity=".2" />
              <path d="M-6 -7 L9 0 L-6 7Z" :fill="outgoing ? '#80fff0' : '#ffc471'" />
              <path d="M12 -11 Q22 0 12 11 M19 -15 Q32 0 19 15" stroke="white" fill="none" stroke-width="2" />
            </g>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <button @click="reset">回到起点</button>
          <label class="slider">进度<input type="range" min="0" max="1" step=".01" :value="progress" @input="seek($event.target.value)" /></label>
        </div>
        <figcaption>{{ active ? '看箭头在鱼身上掉头。发射和接收在同一处，传播损失要算去、回两趟。' : '看箭头从鲸的位置出发。只算鲸到水听器这一趟，也不用算目标反射。' }}动画只演示先后顺序。</figcaption>
      </figure>
    </section>
    <section id="levels" data-group="声呐怎样工作">
      <h2>读懂声呐方程里的缩写</h2>
      <p>声呐方程把一路上的变化合起来，判断信号到了接收端，还能不能从干扰里分辨出来。</p>
      <p>分贝（dB）用来表达两个量比较的结果。例如参考相同时，声压级下降约 6 分贝，有效声压就只剩一半。水下常用一微帕作声压参考，一微帕是百万分之一帕。</p>
      <Concepts :items="terms.slice(3,8)" />
      <p><strong>看到 TL，先看单位。</strong>声音会向四周散开，也会被水吸收。TL 包含这两项影响。吸收系数乘上路程，只得到其中的吸收损失。</p>
      <p>收发位置分开时，去程和回程可能不同，要分别计算。</p>
    </section>
    <section id="noise-limit" data-group="接收端的判断">
      <h2>有回波，软件就一定能认出来吗？</h2>
      <p>一条鱼返回的声音也许没变，船上的机器却突然响了。背景声变强，原本清楚的回声就可能被盖住。</p>
      <Concepts :items="terms.slice(8)" />
      <p>用同一张图比较两次记录时，先确认接收的方向、频率范围和判定标准一致。</p>
      <p class="source">原书 §1.3–1.4 · 图 1-4 · 书页 8–13 · PDF 21–26。吸收系数见 §2.2.1、§2.2.3 · 书页 30、32–33 · PDF 43、45–46</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>给传播损失字段加上单位</h2>
      <LessonExample label="程序题 · 核对单程和双程的读数">
        <p>某次模拟中，单程 2 千米，扩展损失为 66 分贝，吸收系数为每千米 1.5 分贝。只计这两种损失，去程与回程条件相同。用 Python 输出单程 TL 和双程传播损失。</p>
        <p class="source">自编应用 · 原书 §1.4.2、§2.2.3 · 书页 12、33 · PDF 25、46</p>
        <template #solution>
          <p>先把每千米的数换成这段路的吸收损失，再和扩展损失相加。</p>
          <pre><code>km = 2
db_per_km = 1.5
loss = km * db_per_km
tl_db = 66 + loss
print(tl_db, 2 * tl_db)</code></pre>
          <p>单程 69 分贝，双程 138 分贝。这里还没算目标反射能力。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 520px; margin-top: 14px; }
</style>
