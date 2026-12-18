<script>
export const terms = [
  ['匹配场处理（MFP）', '分析方法，无单位', '先算出声源在不同位置时各个探头可能收到什么，再与真实记录对比。越相似的位置，越值得进一步核实。'],
  ['声传播时间（走时）', '秒（s）或毫秒（ms）', '声音从发射器到接收器实际花的时间。比较前要对准两台设备的时钟。'],
  ['海洋声学层析', '测量方法，无单位', '利用多条路径上的声音走时等信息，反推海水中不同区域的声速、温度或海流。'],
  ['路径平均流速', '米每秒（m/s）', '水流沿声音行进路线的平均速度分量。沿途某一点的水流可能与这个平均值不同。'],
  ['矢量水听器', '声压用 Pa，振速用 m/s', '除了压力变化，还能记录水粒子朝几个方向来回运动的速度。这里的振速和声波传播速度是两回事。'],
]
</script>
<script setup>
import { computed, ref } from 'vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, reset } = usePlayback(4200)
const current = ref(1)
const times = computed(() => [1,-1].map(sign => 1500 / (1500 + sign*current.value) * 1000))
const difference = computed(() => times.value[1] - times.value[0])
const time = computed(() => progress.value * 1002)
const offset = i => Math.min(1, time.value / times.value[i]) * 290
</script>
<template>
  <article class="lesson-body acoustics">
    <section id="match" data-group="用声音反推环境">
      <h2>听一段记录，还能知道什么？</h2>
      <p>要找声源，可以试着预测它在不同位置时会留下什么记录。反过来，如果已经知道声源在哪儿，就可以研究沿途的水发生了什么变化。</p>
      <Concepts :items="terms.slice(0,3)" />
      <p class="source">原书 §9.1–9.2 · 书页 358、362–363 · PDF 371、375–376</p>
    </section>
    <section id="time" data-group="用声音反推环境">
      <h2>同一条路，两个方向各测一次</h2>
      <Concepts :items="terms.slice(3,4)" />
      <p>把两台设备固定在相距 1500 米的两端。它们同时发声，水也在流。顺流的声音会先到，逆流的声音会晚一点。</p>
      <figure class="lab">
        <div class="lab-header"><strong>往两个方向发声</strong><small>水中声速假设为每秒 1500 米</small></div>
        <svg viewBox="0 0 380 230" role="img" aria-label="上下两条线是同一段水路的相反方向。水流向右时，从左端出发的声音先到，下面两条到时刻度放大了差别。">
          <rect width="380" height="133" rx="11" fill="var(--deep)"/>
          <text x="190" y="24" text-anchor="middle" fill="#b3e9ff" font-size="14">{{ current > 0 ? '水流向右 →' : current === 0 ? '水静止' : '← 水流向左' }}</text>
          <g v-for="(t,i) in times" :key="i">
            <path :d="'M45 '+(52+i*49)+'H335'" stroke="#90c8d4" stroke-dasharray="4 4"/>
            <g fill="white" font-size="14" text-anchor="middle">
              <text x="23" :y="57+i*49">甲</text><text x="357" :y="57+i*49">乙</text>
            </g>
            <g :transform="'translate('+(i ? 335-offset(i) : 45+offset(i))+' '+(52+i*49)+') scale('+(i ? -1 : 1)+' 1)'">
              <path d="M-7 -8L9 0 -7 8Z" :fill="i ? '#ffbe7f' : '#8afff0'"/>
            </g>
            <text x="10" :y="166+i*31" fill="currentColor" font-size="14">{{ i ? '乙到甲' : '甲到乙' }}　{{ t.toFixed(2) }} ms</text>
            <path :d="'M178 '+(161+i*31)+'H358'" stroke="#b5c7cf" stroke-width="2"/>
            <circle :cx="268+(t-1000)*55" :cy="161+i*31" r="5" :fill="i ? 'var(--copper)' : 'var(--accent)'"/>
          </g>
          <path d="M268 143V205" stroke="#809fb0" stroke-dasharray="3 4"/>
          <text x="268" y="221" font-size="13" fill="currentColor" text-anchor="middle">1000 ms · 静水到时</text>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <label class="slider">流速 {{ current }} m/s<input v-model.number="current" type="range" min="-2" max="2" step=".5" @input="reset" /></label>
          <button @click="current=0; reset()">静水</button>
        </div>
        <figcaption>上图两条路几乎同时走完。下图把到达时间放大，左边的点先到。{{ current === 0 ? '静水中，两方向的走时相同。' : (difference > 0 ? '甲发出的声音' : '乙发出的声音')+'早到约 '+Math.abs(difference).toFixed(2)+' 毫秒。' }}负号表示水流向左。</figcaption>
      </figure>
      <p class="definition">先分清软件画的是<strong>平均走时</strong>还是<strong>双向走时差</strong>。在同一路径、水流远慢于声速时，前者主要反映声速，后者对沿途水流敏感。一条路径只给沿途的总体信息，不能单独画出每一处水温。</p>
    </section>
    <section id="vector" data-group="接收设备">
      <h2>多出来的三个通道记录什么？</h2>
      <Concepts :items="terms.slice(4)" />
      <p>一支三轴矢量水听器可以给出一路声压和三路振速，分别表示水粒子沿三个互相垂直的方向怎么动。写界面时，先核对各轴朝向，再给每路标单位。</p>
      <p class="source">原书 §9.4.1–9.4.2 · 图 9-5 · 书页 368–369 · PDF 381–382</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>给走时差保留方向</h2>
      <LessonExample label="程序题 · 两个方向谁先到">
        <p>同一条直线路径，两端时钟同步。甲到乙用 999.4 毫秒，乙到甲用 1000.6 毫秒。规定用乙到甲的走时减去甲到乙的走时，求差值并判断哪个方向先到。</p>
        <template #solution>
          <pre><code>ab, ba = 999.4, 1000.6
print(round(ba - ab, 2), "ms")
print("甲到乙" if ab &lt; ba else "乙到甲")</code></pre>
          <p>差值为正 1.2 毫秒，甲到乙先到。交换两个字段后，差值符号会反过来。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
<style scoped>
svg { max-width: 485px; }
</style>
