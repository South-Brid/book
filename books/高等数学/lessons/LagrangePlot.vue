<script setup>
import { computed, ref } from 'vue'

const two = ref(false)
const subtract = ref(false)

// 在 [1,5] 上取正弦的半个周期或一个周期。余弦为零的点给出全部平行切线。
const period = computed(() => two.value ? 4 : 8)
const slope = computed(() => subtract.value ? 0 : 0.5)
const ticks = computed(() => subtract.value ? [-2, -1, 1, 2] : [1, 2, 3, 4])
const height = x => slope.value * (x + 1) + 2 * Math.sin(2 * Math.PI * (x - 1) / period.value)
const X = x => 28 + 52 * x
const Y = y => (subtract.value ? 145 : 262) - 52 * y
const curve = computed(() => Array.from({ length: 161 }, (_, i) => {
  const x = 1 + i / 40
  return (i ? 'L' : 'M') + X(x) + ' ' + Y(height(x))
}).join(' '))

const contacts = computed(() => (two.value ? [2, 4] : [3]).map((x, i) => {
  const y = height(x)
  const span = two.value ? 0.8 : 1.15
  const rise = span * slope.value
  return {
    x, y, label: two.value ? ['ξ₁=2', 'ξ₂=4'][i] : 'ξ=3',
    line: 'M' + X(x - span) + ' ' + Y(y - rise) + 'L' + X(x + span) + ' ' + Y(y + rise),
  }
}))
const expression = computed(() => (subtract.value ? '\\varphi(x)=' : 'f(x)=\\ell(x)+')
  + '2\\sin\\frac{\\pi(x-1)}{' + period.value / 2 + '}')
const rates = computed(() => contacts.value.map(({ x }) =>
  (subtract.value ? '\\varphi' : 'f') + "'(" + x + ')').join('=') + (subtract.value ? '=0' : '=\\frac12'))
</script>

