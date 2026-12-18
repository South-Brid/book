<script setup>
import { computed, ref } from 'vue'
const step = ref(70)
const h = computed(() => step.value / 100)
const x = t => 32 + 178 * t
const y = s => 255 - 55 * s
const q = computed(() => 1 + h.value)
const slope = computed(() => 2 + h.value)
</script>

<template>
  <figure class="secant">
    <svg viewBox="0 0 430 286" role="img" aria-label="抛物线上的动点 Q 从两侧靠近固定点 P，割线逐渐靠近 P 处切线">
      <defs><clipPath id="secant-box"><rect x="32" y="15" width="380" height="240"/></clipPath></defs>
      <g stroke="var(--grid)">
        <path v-for="i in 4" :key="i" :d="'M32 '+y(i)+'H412'" />
        <path v-for="i in 2" :key="i" :d="'M'+x(i)+' 15V255'" />
      </g>
      <path d="M32 10V255H417" fill="none" stroke="var(--axis)" />
      <g fill="var(--ink)" font-size="17">
        <text x="11" y="19">y</text><text x="414" y="277">x</text>
        <text v-for="i in 4" :key="i" x="12" :y="y(i)+5">{{ i }}</text>
        <text v-for="i in [0,1,2]" :key="i" :x="x(i)-6" y="277">{{ i }}</text>
        <text x="105" y="61" fill="var(--accent)">y = x²</text>
      </g>
      <g clip-path="url(#secant-box)" fill="none">
        <path :d="'M32 255 Q'+x(1.1)+' 255 '+x(2.2)+' '+y(2.2**2)" stroke="var(--accent)" stroke-width="3" />
        <path v-if="h" :d="'M210 200H'+x(q)+'V'+y(q*q)" stroke="var(--axis)" stroke-dasharray="4 3" />
        <line v-if="h" :x1="x(0)" :y1="y(1-slope)" :x2="x(2.2)" :y2="y(1+1.2*slope)" stroke="#b03923" stroke-width="2.5"/>
        <line :x1="x(0)" :y1="y(-1)" :x2="x(2.2)" :y2="y(3.4)" stroke="#087268" stroke-width="2.5" stroke-dasharray="7 4"/>
      </g>
      <circle cx="210" cy="200" r="5" fill="var(--accent)"/>
      <text x="219" y="224" fill="var(--ink)" font-size="18">P (1, 1)</text>
      <g v-if="h" fill="#b03923">
        <circle :cx="x(q)" :cy="y(q*q)" r="4.5"/>
        <text :x="x(q)-14" :y="y(q*q)-12" text-anchor="end" font-size="18">Q</text>
      </g>
    </svg>
    <label>横向增量 <MathFormula :tex="'h='+h.toFixed(2)" />
      <input v-model.number="step" type="range" min="-90" max="100" step="1" aria-label="横向增量，单位为百分之一" />
    </label>
    <div aria-live="polite">
      <template v-if="h">割线斜率 <MathFormula :tex="'k=2+h='+slope.toFixed(2)" /></template>
      <template v-else>两点重合，差商无定义。</template>
      切线斜率 <MathFormula tex="k_0=2" />
    </div>
    <figcaption>沿蓝色抛物线看动点 <MathFormula tex="Q" />。把滑块从两侧移向 <MathFormula tex="h=0" />，红色割线会贴近绿色虚线。虚线是切线，斜率由差商的极限给出。</figcaption>
  </figure>
</template>

<style scoped>
.secant{max-width:460px;margin:1em 0;padding:12px 16px;background:var(--surface);border-radius:12px}
svg{width:100%;display:block}
label{display:flex;align-items:center;gap:.4em;flex-wrap:wrap}
input{flex:1;min-width:100px;height:34px;accent-color:var(--accent)}
figcaption{font-size:14px;margin-top:8px;color:var(--muted)}
</style>
