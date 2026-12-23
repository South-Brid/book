<script setup>
import { computed, ref } from 'vue'

const fps = ref(30)
const position = t => 100 * (3 * t ** 2 - 2 * t ** 3)
const limit = 4
const steps = computed(() => {
  const n = fps.value
  return Array.from({ length: n }, (_, i) => position((i + 1) / n) - position(i / n))
})
const peak = computed(() => Math.max(...steps.value))
const over = computed(() => steps.value.filter(d => d > limit).length)
const y = d => 164 - 22 * d
</script>

<template>
  <figure class="frame-steps">
    <label>
      <span>每秒帧数 <MathFormula tex="n" /></span>
      <input v-model.number="fps" type="range" min="24" max="60" step="1" />
      <MathFormula :tex="String(fps)" />
    </label>
    <svg viewBox="0 0 340 198" role="img"
      :aria-label="'按每秒' + fps + '帧采样，最大位移约' + peak.toFixed(3) + '像素，共有' + over + '帧超过限制。'">
      <text x="14" y="15">每帧位移（像素）</text>
      <g v-for="v in [2, 4, 6]" :key="v">
        <path :d="'M30 '+y(v)+'H313'" stroke="var(--line)" />
        <text x="17" :y="y(v)+5" text-anchor="middle">{{ v }}</text>
      </g>
      <rect v-for="(d, i) in steps" :key="i" :x="30 + i * 280 / fps + .5"
        :y="y(d)" :width="280 / fps - 1" :height="22*d"
        :fill="d > limit ? 'var(--orange)' : 'var(--accent)'" />
      <path :d="'M30 '+y(limit)+'H316'" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 4" />
      <path d="M30 22V164H319" stroke="var(--axis)" stroke-width="1.4" fill="none" />
      <text x="30" y="185" text-anchor="middle">0</text>
      <text x="170" y="185" text-anchor="middle">0.5</text>
      <text x="310" y="185" text-anchor="middle">1 秒</text>
    </svg>
    <div class="numbers" aria-live="polite" aria-atomic="true">
      <div>位移上界 <MathFormula :tex="'\\frac{150}{' + fps + '}\\approx ' + (150/fps).toFixed(3)" /></div>
      <div>最大位移 <span><MathFormula :tex="peak.toFixed(3)" /> 像素</span></div>
      <div :class="{ exceeded: over }">超出限制的帧数 <MathFormula :tex="String(over)" /></div>
    </div>
    <figcaption>从左向右看这一秒内的每次移动。虚线标出 <MathFormula tex="4" /> 像素，超出虚线的柱子会变成橙色。把帧率从 <MathFormula tex="37" /> 调到 <MathFormula tex="38" />，留意中间最高的几根柱子。</figcaption>
  </figure>
</template>

<style scoped>
.frame-steps { --orange: #a6410b; width: min(100%, 420px); padding: 12px; margin: 1em auto; border-radius: 12px; background: var(--surface); font-size: 15px; }
label { display: flex; gap: 10px; align-items: center; }
input { flex: 1; min-width: 0; height: 36px; margin: 0; accent-color: var(--accent); cursor: pointer; }
svg { display: block; width: 100%; margin: 8px auto; font-size: 16px; fill: var(--ink); }
.numbers { display: grid; gap: 6px; padding: 10px 12px; border-radius: 8px; background: var(--tint); }
.numbers > div { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }
.exceeded { color: var(--orange); }
figcaption { color: var(--muted); line-height: 1.65; margin-top: 10px; font-size: 14px; }
@media (max-width: 420px) {
  .frame-steps { padding: 9px; font-size: 14px; }
  .numbers { padding: 8px 6px; }
}
</style>