<template>
  <figure class="lagrange-plot">
    <strong>补充图解 · 找到与弦平行的切线</strong>
    <div role="group" aria-label="选择曲线">
      <button type="button" :aria-pressed="!two" @click="two = false">一个切点</button>
      <button type="button" :aria-pressed="two" @click="two = true">两个切点</button>
    </div>
    <div role="group" aria-label="选择观察方式">
      <button type="button" :aria-pressed="!subtract" @click="subtract = false">原函数</button>
      <button type="button" :aria-pressed="subtract" @click="subtract = true">减去弦的高度</button>
    </div>
    <MathFormula display :tex="expression" />
    <div class="legend">
      <span class="curve">曲线</span>
      <span class="chord">{{ subtract ? '两端连线' : '弦' }}</span>
      <span class="tangent">{{ subtract ? '水平切线' : '切线' }}</span>
    </div>
    <svg viewBox="0 0 352 294" role="img"
      :aria-label="(subtract ? '辅助函数两端高度都为零，在' : '从点（1，1）到点（5，3）作弦，在')
        + '横坐标为' + (two ? '2 和 4' : '3') + (subtract ? '处有水平切线。' : '处有平行于弦的切线。')">
      <g stroke="var(--axis)" fill="none" stroke-width="1.4">
        <path :d="'M21 ' + Y(0) + 'H332l-6-4m6 4-6 4 M28 ' + (subtract ? 273 : 269) + 'V10l-4 6m4-6 4 6'" />
        <path v-for="tick in ticks" :key="tick" :d="'M24 ' + Y(tick) + 'h8'" />
        <path v-if="!subtract" d="M28 106H288V262 M28 210H80V262" stroke-dasharray="4 5" />
      </g>
      <g fill="var(--ink)" font-size="17" text-anchor="middle">
        <text x="341" :y="Y(0)+5" font-style="italic">x</text>
        <text x="42" y="18" font-style="italic">y</text>
        <text x="14" :y="Y(0)+6">0</text>
        <text v-for="tick in ticks" :key="tick" x="12" :y="Y(tick)+6">{{ tick }}</text>
        <text :x="X(1)" :y="Y(0)+22">1</text>
        <text :x="X(5) + (subtract && two ? 9 : 0)" :y="Y(0)+22">5</text>
      </g>
      <g v-if="!subtract && !two" stroke="var(--green)">
        <path d="M80 210H288V106" fill="#dcf5ed" stroke-dasharray="5 4" stroke-width="1.6" />
        <path d="M116 210A36 36 0 0 0 112.2 193.9" fill="none" stroke-width="1.5" />
        <text x="129" y="205" stroke="none" fill="var(--green)" font-size="17" font-style="italic">θ</text>
      </g>
      <line v-for="p in contacts" :key="p.x" :x1="X(p.x)" :x2="X(p.x)" :y1="Y(p.y)" :y2="Y(0)"
        stroke="var(--axis)" stroke-width="1.4" stroke-dasharray="4 5" />
      <line :x1="X(1)" :y1="Y(2*slope)" :x2="X(5)" :y2="Y(6*slope)" stroke="var(--green)" stroke-width="2.6" />
      <path :d="curve" fill="none" stroke="var(--accent)" stroke-width="3" />
      <g v-for="p in contacts" :key="p.x" fill="var(--orange)">
        <path :d="p.line" stroke="var(--orange)" stroke-width="2.8" />
        <circle :cx="X(p.x)" :cy="Y(p.y)" r="5" stroke="white" stroke-width="1.5" />
        <text :x="X(p.x)" :y="Y(0) + (p.y < 0 ? -10 : 22)" font-size="17" text-anchor="middle">{{ p.label }}</text>
      </g>
      <g v-for="x in [1, 5]" :key="x" fill="var(--ink)">
        <circle :cx="X(x)" :cy="Y(slope*(x+1))" r="5" stroke="white" stroke-width="1.5" />
        <text :x="X(x) + (x===1 ? -19 : 10)" :y="Y(slope*(x+1))-9" font-size="17" font-style="italic">{{ x === 1 ? 'A' : 'B' }}</text>
      </g>
    </svg>
    <div class="result" aria-live="polite" aria-atomic="true">
      <div v-if="subtract"><MathFormula tex="\varphi=f-\ell" />，<MathFormula tex="\varphi(1)=\varphi(5)=0" /></div>
      <div v-else>弦所在的直线 <MathFormula tex="\ell(x)=\frac{x+1}{2}" /></div>
      <div class="tangent">切线斜率 <MathFormula :tex="rates" /></div>
    </div>
    <figcaption v-if="!subtract">
      从 <MathFormula tex="A(1,1)" /> 到 <MathFormula tex="B(5,3)" />，横向走 <MathFormula tex="4" />，纵向升 <MathFormula tex="2" />。
      <template v-if="!two">绿色弦的斜率是 <MathFormula tex="\tan\theta=\frac24=\frac12" />。橙色切线与弦平行，沿虚线向下读出切点的横坐标。</template>
      <template v-else>两条橙色切线都与绿色弦平行。定理保证至少有一个这样的切点，这里能找到两个。</template>
    </figcaption>
    <figcaption v-else>
      在每个横坐标处，用曲线高度减去弦的高度。两端都落到横轴上，橙色切线的斜率从 <MathFormula tex="\frac12" /> 变成零。切换回原函数，比较切点的横坐标。
    </figcaption>
  </figure>
</template>

<style scoped>
figure.lagrange-plot { --orange: #a54113; --green: #04715c; width: min(100%, 408px); padding: 14px; margin: 1.2em auto; background: var(--surface); border-radius: 12px; font-size: 15px; text-align: center; }
[role="group"] { display: flex; gap: 4px; padding: 3px; margin-top: 7px; border-radius: 9px; background: var(--panel); }
button { flex: 1; min-height: 38px; border: none; background: transparent; color: var(--ink); font: inherit; font-size: 14px; cursor: pointer; border-radius: 7px; }
button[aria-pressed="true"] { color: white; background: var(--accent); font-weight: 600; }
.legend { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2px 14px; font-size: 14px; }
.legend span::before { display: inline-block; content: ''; width: 15px; height: 3px; margin-right: 5px; background: currentColor; vertical-align: middle; }
.curve { color: var(--accent); }
.chord { color: var(--green); }
.tangent { color: var(--orange); }
svg { display: block; width: 100%; max-width: 352px; margin: 4px auto; }
svg text { paint-order: stroke; stroke: white; stroke-width: 2.5px; }
.result { display: grid; gap: 5px; background: var(--tint); padding: 10px 4px; border-radius: 8px; }
figcaption { margin-top: 10px; font-size: 14px; text-align: left; line-height: 1.7; color: var(--muted); }
@media (max-width: 420px) {
  figure.lagrange-plot { padding: 10px; }
  .legend { gap: 2px 8px; }
  .result { font-size: 14px; }
}
</style>
