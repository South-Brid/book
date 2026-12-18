<script>
export const terms = [
  ['表面声道', '所处深度用米（m）', '靠近海面的水层，部分声线向上弯回，经海面反射后继续在这一层传播。'],
  ['深海声道', '所处深度用米（m）', '一些声线能在深水里上下折返、沿水平方向传得很远的区域。'],
  ['声道轴', '深度用米（m）', '深海声道里声速最低的那一层。上、下两侧的声速都比它高。'],
  ['多途传播', '路径条数用条', '同一个声音沿不同路线到达接收点。浅海里，海面和海底反射都可能带来额外路线。'],
  ['多途时延差', '毫秒（ms）', '同一信号沿两条路线到达的时间差。比较最早与最晚的到达，就能看出这组到达在时间上摊得多宽。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from '../../声学基础/lessons/Concepts.vue'
import { usePlayback } from '../../声学基础/lessons/usePlayback.js'
import '../../声学基础/lessons/acoustics.css'

const { progress, playing, toggle, reset, seek } = usePlayback(5600)
const scene = ref(1)
const labels = ['表面声道', '深海声道', '均匀浅海']
const captions = [
  '看金线顶端的尖角，声音在海面反射。下方的弯是折射，声线又转向海面。',
  '沿金线看，上下两处转弯都很圆滑。这条声线穿过声道轴，途中没有碰到海面或海底。',
  '金线直达，白色虚线经海底反射，青线先碰海面再碰海底。同一个声音分三次到达。',
]
function choose(i) {
  scene.value = i
  reset()
}

// Curved paths are schematic. The shallow paths obey equal incidence
// and reflection angles, with travel time proportional to path length.
function trace(points, color, name) {
  let length = 0
  const path = points.map(([x, y], i) => {
    if (i) length += Math.hypot(x - points[i - 1][0], y - points[i - 1][1])
    return { x, y, length }
  })
  return { name, color, path, length, points: points.map(p => p.join(',')).join(' ') }
}
const gold = '#ffd184'
const scenes = [
  [trace(Array.from({ length: 241 }, (_, i) => {
    const fraction = ((i + 20) % 80) / 40 - 1
    return [35 + 320 * i / 240, 40 + 44 * (1 - fraction ** 2)]
  }), gold, '近海面折返')],
  [trace(Array.from({ length: 241 }, (_, i) =>
    [35 + 320 * i / 240, 120 - 49 * Math.sin(Math.PI * i / 60)]), gold, '轴线两侧折返')],
  [
    trace([[35, 102], [355, 102]], gold, '直达'),
    trace([[35, 102], [195, 200], [355, 102]], '#ffffff', '海底反射'),
    trace([[35, 102], [97, 40], [257, 200], [355, 102]], '#65f1ec', '两次反射'),
  ],
]
const routes = computed(() => scenes[scene.value])
const fronts = computed(() => {
  const traveled = progress.value * routes.value.at(-1).length
  return routes.value.map(({ path, length, name, color }) => {
    if (traveled >= length) return { ...path.at(-1), name, color, arrived: true }
    const i = Math.max(1, path.findIndex(p => p.length >= traveled))
    const a = path[i - 1], b = path[i]
    const f = (traveled - a.length) / (b.length - a.length)
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, name, color, arrived: false }
  })
})
const endpoint = computed(() => routes.value[0].path[0].y)
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="channel" data-group="不同海况下的传播">
      <h2>声音能在水里转弯，也能碰到边界再回来</h2>
      <p>同事说“声道”，指的是能把一部分声音留在某个深度范围里、让它沿水平方向传播的水层。这里的“道”和音频文件里的左右声道含义不同。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §4.2、§4.3、§4.5 · 书页 121–122、138–140、153 · PDF 134–135、151–153、166</p>
    </section>
    <section id="comparison" data-group="不同海况下的传播">
      <h2>看转弯的地方，有没有碰到边界</h2>
      <figure class="lab">
        <div class="options">
          <button v-for="(name, i) in labels" :key="name" :aria-pressed="scene === i" @click="choose(i)">{{ name }}</button>
        </div>
        <svg viewBox="0 0 390 242" role="img" :aria-label="labels[scene] + '。' + captions[scene]">
          <defs>
            <linearGradient id="channel-water" x2="0" y2="1">
              <stop stop-color="#187c89" /><stop offset="1" stop-color="#082f4a" />
            </linearGradient>
          </defs>
          <rect y="40" width="390" height="160" fill="url(#channel-water)" />
          <path d="M0 40 H390" stroke="#82ccd3" stroke-width="4" />
          <path d="M0 200 H390 V232 Q390 242 380 242 H10 Q0 242 0 232Z" fill="#ebd4b1" />
          <path d="M0 200 H390" stroke="#c68d58" stroke-width="3" />
          <g fill="currentColor" font-size="15" text-anchor="middle">
            <text x="36" y="24">海面</text>
            <text x="195" y="227">海底</text>
            <text x="380" y="24" text-anchor="end">路径示意 · 未按实际比例</text>
            <g v-if="scene === 1">
              <rect y="106" width="390" height="28" fill="white" opacity=".12" />
              <path d="M0 120 H390" stroke="white" stroke-dasharray="4 4" opacity=".8" />
              <text x="195" y="191" fill="white">虚线 · 声速最低的声道轴</text>
            </g>
            <g v-if="scene === 0">
              <rect y="40" width="390" height="64" fill="#dafdf9" opacity=".12" />
              <text x="195" y="153" fill="white">部分声音在表层来回折返</text>
            </g>
            <g v-for="r in routes" :key="r.name">
              <polyline :points="r.points" :stroke="r.color" stroke-width="2.6" stroke-linejoin="round" fill="none"
                :stroke-dasharray="r.name === '海底反射' ? '5 5' : null" />
            </g>
            <g v-for="x in [35,355]" :key="x">
              <circle :cx="x" :cy="endpoint" r="9" fill="#08384b" stroke="white" stroke-width="2" />
              <text :x="x" :y="endpoint + (scene === 0 ? 39 : 60)" fill="white">{{ x === 35 ? '声源' : '接收点' }}</text>
            </g>
            <g v-for="p in fronts" :key="p.name">
              <circle :cx="p.x" :cy="p.y" r="12" :fill="p.color" opacity=".24" />
              <circle :cx="p.x" :cy="p.y" r="5.5" :fill="p.color" stroke="#103954" stroke-width="1.5" />
            </g>
          </g>
        </svg>
        <div class="metrics" v-if="scene === 2">
          <div v-for="p in fronts" :key="p.name">
            <small>{{ p.name }}</small><b>{{ p.arrived ? '已到达' : progress ? '传播中' : '待发出' }}</b>
          </div>
        </div>
        <div class="controls">
          <button class="primary" @click="toggle">{{ playing ? '暂停' : progress === 1 ? '重播' : '播放' }}</button>
          <button @click="reset">回到起点</button>
          <label class="slider">进度<input type="range" min="0" max="1" step=".01" :value="progress" @input="seek($event.target.value)" /></label>
        </div>
        <figcaption>{{ captions[scene] }}</figcaption>
      </figure>
      <p><strong>折射</strong>让声线在水里逐渐转弯，<strong>反射</strong>发生在界面上。深海声道中，合适角度的声线可以少碰边界，减少反射带来的损失。声音一路上仍会被吸收。</p>
      <p>在这里区分深海和浅海，要看海底对声传播的影响有多大。浅海里，水听器常常能收到几条路线传来的同一声响。间隔够大时，记录上就能分开看见它们。</p>
      <p class="source">原书图 4-7、4-18 及 §4.5、§4.6 · 书页 121、139、153、158 · PDF 134、152、166、171</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>在回放界面标出多途时延差</h2>
      <LessonExample label="程序题 · 同一声响拖了多长时间">
        <p>一次水下通信测试中，同一脉冲经三条路线到达，记录的到达时刻分别为 88、101、94 毫秒。输入未排序。用 Python 计算最早和最晚到达相差多少毫秒。</p>
        <p class="source">自编应用 · 原书 §4.5 · 书页 153 · PDF 166</p>
        <template #solution>
          <p>取最大时刻和最小时刻相减，避免把文件中的最后一条当成最晚到达。</p>
          <pre><code>ms = [88, 101, 94]
print(max(ms) - min(ms))</code></pre>
          <p>这三次到达相差最多 13 毫秒。界面用同一个发射编号把三条记录关联起来。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
svg { max-width: 528px; margin-top: 10px; }
</style>
