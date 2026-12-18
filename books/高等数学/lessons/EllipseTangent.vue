<script setup>
import { ref } from 'vue'

const branches = [
  { name: '上支', point: 'P', sign: 1, coords: 'P\\left(2\\sqrt2,\\frac{3\\sqrt2}2\\right)', slope: 'k=-\\frac34', line: 'y=-\\frac34x+3\\sqrt2' },
  { name: '下支', point: 'Q', sign: -1, coords: 'Q\\left(2\\sqrt2,-\\frac{3\\sqrt2}2\\right)', slope: 'k=\\frac34', line: 'y=\\frac34x-3\\sqrt2' },
]
const active = ref(branches[0])

// 两轴同一比例，图中直线的升降幅度与斜率一致。
const scale = 27
const x = value => 156 + scale * value
const y = value => 144 - scale * value
const pointX = x(2 * Math.SQRT2)
const pointY = sign => y(sign * 3 * Math.SQRT2 / 2)
const tangentY = value => y(active.value.sign * (3 * Math.SQRT2 - 0.75 * value))
</script>

<template>
  <figure class="ellipse-tangent">
    <div class="choose" role="group" aria-label="选择椭圆上的切点">
      <strong>补充图解 · 比较两条切线</strong>
      <div class="buttons">
        <button v-for="branch in branches" :key="branch.point" type="button"
          :aria-pressed="active.point === branch.point" @click="active = branch">
          {{ branch.name }} <MathFormula :tex="branch.point" />
        </button>
      </div>
    </div>
    <svg viewBox="0 0 318 288" role="img"
      :aria-label="'椭圆右侧的两点 P 和 Q 关于横轴对称。' + (active.sign > 0 ? '上支 P 点处的切线向右下降。' : '下支 Q 点处的切线向右上升。')">
      <path d="M15 144H296m-6-4 6 4-6 4 M156 280V8m-4 6 4-6 4 6"
        stroke="var(--axis)" stroke-width="1.4" fill="none" />
      <g fill="var(--ink)" font-size="16" text-anchor="middle">
        <text x="308" y="149" font-style="italic">x</text>
        <text x="169" y="16" font-style="italic">y</text>
        <text x="143" y="163">0</text>
        <text :x="x(-4) - 13" y="164">−4</text><text :x="x(4) + 10" y="164">4</text>
        <text x="143" :y="y(3) - 9">3</text><text x="139" :y="y(-3) + 19">−3</text>
      </g>
      <line :x1="pointX" :x2="pointX" :y1="pointY(1)" :y2="pointY(-1)"
        stroke="var(--axis)" stroke-width="1.6" stroke-dasharray="5 4" />
      <ellipse :cx="x(0)" :cy="y(0)" :rx="4 * scale" :ry="3 * scale"
        fill="none" stroke="var(--accent)" stroke-width="2.6" />
      <line :x1="x(-0.5)" :y1="tangentY(-0.5)" :x2="x(5)" :y2="tangentY(5)"
        stroke="var(--tangent)" stroke-width="2.6" stroke-linecap="round" />
      <g v-for="branch in branches" :key="branch.point"
        :fill="active.point === branch.point ? 'var(--tangent)' : 'var(--accent)'">
        <circle :cx="pointX" :cy="pointY(branch.sign)" r="5" stroke="white" stroke-width="1.5" />
        <text :x="pointX + 12" :y="pointY(branch.sign) + 6 - 16 * branch.sign"
          font-style="italic" font-size="18">{{ branch.point }}</text>
      </g>
    </svg>
    <div class="readout" aria-live="polite" aria-atomic="true">
      <div><MathFormula :tex="active.coords" /><MathFormula :tex="active.slope" /></div>
      <div>切线 <MathFormula :tex="active.line" /></div>
    </div>
    <figcaption>
      沿灰色虚线看，横坐标 <MathFormula tex="x=2\sqrt2" /> 对应椭圆上的两个点。
      原题取上支的 <MathFormula tex="P" />，橙色切线向右下降。切换到下支的 <MathFormula tex="Q" />，切线向右上升。两点关于横轴对称，切线斜率互为相反数。
    </figcaption>
  </figure>
</template>

<style scoped>
.ellipse-tangent { --tangent: #b4430f; max-width: 416px; margin: 1.2em auto; padding: 14px; font-size: 14px; }
.choose, .readout div { display: flex; align-items: center; flex-wrap: wrap; }
.choose { justify-content: space-between; gap: 8px; }
.buttons { display: flex; gap: 4px; }
button { min-height: 36px; padding: 4px 10px; color: var(--ink); background: var(--panel); border: 1px solid transparent; border-radius: 7px; cursor: pointer; font: inherit; }
button:hover { border-color: var(--accent); }
button[aria-pressed="true"] { color: white; background: var(--accent); }
svg { display: block; width: 100%; max-width: 318px; margin: 6px auto; }
.readout { padding: 8px; background: var(--tint); border-radius: 8px; font-size: 16px; }
.readout div { justify-content: center; gap: 6px 14px; }
.readout div + div { margin-top: 6px; }
figcaption { margin-top: 10px; color: var(--muted); line-height: 1.65; }
@media (max-width: 420px) {
  .ellipse-tangent { padding: 9px; }
  .choose { justify-content: center; }
}
</style>
