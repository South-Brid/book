<script setup>
import { computed, ref } from 'vue'

defineProps({ approximation: Boolean })

const dx = ref(0.5)
const x = computed(() => 1 + dx.value)
const dy = computed(() => 2 * dx.value)
const error = computed(() => dx.value ** 2)
const deltaY = computed(() => dy.value + error.value)
const number = v => String(Number(v.toFixed(4)))

// 坐标轴等比例。左右两把标尺分别对齐抛物线和切线上的动点。
const X = v => 82 + 110 * v
const Y = v => 280 - 110 * v
const marker = computed(() => X(x.value))
const curveY = computed(() => Y(x.value ** 2))
const tangentY = computed(() => Y(1 + dy.value))
const middle = (a, b) => (a + b) / 2 / 308 * 100 + '%'
</script>

<template>
  <figure class="differential-tangent" :class="{ approximation }">
    <strong>补充图解 · {{ approximation ? '用切线高度估计函数值' : '曲线与切线各变化了多少' }}</strong>
    <div class="legend">
      <span class="curve">曲线 <MathFormula tex="y=x^2" /></span>
      <span class="tangent">切线 <MathFormula tex="y=2x-1" /></span>
    </div>
    <div class="plot">
      <svg viewBox="0 0 362 308" role="img"
        :aria-label="'抛物线与直线在点 P（1，1）相切。横坐标为' + number(x) + '时，曲线高度为' + number(x*x) + '，切线高度为' + number(1+dy)">
        <g fill="none" stroke-width="1.5">
          <path d="M75 280H286m-6-4 6 4-6 4 M82 287V9m-4 6 4-6 4 6" stroke="var(--axis)" />
          <path d="M78 60h8 M78 170h8 M192 276v8" stroke="var(--axis)" />
          <path d="M46 170H316 M192 170V280" stroke="var(--axis)" stroke-dasharray="5 5" />
          <path :d="'M' + marker + ' 280V' + Math.min(curveY, Y(1))" stroke="var(--step)" stroke-dasharray="4 4" />
          <path :d="'M46 ' + curveY + 'H' + marker" stroke="var(--accent)" stroke-dasharray="4 4" />
          <path :d="'M' + marker + ' ' + tangentY + 'H316'" stroke="var(--orange)" stroke-dasharray="4 4" />
          <path v-if="approximation" d="M46 280H75" stroke="var(--axis)" stroke-dasharray="4 4" />
          <path :d="'M46 ' + (approximation ? Y(0) : Y(1)) + 'V' + curveY + 'm-5 0h10'"
            stroke="var(--accent)" stroke-width="3" />
          <path :d="'M316 170V' + tangentY + 'm-5 0h10'" stroke="var(--orange)" stroke-width="3" />
          <path :d="'M41 ' + (approximation ? Y(0) : Y(1)) + 'h10 M311 170h10'" stroke="var(--axis)" stroke-width="2" />
        </g>
        <g fill="var(--ink)" text-anchor="middle" font-size="17">
          <text x="296" y="285" font-style="italic">x</text><text x="96" y="19" font-style="italic">y</text>
          <text x="72" y="300">0</text><text x="192" y="300">1</text>
          <text x="68" y="176">1</text><text x="68" y="66">2</text>
        </g>
        <path :d="'M82 280Q' + X(1.55 / 2) + ' 280 ' + X(1.55) + ' ' + Y(1.55 ** 2)"
          fill="none" stroke="var(--accent)" stroke-width="3" />
        <line :x1="X(0.5)" :y1="Y(0)" :x2="X(1.7)" :y2="Y(2.4)" stroke="var(--orange)" stroke-width="2.5" />
        <line :x1="X(1)" :x2="marker" :y1="Y(1)" :y2="Y(1)" stroke="var(--step)" stroke-width="4" />
        <line :x1="marker" :x2="marker" :y1="curveY" :y2="tangentY" stroke="var(--ink)" stroke-width="2" />
        <g v-if="approximation" fill="var(--orange)">
          <path d="M159 280A22 22 0 0 0 146.84 260.32" fill="none" stroke="var(--orange)" stroke-width="1.5" />
          <text x="166" y="264" font-size="18" font-style="italic" text-anchor="middle">θ</text>
        </g>
        <g stroke="white" stroke-width="1.5">
          <circle :cx="marker" :cy="curveY" r="5" fill="var(--accent)" />
          <circle :cx="marker" :cy="tangentY" r="4" fill="var(--orange)" />
          <circle :cx="X(1)" :cy="Y(1)" r="5" fill="var(--ink)" />
        </g>
        <text :x="dx >= 0 ? 170 : 205" :y="dx >= 0 ? 158 : 191" fill="var(--ink)" font-size="18" font-style="italic">P</text>
      </svg>
      <MathFormula class="measure curve" :style="{ top: middle(approximation ? Y(0) : Y(1), curveY) }"
        :tex="approximation ? 'f(x)' : '\\Delta y'" />
      <MathFormula class="measure tangent" :style="{ top: middle(Y(1), tangentY) }" :tex="approximation ? 'h' : 'dy'" />
    </div>
    <label>
      <span><MathFormula :tex="'\\Delta x=' + number(dx)" /></span>
      <input v-model.number="dx" type="range" min="-0.5" max="0.5" step="0.05"
        aria-label="横向增量" :aria-valuetext="number(dx)" />
      <MathFormula :tex="'x=' + number(x)" />
    </label>
    <div class="readout" aria-live="polite" aria-atomic="true">
      <template v-if="approximation">
        <div class="tangent"><MathFormula :tex="'h=(x-x_0)f^{\\prime}(x_0)=' + number(dy)" /></div>
        <div class="tangent">估计值 <MathFormula :tex="'f(x_0)+h=' + number(1+dy)" /></div>
        <div class="curve">实际值 <MathFormula :tex="'f(x)=' + number(x*x)" /></div>
      </template>
      <template v-else>
        <div class="curve"><MathFormula :tex="'\\Delta y=2\\Delta x+(\\Delta x)^2=' + number(deltaY)" /></div>
        <div class="tangent"><MathFormula :tex="'dy=2\\Delta x=' + number(dy)" /></div>
      </template>
      <div>误差 <MathFormula :tex="'\\Delta y-dy=(\\Delta x)^2=' + number(error)" /></div>
    </div>
    <figcaption>
      切点是 <MathFormula tex="P(1,1)" />。拖动滑块，绿色水平线段表示横向移动的距离，向左时 <MathFormula tex="\Delta x<0" />。
      <template v-if="approximation">
        橙色弧线标出切线与横轴正方向的夹角 <MathFormula tex="\theta" />。左侧蓝线量出曲线的高度。右侧橙线表示从 <MathFormula tex="f(x_0)=1" /> 起算的有向增量 <MathFormula tex="h" />，把它加到起始高度上就得到切线高度。
      </template>
      <template v-else>
        从切点的水平虚线起算，左侧蓝线量出曲线的增量，右侧橙线量出切线的增量。向上为正，向下为负。
      </template>
      让动点靠近切点，观察两条线的高度差。横向距离减半时，这里的误差缩小到原来的 <MathFormula tex="\frac14" />。
    </figcaption>
  </figure>
