<script setup>
import { computed, ref } from 'vue'

const start = ref(0)
const order = ref(1)
const labels = ['原式', '一阶', '二阶', '三阶', '四阶']
const waves = ['\\sin x', '\\cos x', '-\\sin x', '-\\cos x']
const ticks = ['0', '\\frac{\\pi}{2}', '\\pi', '\\frac{3\\pi}{2}', '2\\pi']
const current = computed(() => (start.value + order.value) % 4)
const result = computed(() => order.value === 0
  ? 'f(x)=' + waves[start.value]
  : 'f^{(' + order.value + ')}(x)=' + waves[current.value])

// 横坐标每格为四分之一周期，四条曲线共用坐标与采样点。
const x = i => 36 + 74 * i
const y = (i, shift) => 92 - 62 * Math.sin((i + shift) * Math.PI / 2)
const curves = waves.map((_, shift) => Array.from({ length: 161 }, (_, j) => {
  const i = j / 40
  return x(i).toFixed(2) + ',' + y(i, shift).toFixed(2)
}).join(' '))
</script>

<template>
  <figure class="cycle">
    <div class="choose" role="group" aria-label="选择原函数">
      <strong>补充图解 · 求导的四步循环</strong>
      <div class="buttons">
        <button v-for="(name, i) in ['正弦', '余弦']" :key="name" type="button"
          :aria-pressed="start === i" @click="start = i">{{ name }}</button>
      </div>
    </div>
    <div class="buttons orders" role="group" aria-label="选择求导阶数">
      <button v-for="(label, i) in labels" :key="label" type="button"
        :aria-pressed="order === i" @click="order = i">{{ label }}</button>
    </div>
    <div class="legend" aria-live="polite">
      <span v-if="order"><MathFormula :tex="'f(x)=' + waves[start]" /></span>
      <span><MathFormula :tex="result" /></span>
    </div>
    <div class="plot">
      <svg viewBox="0 0 368 174" role="img"
        :aria-label="(start ? '余弦' : '正弦') + '函数及所选曲线，' + labels[order] + '为' + ['正弦', '余弦', '负正弦', '负余弦'][current]">
        <g stroke="var(--grid)" fill="none">
          <path d="M36 30H332 M36 154H332" />
          <path v-for="i in 4" :key="i" :d="'M' + x(i) + ' 21V164'" />
        </g>
        <path d="M36 165V12m-4 6 4-6 4 6 M29 92H349m-6-4 6 4-6 4"
          stroke="var(--axis)" stroke-width="1.4" fill="none" />
        <g fill="var(--ink)" font-size="16" text-anchor="end">
          <text x="24" y="35">1</text><text x="24" y="159">−1</text>
          <text x="25" y="100">0</text>
          <text x="25" y="15" font-style="italic">y</text>
          <text x="364" y="98" font-style="italic">x</text>
        </g>
        <polyline :points="curves[start]" fill="none" stroke="#737a8c"
          stroke-width="2.4" stroke-dasharray="6 5" />
        <polyline :points="curves[current]" fill="none" stroke="var(--accent)" stroke-width="3" />
        <circle v-for="(_, i) in ticks" :key="i" :cx="x(i)" :cy="y(i, current)" r="4.5"
          fill="var(--accent)" stroke="white" stroke-width="1.5" />
      </svg>
      <div class="ticks" aria-hidden="true">
        <MathFormula v-for="(tick, i) in ticks" :key="tick" :tex="tick" :style="{ left: x(i) / 368 * 100 + '%' }" />
      </div>
    </div>
    <figcaption>灰色虚线是原函数，蓝线表示当前选择。逐阶切换，观察纵轴上的蓝点和波峰的位置。每求导一次，波形向左平移 <MathFormula tex="\frac{\pi}{2}" />，到四阶时两条曲线重合。</figcaption>
  </figure>
</template>

<style scoped>
.cycle { max-width: 448px; margin: 1.2em auto; padding: 14px; font-size: 14px; }
.choose, .legend { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.choose { justify-content: space-between; }
.buttons { display: flex; gap: 4px; }
.orders { margin-top: 10px; }
button { flex: 1; padding: 4px 10px; min-height: 36px; font: inherit; cursor: pointer; color: var(--ink); background: var(--panel); border: 1px solid transparent; border-radius: 7px; }
button:hover { border-color: var(--accent); }
button[aria-pressed="true"] { color: white; background: var(--accent); }
.legend { justify-content: space-evenly; min-height: 36px; margin-top: 6px; font-size: 16px; }
.legend > span { display: inline-flex; align-items: center; gap: 6px; }
.legend > span::before { content: ''; width: 20px; border-top: 2px dashed #737a8c; }
.legend > span:last-child::before { border-top: 3px solid var(--accent); }
svg { display: block; width: 100%; }
.ticks { position: relative; height: 36px; font-size: 15px; }
.ticks > span { position: absolute; transform: translateX(-50%); }
figcaption { color: var(--muted); line-height: 1.65; margin-top: 8px; }
@media (max-width: 420px) {
  .cycle { padding: 9px; }
  .orders button { padding-inline: 2px; }
  .legend { font-size: 14px; }
}
</style>
