<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  kind: { type: String, required: true },
  // 固定次数时只留观察点滑块。
  fixed: Number,
  start: Number,
})

const factorial = n => n < 2 ? 1 : n * factorial(n - 1)
const over = (n, sign) => sign + (n < 2 ? (n ? 'x' : '1') : '\\frac{x^{' + n + '}}{' + n + '!}')
// 每项给出系数和 LaTeX。首项的正号在拼接时去掉。
const kinds = {
  exp: {
    name: 'e^x', f: Math.exp, x: [-3, 3], y: [-2, 10], xt: [-2, 2], yt: [1, 5, 9], degrees: [1, 2, 3, 4, 5, 6], at: 2,
    c: n => 1 / factorial(n), term: n => over(n, '+'),
  },
  sin: {
    name: '\\sin x', f: Math.sin, x: [-7, 7], y: [-3, 3], xt: [-6, -3, 3, 6], yt: [-2, 2], degrees: [1, 3, 5, 7, 9, 11, 13], at: 3,
    c: n => n % 2 ? (-1) ** ((n - 1) / 2) / factorial(n) : 0, term: n => over(n, n % 4 === 1 ? '+' : '-'),
  },
  cos: {
    name: '\\cos x', f: Math.cos, x: [-7, 7], y: [-3, 3], xt: [-6, -3, 3, 6], yt: [-2, 2], degrees: [0, 2, 4, 6, 8, 10, 12], at: 3,
    c: n => n % 2 ? 0 : (-1) ** (n / 2) / factorial(n), term: n => over(n, n % 4 ? '-' : '+'),
  },
  ln: {
    name: '\\ln(1+x)', f: Math.log1p, x: [-1.5, 3], y: [-3, 3], from: -0.9, xt: [-1, 1, 2], yt: [-2, 2], degrees: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], at: 2,
    c: n => n ? (-1) ** (n - 1) / n : 0, term: n => (n % 2 ? '+' : '-') + (n < 2 ? 'x' : '\\frac{x^{' + n + '}}{' + n + '}'),
  },
}
const k = kinds[props.kind]
const clip = useId()
const step = ref(0)
const at = ref(props.start ?? k.at)
const degree = computed(() => props.fixed ?? k.degrees[step.value])

const X = x => 20 + 320 * (x - k.x[0]) / (k.x[1] - k.x[0])
const Y = y => 230 - 215 * (y - k.y[0]) / (k.y[1] - k.y[0])
const P = x => {
  let sum = 0
  for (let n = degree.value; n >= 0; n--) sum = sum * x + k.c(n)
  return sum
}
// 超出画面的点截在画框外不远处，避免坐标过大。
const limit = y => Math.max(k.y[0] - 20, Math.min(k.y[1] + 20, y))
function path(fn, from) {
  return Array.from({ length: 321 }, (_, i) => {
    const x = from + (k.x[1] - from) * i / 320
    return X(x).toFixed(2) + ',' + Y(limit(fn(x))).toFixed(2)
  }).join(' ')
}
const curve = path(k.f, props.kind === 'ln' ? -0.999 : k.x[0])
const polynomial = computed(() => path(P, k.x[0]))
const inside = y => y >= k.y[0] && y <= k.y[1]

const formula = computed(() => {
  const terms = k.degrees[0] === 0 || props.kind === 'exp' ? [k.term(0)] : []
  for (let n = 1; n <= degree.value; n++) if (k.c(n)) terms.push(k.term(n))
  const shown = terms.length > 5 ? [...terms.slice(0, 3), '+\\cdots', terms.at(-1)] : terms
  return 'P_{' + degree.value + '}(x)=' + shown.join('').replace(/^\+/, '')
})
function number(v) {
  if (v && Math.abs(v) < 0.001) {
    const [a, b] = v.toExponential(1).split('e')
    return a + '\\times10^{' + +b + '}'
  }
  return v.toFixed(3)
}
const value = computed(() => k.f(at.value))
const guess = computed(() => P(at.value))
</script>

