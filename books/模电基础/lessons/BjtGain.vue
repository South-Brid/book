<script setup>
import { computed, ref } from 'vue'
import BjtCircuit from './BjtCircuit.vue'

// Teaching model: V, kΩ, mA; base current in µA. Saturation is a sharp corner at 0.3 V.
const base = ref(20)
const beta = ref(100)
const vcc = 12
const rc = 2
const uces = 0.3
const max = (vcc - uces) / rc
const wanted = computed(() => beta.value * base.value / 1000)
const saturated = computed(() => wanted.value > max)
const ic = computed(() => Math.min(wanted.value, max))
const uce = computed(() => vcc - ic.value * rc)
const state = computed(() => {
  if (!base.value) return { title: '截止', note: '忽略漏电时，没有基极电流，也就没有集电极电流。此时不能用两者之比求放大倍数。' }
  if (saturated.value) return { title: '饱和', note: '集电极电流已被电源和集电极电阻限制。继续增大基极电流，集电极电流几乎不再增加，两者之比小于放大倍数。' }
  return { title: '放大', note: '集电极电流随基极电流按比例变化，两者之比等于设定的直流放大倍数。' }
})
const number = value => +value.toFixed(2)
</script>

<template>
  <div class="gain">
    <BjtCircuit />
    <div>
      <label for="bjt-base">基极电流 <MathFormula :tex="`I_B=${base}\\,\\mathrm{\\mu A}`" /></label>
      <input id="bjt-base" v-model.number="base" type="range" min="0" max="100" step="5" :aria-valuetext="base + ' 微安'">
      <span>直流放大倍数 <MathFormula tex="\bar\beta" /></span>
      <div class="betas" role="group" aria-label="选择直流放大倍数">
        <button v-for="b in [50, 100, 150]" :key="b" type="button" :aria-pressed="beta === b" @click="beta = b">{{ b }}</button>
      </div>
    </div>
    <div class="result" aria-live="polite" aria-atomic="true">
      <div class="readings">
        <strong>{{ state.title }}</strong>
        <MathFormula :tex="`I_C\\approx ${number(ic)}\\,\\mathrm{mA}`" />
        <MathFormula :tex="`U_{CE}\\approx ${number(uce)}\\,\\mathrm V`" />
        <MathFormula v-if="base" :tex="`\\frac{I_C}{I_B}\\approx ${number(ic * 1000 / base)}`" />
      </div>
      <p>{{ state.note }}</p>
    </div>
  </div>
</template>

<style scoped>
.gain { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: center; gap: 18px 24px; padding: 18px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
.gain :deep(.bjt-circuit) { width: 100%; margin: 0 auto; }
input { display: block; width: 100%; min-height: 36px; margin: 0 0 10px; accent-color: var(--accent); }
.betas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 6px; }
button { min-height: 44px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--ink); font: inherit; cursor: pointer; }
button:hover { background: var(--tint); }
button[aria-pressed="true"] { color: var(--surface); background: var(--accent); border-color: var(--accent); }
.result { grid-column: 1 / -1; padding-top: 14px; border-top: 1px solid var(--line); }
.readings { display: flex; align-items: center; flex-wrap: wrap; gap: 5px 20px; }
.readings strong { color: var(--deep); }
.result p { margin: 8px 0 0; color: var(--muted); font-size: 14px; }
@media (max-width: 980px) { .gain { grid-template-columns: minmax(0, 1fr); padding: 12px; } }
</style>
