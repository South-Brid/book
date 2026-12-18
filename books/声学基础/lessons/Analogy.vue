<script>
export const terms = [
  ['等效电路', '无单位', '用熟悉的电路符号，描述另一个系统里相似的变化规律。'],
  ['体积速度（体速度）', '立方米每秒（m³/s）', '每秒通过某个截面的流体体积。流动方向反过来，数值就变号。'],
  ['声阻抗', '帕秒每立方米（Pa·s/m³）', '在指定频率和截面，把声压与体积速度相比。声压相同时，阻抗的幅值越大，往复流量越小。'],
  ['声阻抗率', '帕秒每米（Pa·s/m）', '把一点的声压与该处沿指定方向的振动速度相比。与声阻抗相比，这里用的是一点的速度，没有乘上面积。'],
]
</script>

<script setup>
import { computed, ref } from 'vue'
import Concepts from './Concepts.vue'
import { usePlayback } from './usePlayback.js'
import './acoustics.css'

const { progress, playing, toggle, reset } = usePlayback(3400, true)
const part = ref(0)
const explanations = [
  ['管内空气', '电感', '瓶颈里的空气有质量，想让它突然加速或掉头都得费劲。电感也会阻碍电流突然变化。'],
  ['摩擦损耗', '电阻', '空气贴着管壁来回运动，摩擦会消耗能量。电路用电阻表示这部分损耗。'],
  ['瓶内空气', '电容', '瓶内空气被挤压时储存能量，松开时又释放。电容也能暂时把能量存起来。'],
]
const shift = computed(() => Math.sin(2 * Math.PI * progress.value))
const flow = computed(() => Math.cos(2 * Math.PI * progress.value))
const color = i => part.value === i ? 'var(--copper)' : 'var(--deep)'
function restore() {
  reset()
  part.value = 0
}
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="analogy" data-group="读懂模型图">
      <h2>瓶子里没装电线，怎么画成了电路？</h2>
      <p>吹过空瓶口，瓶子会“嗡”地响。瓶颈里那小段空气像一个轻活塞，来回挤压瓶内的空气。这种短管连着空腔的结构叫<strong>亥姆霍兹共鸣器</strong>。</p>
      <p>先想象用手推活塞。看“用多大劲推”，机械图看力，声学图看声压，电路图看电压。看“推起来动得多快”，三张图分别看活塞速度、体积速度和电流。这就是书里说的<strong>阻抗类比</strong>。</p>
      <Concepts :items="terms" />
      <p class="source">原书 §3.1–3.3 · 图 3-3-1 · 书页 79、81、84–86 · PDF 93、95、98–100</p>
      <figure class="lab analogy">
        <div class="lab-header">
          <strong>同一只共鸣器的两种画法</strong>
          <small>点选部位，对照橙色标记</small>
        </div>
        <div class="options">
          <button v-for="([name], i) in explanations" :key="name" type="button" :aria-pressed="part === i" @click="part = i">{{ name }}</button>
        </div>
        <svg viewBox="0 0 378 288" role="img" :aria-label="'上图是短管和空腔，下图是等效电路。' + explanations[part][0] + '对应' + explanations[part][1]">
          <g text-anchor="middle" fill="currentColor">
            <text x="64" y="36">声压</text>
            <text x="152" y="36">体积速度</text>
            <rect x="81" y="54" width="127" height="39" fill="#dff3f5" />
            <rect x="208" y="13" width="139" height="121" rx="25" fill="var(--pale)" />
            <rect x="208" y="13" width="139" height="121" rx="25" :fill="color(2)" :opacity=".12 + .1 * shift" />
            <path d="M81 54 H208 V34 Q208 13 232 13 H326 Q347 13 347 34 V113 Q347 134 326 134 H232 Q208 134 208 113 V93 H81"
              fill="none" stroke="var(--deep)" stroke-width="3" />
            <path d="M84 54 H203 M84 93 H203" :stroke="color(1)" stroke-width="4" stroke-dasharray="3 3" />
            <g :transform="'translate(' + (12 * shift) + ' 0)'">
              <rect x="101" y="60" width="87" height="27" rx="4" :stroke="color(0)" :fill="color(0)" fill-opacity=".15" stroke-width="1.7" />
              <path v-for="i in 7" :key="i" :d="'M' + (100 + i * 11) + ' 65 v17'" :stroke="color(0)" stroke-dasharray="2 4" stroke-width="3" />
            </g>
            <text x="277" y="68" :fill="color(2)" font-weight="700">瓶内空气</text>
            <text x="277" y="93">{{ shift > 0.05 ? '压强偏高' : shift < -0.05 ? '压强偏低' : '接近静压' }}</text>
            <text x="144" y="119" :fill="color(0)">瓶颈</text>
            <path d="M18 148 H360" stroke="var(--line)" />
            <text x="117" y="174">电流</text>
            <text x="178" y="174" :fill="color(0)">电感</text>
            <text x="264" y="174" :fill="color(1)">电阻</text>
            <text x="273" y="239" :fill="color(2)">电容</text>
            <text x="29" y="239">电压</text>
          </g>
          <g stroke="currentColor" stroke-width="2.6" fill="none">
            <path d="M68 217 V195 H146 M210 195 H241 M287 195 H318 V226 M318 242 V273 H68 V251" />
            <circle cx="68" cy="234" r="17" />
            <path d="M57 234 q5 -14 11 0 t11 0" stroke-width="2" />
            <path d="M146 195 a8 9 0 0 1 16 0 a8 9 0 0 1 16 0 a8 9 0 0 1 16 0 a8 9 0 0 1 16 0" :stroke="color(0)" stroke-width="3" />
            <rect x="241" y="187" width="46" height="16" :stroke="color(1)" stroke-width="3" />
            <path d="M300 226 H336 M300 242 H336" :stroke="color(2)" stroke-width="3" />
            <g v-for="origin in ['48 74','108 195']" :key="origin" :transform="'translate(' + origin + ') scale(' + (flow >= 0 ? 1 : -1) + ' 1)'"
              :opacity="Math.min(1, Math.abs(flow) * 3)" stroke="var(--accent)" stroke-linejoin="round">
              <path d="M-17 0 H17 M10 -6 L17 0 10 6" stroke-width="7" stroke="white" />
              <path d="M-17 0 H17 M10 -6 L17 0 10 6" />
            </g>
          </g>
        </svg>
        <div class="controls">
          <button type="button" class="primary" @click="toggle">{{ playing ? '暂停' : '播放' }}</button>
          <button type="button" @click="restore">复位</button>
          <span>{{ Math.abs(flow) < .04 ? '换向' : flow > 0 ? '空气向瓶内流动' : '空气向瓶外流动' }}</span>
        </div>
        <p><strong>{{ explanations[part][0] }}对应{{ explanations[part][1] }}。</strong>{{ explanations[part][2] }}</p>
        <figcaption>上图箭头表示管口气流方向，下图箭头表示类比电流方向。两者同时换向。这个简化模型适用于瓶颈和空腔尺寸远小于波长的情况。</figcaption>
      </figure>
      <p class="source">原书 §3.4 · 表 3-4-1、图 3-4-6 · 书页 87、91–92 · PDF 101、105–106</p>
    </section>
    <section id="programming" data-group="软件应用">
      <h2>接口里的“阻抗”要显示什么单位？</h2>
      <p>调试换能器软件时，先问同事看的是电端还是声端。电阻抗用欧姆。声端还要问清楚比较的是体积速度还是某一点的振动速度，单位会跟着变。</p>
      <LessonExample label="程序题 · 给阻抗字段配单位">
        <p>演示接口约定 electric 代表电阻抗，acoustic 代表本课的声阻抗。用 Python 依次显示这两项的单位。遇到未定义的字段 other 时，提示“待核对”。</p>
        <template #solution>
          <p>用接口约定查表，避免给不认识的字段套上欧姆。</p>
          <pre><code>units = {"electric": "Ω", "acoustic": "Pa·s/m³"}
for kind in ["electric", "acoustic", "other"]:
    print(kind, units.get(kind, "待核对"))</code></pre>
          <p>显示顺序为 Ω、Pa·s/m³、待核对。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.analogy svg { max-width: 500px; font-size: 15px; margin-top: 1rem; }
.analogy p strong { color: var(--copper); }
</style>
