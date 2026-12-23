<script setup>
import { computed, ref } from 'vue'
import ZenerCircuit from './ZenerCircuit.vue'

// Teaching model: V, Ω, mA and mW. A disconnected load has zero conductance.
const input = ref(12)
const load = ref(600)
const series = 300
const zener = 6
const minCurrent = 5
const maxPower = 120
const maxInput = 18
const fullScale = (maxInput - zener) * 1000 / series
const readings = computed(() => {
  const divider = input.value / (1 + series / load.value)
  const output = Math.min(divider, zener)
  const ir = (input.value - output) * 1000 / series
  const il = output * 1000 / load.value
  const iz = divider <= zener ? 0 : ir - il
  return { output, ir, il, iz, power: output * iz }
})
const state = computed(() => {
  const { iz, power } = readings.value
  if (iz === 0) return {
    title: '未稳压', note: '电阻分压没有超过稳压值。忽略漏电时，稳压支路没有电流，输出跟着输入变化。',
  }
  if (iz < minCurrent) return {
    title: '稳压电流不足', note: '按恒压模型算出的电流低于下限。实际工作点靠近拐点，不能保证输出达到标称值。',
  }
  if (power > maxPower) return {
    title: '功耗超限', note: '假设仍能稳压，管耗就会超过给定上限。读数只用于判断超限，不能当作可持续的工作状态。',
  }
  if (power === maxPower) return {
    title: '达到功耗上限', note: '稳压管已经没有功耗余量。保持负载不变时，继续升高输入电压会使管耗超限。',
  }
  if (iz === minCurrent) return {
    title: '达到稳压电流下限', note: '稳压管电流刚好够用。再降低输入电压或加重负载，就不能保证稳压。',
  }
  return {
    title: '在稳压范围内', note: '保持负载不变，稍微调高输入。负载电流基本不变，增加的电流流过稳压管。',
  }
})
const number = value => +value.toFixed(2)
</script>

<template>
  <div class="regulator">
    <ZenerCircuit :open="load === Infinity" />
    <div class="settings">
      <label for="zener-supply">输入电压 <MathFormula :tex="'U_i='+input.toFixed(1)+'\\,\\mathrm V'" /></label>
      <input id="zener-supply" v-model.number="input" type="range" min="6" :max="maxInput" step="0.5"
        :aria-valuetext="input+' 伏'">
      <div class="range-ends"><MathFormula tex="6\,\mathrm V" /><MathFormula tex="18\,\mathrm V" /></div>
      <span>负载电阻 <MathFormula tex="R_L" /></span>
      <div class="loads" role="group" aria-label="选择负载电阻">
        <button v-for="r in [300, 600, 1200, Infinity]" :key="r" type="button" :aria-pressed="load === r"
          :aria-label="r === Infinity ? '空载' : r + ' 欧姆'" @click="load = r">
          <template v-if="r === Infinity">空载</template>
          <MathFormula v-else :tex="r+'\\,\\Omega'" />
        </button>
      </div>
    </div>

    <div class="result" aria-live="polite" aria-atomic="true">
      <div class="status">
        <strong>{{ state.title }}</strong>
        <MathFormula :tex="'U_o\\approx '+number(readings.output)+'\\,\\mathrm V'" />
        <MathFormula :tex="'P_Z\\approx '+number(readings.power)+'\\,\\mathrm{mW}'" />
      </div>
      <div class="split" aria-hidden="true">
        <span class="load" :style="{ width: readings.il / fullScale * 100 + '%' }"></span>
        <span class="tube" :style="{ width: readings.iz / fullScale * 100 + '%' }"></span>
      </div>
      <div class="currents">
        <span class="load-value">负载 <MathFormula :tex="'I_L='+number(readings.il)+'\\,\\mathrm{mA}'" /></span>
        <span class="tube-value">稳压管 <MathFormula :tex="'I_Z='+number(readings.iz)+'\\,\\mathrm{mA}'" /></span>
        <span>总电流 <MathFormula :tex="'I_R='+number(readings.ir)+'\\,\\mathrm{mA}'" /></span>
      </div>
      <p>{{ state.note }}</p>
    </div>
  </div>
</template>

<style scoped>
.regulator {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 18px 24px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.regulator :deep(.zener-circuit) { width: 100%; margin: 0 auto; }
.settings input { display: block; width: 100%; min-height: 36px; margin: 0; accent-color: var(--accent); }
.range-ends { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 13px; color: var(--muted); }
.loads { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin-top: 6px; }
button { min-height: 44px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); color: var(--ink); font: inherit; cursor: pointer; }
button:hover { background: var(--tint); }
button[aria-pressed="true"] { color: var(--surface); background: var(--accent); border-color: var(--accent); }
.result { grid-column: 1 / -1; padding-top: 14px; border-top: 1px solid var(--line); }
.status, .currents { display: flex; align-items: baseline; flex-wrap: wrap; gap: 5px 20px; }
.status strong { color: var(--deep); }
.split { display: flex; height: 12px; margin: 12px 0; border-radius: 5px; overflow: hidden; background: var(--grid); }
.load, .load-value::before { background: #2164b4; }
.tube, .tube-value::before { background: var(--accent); }
.currents { font-size: 14px; }
.currents span { white-space: nowrap; }
.load-value::before, .tube-value::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 5px; }
.result p { margin: 8px 0 0; color: var(--muted); font-size: 14px; }
@media (max-width: 980px) {
  .regulator { grid-template-columns: minmax(0, 1fr); padding: 12px; }
  .settings { width: min(100%, 400px); margin: 0 auto; }
}
</style>
