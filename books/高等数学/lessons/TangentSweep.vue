<script setup>
import { computed, ref } from 'vue'

// 固定用 y = x³ − 3x，一条曲线上同时有升降与凹凸的变化。
const at = ref(-1.8)
const f = x => x ** 3 - 3 * x
const X = x => 170 + 66 * x
const Y = y => 125 - 32 * y
const path = (a, b) => Array.from({ length: 81 }, (_, i) => {
  const x = a + (b - a) * i / 80
  return X(x).toFixed(2) + ',' + Y(f(x)).toFixed(2)
}).join(' ')
const convex = path(-2.15, 0)
const concave = path(0, 2.15)

// 滑块步长为 0.1，先消去浮点误差，零值才能准确判断。
const first = computed(() => +(3 * at.value ** 2 - 3).toFixed(2))
const second = computed(() => +(6 * at.value).toFixed(1))
const line = computed(() => {
  const k = first.value
  const half = 62 / Math.hypot(66, 32 * k)
  const end = s => X(at.value + s * half) + ' ' + Y(f(at.value) + s * k * half)
  return 'M' + end(-1) + 'L' + end(1)
})
const rise = computed(() => first.value > 0 ? '上升' : first.value < 0 ? '下降' : '切线水平')
const bend = computed(() => second.value > 0 ? '凹，切线斜率在增大' : second.value < 0 ? '凸，切线斜率在减小' : '拐点，凹凸性改变')
</script>

<template>
  <figure class="tangent-sweep">
    <svg viewBox="0 0 340 250" role="img" aria-label="曲线 y 等于 x 的三次方减 3x，左半段为凸弧，右半段为凹弧，一条切线随滑块移动">
      <g stroke="var(--axis)" fill="none" stroke-width="1.3">
        <path d="M14 125H326l-6-4m6 4-6 4M170 240V10l-4 6m4-6 4 6" />
        <path v-for="t in [-2, -1, 1, 2]" :key="t" :d="'M' + X(t) + ' 122v6'" />
        <path v-for="t in [-2, 2]" :key="'y' + t" :d="'M167 ' + Y(t) + 'h6'" />
      </g>
      <g fill="none" stroke-width="3">
        <polyline :points="convex" stroke="var(--convex)" />
        <polyline :points="concave" stroke="var(--concave)" />
        <path :d="line" stroke="var(--tangent)" stroke-width="2.4" />
      </g>
      <circle :cx="X(at)" :cy="Y(f(at))" r="5" fill="var(--tangent)" stroke="#fff" />
      <g fill="var(--ink)" font-size="14" text-anchor="middle">
        <text v-for="t in [-2, -1, 1, 2]" :key="t" :x="X(t)" y="143">{{ t < 0 ? '−' + -t : t }}</text>
        <text x="159" :y="Y(2) + 5">2</text>
        <text x="155" :y="Y(-2) + 5">−2</text>
        <text x="327" y="143" font-style="italic">x</text>
        <text x="184" y="18" font-style="italic">y</text>
      </g>
    </svg>
    <label>切点 <MathFormula :tex="'x=' + at.toFixed(1)" />
      <input v-model.number="at" type="range" min="-2" max="2" step="0.1" aria-label="移动切点" />
    </label>
    <div class="result" aria-live="polite" aria-atomic="true">
      <span><MathFormula :tex="'f\'(x)=' + first" />，{{ rise }}</span>
      <span><MathFormula :tex="'f\'\'(x)=' + second" />，{{ bend }}</span>
    </div>
    <figcaption><slot /></figcaption>
  </figure>
</template>

<style scoped>
figure.tangent-sweep { --concave: #244eb4; --convex: #b03923; --tangent: #087268; width: min(100%, 400px); margin: 1.2em auto; padding: 14px; border-radius: 12px; background: var(--surface); font-size: 15px; }
svg { display: block; width: 100%; }
svg text { paint-order: stroke; stroke: #fff; stroke-width: 3px; }
label { display: flex; align-items: center; gap: .5em; min-height: 40px; }
input { flex: 1; min-width: 90px; accent-color: var(--accent); }
.result { display: grid; gap: 2px; padding: 8px 12px; border-radius: 8px; background: var(--tint); font-size: 14px; }
figcaption { margin-top: 10px; color: var(--muted); font-size: 14px; line-height: 1.7; }
</style>