</template>

<style scoped>
figure.differential-tangent { --orange: #aa410f; --step: #087268; width: min(100%, 428px); padding: 14px; margin: 1.2em auto; background: var(--surface); border-radius: 12px; }
strong { display: block; font-size: 15px; text-align: center; }
.legend, label { display: flex; align-items: center; gap: 6px 14px; }
.legend { justify-content: center; flex-wrap: wrap; margin-top: 6px; font-size: 15px; }
.curve { color: var(--accent); }
.tangent { color: var(--orange); }
.plot { position: relative; max-width: 362px; margin: 4px auto; }
svg { display: block; width: 100%; }
svg text { paint-order: stroke; stroke: white; stroke-width: 3px; }
.measure { position: absolute; transform: translate(-50%, -50%); font-size: 16px; }
.measure.curve { left: 5.8%; }
.measure.tangent { left: 94.2%; }
label { color: var(--step); gap: 6px; }
label > span:first-child { min-width: 6em; }
label > span:last-child { min-width: 4em; text-align: right; }
input { flex: 1; min-width: 0; height: 36px; margin: 0; accent-color: var(--step); cursor: pointer; }
.readout { padding: 8px 4px; margin: 6px 0 10px; text-align: center; background: var(--tint); border-radius: 8px; }
figcaption { font-size: 14px; line-height: 1.7; color: var(--muted); }
@media (max-width: 420px) {
  figure.differential-tangent { padding: 10px; }
  .legend, .readout, .measure, label { font-size: 14px; }
  label { display: grid; grid-template-columns: 1fr 1fr; row-gap: 0; }
  input { grid-area: 2 / 1 / 3 / 3; width: 100%; }
}
</style>
