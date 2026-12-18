<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ interactive: Boolean })
const stops = ['0', '\\frac{\\pi}{2}', '\\pi', '\\frac{3\\pi}{2}', '2\\pi']
const points = [
  '0,0', '\\left(\\frac\\pi2-1\\right)a,a', '\\pi a,2a',
  '\\left(\\frac{3\\pi}2+1\\right)a,a', '2\\pi a,0',
]

// 横纵坐标等比例。圆向右滚过 t 弧度时，圆心前进 at，轮缘点相对圆心顺时针转过 t。
const radius = 42
const x = u => 54 + radius * u
const y = v => 129 - radius * v
const turn = ref(props.interactive ? 12 : 8)
const t = computed(() => turn.value * Math.PI / 24)
const cx = computed(() => x(t.value))
const position = angle => ({ u: angle - Math.sin(angle), v: 1 - Math.cos(angle) })
const mark = computed(() => position(t.value))
const arch = Array.from({ length: 193 }, (_, i) => {
  const { u, v } = position(i * Math.PI / 96)
  return x(u).toFixed(2) + ',' + y(v).toFixed(2)
})
const traced = computed(() => arch.slice(0, 4 * turn.value + 1).join(' '))
const arc = computed(() => {
  const dx = -15 * Math.sin(t.value)
  const dy = 15 * (Math.cos(t.value) - 1)
  return 'M' + cx.value + ' 102a15 15 0 ' + (turn.value > 24 ? 1 : 0) + ' 1 ' + dx + ' ' + dy
})

function gcd(a, b) {
  return b ? gcd(b, a % b) : a
}
const angleLabel = computed(() => {
  const n = turn.value
  if (n % 12 === 0) return stops[n / 12]
  const divisor = gcd(n, 24)
  return '\\frac{' + (n === divisor ? '' : n / divisor) + '\\pi}{' + 24 / divisor + '}'
})
const pointLabel = computed(() => {
  if (turn.value % 12 === 0) return 'M\\left(' + points[turn.value / 12] + '\\right)'
  const { u, v } = mark.value
  return 'M\\approx\\left(' + Number(u.toFixed(4)) + 'a,\\,' + Number(v.toFixed(4)) + 'a\\right)'
})
</script>

