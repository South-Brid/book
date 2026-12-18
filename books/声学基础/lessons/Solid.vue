<script>
export const terms = [
  ['介质', '物质类别，无单位', '传递声波的物质。水、空气、金属都能传声。'],
  ['质点', '模型，无单位', '为了描述振动，把材料中的一小块看作一个点。图上的橙点一直标记同一块材料。'],
  ['纵波', '波的类型，无单位', '材料来回振动的方向和波向前传播的方向平行。相邻部分交替挤紧和松开。'],
  ['横波（剪切波）', '波的类型，无单位', '材料来回振动的方向和波向前传播的方向垂直。相邻部分发生错动。'],
  ['波速', '米每秒（m/s）', '波在材料中每秒前进的距离。即使材料相同，纵波和横波也能有不同的速度。'],
]
</script>
<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback'
import './acoustics.css'

const { progress, playing, toggle, reset, seek } = usePlayback(2600, true)
const liquid = ref(false)
const columns = computed(() => Array.from({length: 27}, (_, i) => {
  const shift = 9 * Math.sin(2 * Math.PI * (progress.value - (i-13)/13))
  return { x: 30+i*12, shift }
}))
</script>
<template>
  <article class="lesson-body acoustics">
    <section id="wave-types" data-group="看材料怎么动">
      <h2>敲金属，里面的振动可以有两个方向</h2>
      <p>水里能传递挤压。固体还可以在相邻部分发生错动后，把它们拉回原位。于是，固体内部还能传播另一种波。</p>
      <Concepts :items="terms.slice(0,4)" />
      <p class="source">原书第 11 章开头、§11.2.1 · 书页 332、338–340 · PDF 346、352–354</p>
      <figure class="lab">
        <div class="options">
          <button :aria-pressed="!liquid" @click="liquid=false">均匀固体</button>
          <button :aria-pressed="liquid" @click="liquid=true">理想水体</button>
        </div>
        <svg viewBox="0 0 372 255" role="img" aria-label="上排纵波的橙点左右移动，下排固体中的横波橙点上下移动。理想水体内部不能传播这种横波。">
          <g v-for="(name,row) in ['纵波','横波']" :key="name" :transform="'translate(0 '+row*124+')'">
            <text x="10" y="22" fill="currentColor" font-size="14">{{ name }}</text>
            <text x="360" y="22" fill="var(--accent)" font-size="14" text-anchor="end" v-if="!row || !liquid">传播方向 →</text>
            <rect x="6" y="33" width="360" height="85" rx="10" fill="var(--deep)"/>
            <g v-if="!row || !liquid">
              <g v-for="(p,i) in columns" :key="i" :transform="'translate('+(p.x+(row ? 0 : p.shift))+' '+(row ? p.shift : 0)+')'">
                <path d="M0 51h.1 M0 63h.1 M0 75h.1 M0 87h.1 M0 99h.1" stroke-linecap="round" stroke-width="4.3" stroke="#b3e4ee"/>
              </g>
              <path :d="row ? 'M186 49V101' : 'M160 75H212'" stroke="#ffba77" stroke-width="1.6" stroke-dasharray="3 2"/>
              <circle :cx="186+(row ? 0 : columns[13].shift)" :cy="75+(row ? columns[13].shift : 0)" r="5.6" fill="#ff9d45" stroke="white"/>
            </g>
            <text v-else x="186" y="81" fill="white" font-size="14" text-anchor="middle">理想水体内部不传播剪切波</text>
          </g>
        </svg>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
          <button @click="seek((progress + .25) % 1)">前进四分之一周期</button>
          <button @click="reset">复位</button>
        </div>
        <figcaption>先跟着橙点看。上排左右动，下排上下动。再看整排，波都往右走。为看清振动方向，两排用相同的播放速度，位移也放大了。水面波浪和这里讲的水体内部声波是两种现象。</figcaption>
      </figure>
    </section>
    <section id="material" data-group="读检测数据">
      <h2>材料没换，软件里的速度为什么有两个？</h2>
      <Concepts :items="terms.slice(4)" />
      <p>在均匀、各个方向性质相同的普通金属中，纵波通常比横波快。给同一段金属做超声测量，软件需要知道探头用的是哪一种波。只按材料名称查一个声速，可能把距离算错。</p>
      <p class="source">原书 §11.2.1 · 书页 340 · PDF 354。材料检测为应用补充。</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>核对两个通道的到达时间</h2>
      <LessonExample label="程序题 · 同一段金属的两种波">
        <p>两个探头相隔 0.6 米，模拟材料的纵波速度为每秒 6000 米，横波速度为每秒 3000 米。两种波同时发出，均只走单程。用 Python 求各自到达需要多少微秒。1 秒等于 100 万微秒。</p>
        <template #solution>
          <p>分别用距离除以对应的速度，再把秒换成微秒。这里没有反射返回，不需要再除以二。</p>
          <pre><code>for speed in (6000, 3000):
    seconds = 0.6 / speed
    print(round(seconds * 1_000_000))</code></pre>
          <p>纵波用 100 微秒，横波用 200 微秒。给定的速度用于演示，实测以具体材料和探头为准。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
<style scoped>
svg { max-width: 465px; margin-top: .6rem; }
</style>
