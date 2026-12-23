<script setup>
import { computed, ref } from 'vue'

const period = ref(1)
const bound = computed(() => 1 / (2 * Math.PI * period.value))
const y = value => 196 - 82 * value
// 同一个周期的横向位置固定，沿横轴移动观察区间。
function curve(value) {
  return Array.from({ length: 161 }, (_, i) => {
    const phase = i * Math.PI / 80
    return (40 + 2 * i) + ',' + y(value(phase)).toFixed(3)
  }).join(' ')
}
const quotient = computed(() => curve(t => 1 + Math.sin(t) / (2 * Math.PI * period.value + t)))
const derivativeRatio = curve(t => 1 + Math.cos(t))
</script>

<template>
  <figure class="comparison">
    <div class="key">
      <span>原商 <MathFormula tex="1+\frac{\sin x}x" /></span>
      <span>导数之比 <MathFormula tex="1+\cos x" /></span>
    </div>
    <svg viewBox="0 0 400 237" role="img" aria-label="同一周期内，原商靠近一，导数之比仍在零和二之间振荡">
      <g stroke="var(--axis)" fill="none">
        <path d="M40 18V196H384" />
        <path d="M40 32H360M40 114H360M200 32V196M360 32V196" stroke-dasharray="3 4" opacity=".55"/>
      </g>
      <rect x="40" width="320" :y="y(1+bound)" :height="164*bound" fill="var(--accent)" opacity=".12"/>
      <polyline :points="derivativeRatio" fill="none" stroke="#af461f" stroke-width="2.5" stroke-dasharray="7 4"/>
      <polyline :points="quotient" fill="none" stroke="var(--accent)" stroke-width="3"/>
      <g fill="#af461f">
        <circle cx="40" cy="32" r="4"/><circle cx="200" cy="196" r="4"/><circle cx="360" cy="32" r="4"/>
      </g>
      <g font-size="18" fill="var(--ink)" text-anchor="middle">
        <text x="16" y="18" font-style="italic">y</text>
        <text x="384" y="218" font-style="italic">x</text>
        <text v-for="i in [0,1,2]" :key="i" x="22" :y="y(i)+6">{{ i }}</text>
        <text v-for="i in [0,1,2]" :key="i" :x="40+160*i" y="222">{{ 2*period+i }}π</text>
      </g>
    </svg>
    <label>观察区间 <MathFormula :tex="'[' + 2*period + '\\pi,' + (2*period+2) + '\\pi]'" />
      <input v-model.number="period" type="range" min="1" max="20" step="1" aria-label="向右移动观察区间" />
    </label>
    <div aria-live="polite">原商与一的距离至多为 <MathFormula :tex="'\\frac1{' + 2*period + '\\pi}\\approx' + bound.toFixed(4)" />。</div>
    <figcaption>向右拖动滑块，每次向后看一个周期。蓝色实线始终在逐渐收窄的浅蓝带内。橙色虚线每个周期都能取到 <MathFormula tex="0" /> 和 <MathFormula tex="2" />。</figcaption>
  </figure>
</template>

<style scoped>
.comparison{max-width:470px;margin:1em auto;padding:12px}
.comparison svg{display:block;width:100%;margin:.4em 0}
.key,.key>span,label{display:flex;align-items:center;gap:.55em;flex-wrap:wrap}
.key{justify-content:space-between;font-size:14px}
.key>span::before{content:"";width:22px;border-top:3px solid var(--accent)}
.key>span+span::before{border-top:3px dashed #af461f}
input{min-width:95px;flex:1;accent-color:var(--accent);height:34px}
figcaption{color:var(--muted);font-size:14px;margin-top:.6em}
</style>