<template>
  <figure class="taylor-plot">
    <div class="legend">
      <span class="curve"><MathFormula :tex="'y=' + k.name" /></span>
      <span class="poly">{{ degree }} 次多项式</span>
    </div>
    <div class="formula" :class="{ steady: fixed === undefined }"><MathFormula display :tex="formula" /></div>
    <svg viewBox="0 0 360 250" role="img"
      :aria-label="'原函数与 ' + degree + ' 次麦克劳林多项式的图像，两条曲线在零点附近贴合'">
      <defs><clipPath :id="clip"><rect x="20" y="15" width="320" height="215" /></clipPath></defs>
      <g stroke="var(--axis)" fill="none" stroke-width="1.3">
        <path :d="'M14 ' + Y(0) + 'H350l-6-4m6 4-6 4M' + X(0) + ' 236V6l-4 6m4-6 4 6'" />
        <path v-for="t in k.xt" :key="'x' + t" :d="'M' + X(t) + ' ' + (Y(0) - 3) + 'v6'" />
        <path v-for="t in k.yt" :key="'y' + t" :d="'M' + (X(0) - 3) + ' ' + Y(t) + 'h6'" />
        <path v-if="kind === 'ln'" :d="'M' + X(-1) + ' 15V230'" stroke-dasharray="3 4" />
      </g>
      <g :clip-path="'url(#' + clip + ')'" fill="none">
        <polyline :points="curve" stroke="var(--accent)" stroke-width="3" />
        <polyline :points="polynomial" stroke="var(--orange)" stroke-width="2.5" stroke-dasharray="7 4" />
        <path :d="'M' + X(at) + ' ' + Y(limit(value)) + 'V' + Y(limit(guess))" stroke="var(--ink)" stroke-width="2" />
      </g>
      <g fill="var(--ink)" font-size="15" text-anchor="middle">
        <text x="350" :y="Y(0) + 19" font-style="italic">x</text>
        <text :x="X(0) + 13" y="15" font-style="italic">y</text>
        <text v-for="t in k.xt" :key="t" :x="X(t)" :y="Y(0) + 19">{{ t }}</text>
        <text v-for="t in k.yt" :key="t" :x="X(0) - 13" :y="Y(t) + 5">{{ t }}</text>
      </g>
      <circle v-if="inside(value)" :cx="X(at)" :cy="Y(value)" r="4.5" fill="var(--accent)" stroke="#fff" />
      <circle v-if="inside(guess)" :cx="X(at)" :cy="Y(guess)" r="4.5" fill="var(--orange)" stroke="#fff" />
    </svg>
    <label v-if="fixed === undefined">多项式次数 <b>{{ degree }}</b>
      <input v-model.number="step" type="range" min="0" :max="k.degrees.length - 1" step="1" :aria-valuetext="degree + ' 次'" />
    </label>
    <label>观察点 <MathFormula :tex="'x=' + at.toFixed(1)" />
      <input v-model.number="at" type="range" :min="k.from ?? k.x[0]" :max="k.x[1]" step="0.1" aria-label="移动观察点" />
    </label>
    <div class="result" aria-live="polite" aria-atomic="true">
      <span>原函数 <MathFormula :tex="number(value)" /></span>
      <span>多项式 <MathFormula :tex="number(guess)" /></span>
      <span>相差 <MathFormula :tex="number(Math.abs(value - guess))" /></span>
    </div>
    <figcaption><slot /></figcaption>
  </figure>
</template>

<style scoped>
figure.taylor-plot { --orange: #a54113; width: min(100%, 420px); margin: 1.2em auto; padding: 14px; border-radius: 12px; background: var(--surface); font-size: 15px; }
.legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 20px; font-size: 14px; }
.legend > span::before { display: inline-block; content: ''; width: 22px; margin-right: 6px; border-top: 3px solid currentColor; vertical-align: middle; }
.curve { color: var(--accent); }
.poly { color: var(--orange); }
.legend > .poly::before { border-top-style: dashed; }
.formula.steady { min-height: 62px; }
svg { display: block; width: 100%; margin: 4px auto; }
svg text { paint-order: stroke; stroke: #fff; stroke-width: 3px; }
label { display: flex; align-items: center; gap: .5em; min-height: 38px; }
label b { min-width: 1.4em; }
input { flex: 1; min-width: 90px; accent-color: var(--accent); }
.result { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 2px 12px; margin-top: 4px; padding: 8px; border-radius: 8px; background: var(--tint); font-size: 14px; }
figcaption { margin-top: 10px; color: var(--muted); font-size: 14px; line-height: 1.7; }
</style>