<template>
  <figure class="rolling-cycloid">
    <strong>{{ interactive ? '回看图 2-4 · 滚圆怎样画出摆线' : '图 2-4 · 摆线' }}</strong>
    <svg viewBox="0 0 372 161" role="img"
      aria-label="半径为 a 的圆沿横轴向右滚动。圆周上的点 M 从原点出发，半周后到达最高点，滚完一周时回到横轴。">
      <path :d="'M54 45H' + x(Math.PI) + 'V129'" stroke="var(--axis)" stroke-dasharray="4 4" fill="none" />
      <path d="M11 129H354m-7-4 7 4-7 4 M54 137V12m-4 7 4-7 4 7"
        stroke="var(--axis)" stroke-width="1.5" fill="none" />
      <circle :cx="cx" cy="87" :r="radius" fill="#ecf9f7" fill-opacity=".55" stroke="#08776d" stroke-width="2" />
      <path :d="'M' + cx + ' 87V129'" stroke="#08776d" stroke-dasharray="4 3" fill="none" />
      <polyline :points="arch.join(' ')" fill="none" :stroke="interactive ? '#9aaae6' : 'var(--accent)'"
        :stroke-dasharray="interactive ? '5 4' : null" :stroke-width="interactive ? 2 : 3" />
      <polyline v-if="interactive" :points="traced" fill="none" stroke="var(--accent)" stroke-width="3" />
      <circle v-for="i in [0, 1, 2]" :key="i" :cx="x(i * Math.PI)" :cy="i === 1 ? 45 : 129"
        r="3.8" fill="var(--accent)" stroke="white" stroke-width="1" />
      <line :x1="cx" y1="87" :x2="x(mark.u)" :y2="y(mark.v)" stroke="#b4430f" stroke-width="2" />
      <circle :cx="cx" cy="87" r="3" fill="#08776d" />
      <circle v-if="turn === 48" :cx="cx" cy="87" r="15" fill="none" stroke="#b4430f" />
      <path v-else-if="turn" :d="arc" fill="none" stroke="#b4430f" stroke-width="1.4" />
      <circle :cx="x(mark.u)" :cy="y(mark.v)" r="5" fill="#b4430f" stroke="white" stroke-width="1.6" />
      <g fill="var(--ink)" text-anchor="middle" font-family="var(--latin)" font-style="italic" font-size="18">
        <text x="363" y="134">x</text><text x="41" y="18">y</text>
        <text x="44" y="150">O</text><text x="36" y="51">2a</text>
        <text :x="x(Math.PI)" y="150">πa</text><text :x="x(2 * Math.PI)" y="150">2πa</text>
        <template v-if="!interactive">
          <text x="75" y="88">a</text><text x="84" y="117">t</text>
        </template>
        <text :x="x(mark.u) - 19 * Math.cos(t / 2)" :y="y(mark.v) - 7 - 9 * Math.sin(t / 2)"
          fill="#a13a0a" font-weight="bold">M</text>
      </g>
    </svg>
    <template v-if="interactive">
      <input v-model.number="turn" type="range" min="0" max="48" step="1" aria-label="滚圆的顺时针转角"
        :aria-valuetext="turn * 7.5 + ' 度'" />
      <div class="stops" role="group" aria-label="选择转角">
        <button v-for="(label, i) in stops" :key="label" type="button"
          :aria-pressed="turn === 12 * i" @click="turn = 12 * i">
          <MathFormula :tex="label" />
        </button>
      </div>
      <div class="readout" aria-live="polite" aria-atomic="true">
        <MathFormula :tex="'t=' + angleLabel" />
        <MathFormula :tex="pointLabel" />
      </div>
    </template>
    <figcaption v-if="interactive">
      向右拖动滑块，蓝色实线描出橙点 <MathFormula tex="M" /> 走过的轨迹。
      圆滚过半周时，点在圆的最上方。再滚半周，点重新接触横轴，走完一拱。
    </figcaption>
    <figcaption v-else>
      半径为 <MathFormula tex="a" /> 的圆沿横轴向右无滑动地滚动。
      从原点 <MathFormula tex="O" /> 出发，圆周上的点 <MathFormula tex="M" /> 描出蓝色摆线。
      <MathFormula tex="t" /> 是圆顺时针转过的角，虚线标出拱顶的横、纵坐标。
    </figcaption>
  </figure>
</template>

<style scoped>
.rolling-cycloid { max-width: 452px; margin: 1.2em auto; padding: 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); font-size: 14px; }
svg { display: block; width: 100%; margin: 4px auto; }
text { paint-order: stroke; stroke: white; stroke-width: 3px; stroke-linejoin: round; }
input { display: block; width: 100%; height: 30px; margin: 0 auto 6px; accent-color: var(--accent); cursor: pointer; }
.stops, .readout { display: flex; gap: 4px; }
button { flex: 1; min-height: 42px; padding: 3px 1px; color: var(--ink); background: var(--panel); border: 1px solid transparent; border-radius: 7px; cursor: pointer; font: inherit; }
button:hover { border-color: var(--accent); }
button[aria-pressed="true"] { color: white; background: var(--accent); }
.readout { justify-content: space-evenly; align-items: center; gap: 6px 12px; flex-wrap: wrap; margin: 10px 0; padding: 8px; background: var(--tint); border-radius: 8px; font-size: 16px; }
figcaption { color: var(--muted); line-height: 1.65; margin-top: 8px; }
@media (max-width: 420px) {
  .rolling-cycloid { padding: 8px; }
  .readout { flex-direction: column; }
}
</style>
