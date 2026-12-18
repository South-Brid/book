<script setup>
import { computed, ref } from 'vue'

// Model voltages in mV and currents in mA so that mV / mA gives Ω.
const thermal = 26
const reference = 650 // Voltage at 1 mA
const bias = ref(1)
const voltage = computed(() => reference + thermal * Math.log(bias.value))
const resistance = computed(() => thermal / bias.value)
const volts = computed(() => (voltage.value / 1000).toFixed(3))

const x = mv => 38 + (mv - 600) * 3.4
const y = ma => 240 - 50 * ma
const curve = Array.from({ length: 171 }, (_, i) => {
  const mv = 600 + i / 2
  return [x(mv), y(Math.exp((mv - reference) / thermal))].join(',')
}).join(' ')
const tangent = computed(() => {
  // The tangent crosses the voltage axis one thermal voltage to the left of Q.
  const intercept = voltage.value - thermal
  return [x(intercept), y(0), x(685), y((685 - intercept) / resistance.value)].join(' ')
})
</script>

<template>
  <figure class="diode-tangent">
    <div class="bias" role="group" aria-label="选择静态偏置电流">
      <button v-for="ma in [0.5, 1, 2]" :key="ma" type="button"
        :aria-label="ma + ' mA'" :aria-pressed="ma === bias" @click="bias = ma">
        <MathFormula :tex="ma + '\\,\\mathrm{mA}'" />
      </button>
    </div>

    <svg viewBox="0 0 348 286" role="img"
      :aria-label="'正向伏安曲线及工作点 Q 处的切线。电压约为 ' + volts + ' 伏，电流为 ' + bias + ' 毫安，动态电阻为 ' + resistance + ' 欧姆。'">
      <g v-for="ma in [0, 0.5, 1, 2, 3, 4]" :key="ma">
        <line x1="34" x2="327" :y1="y(ma)" :y2="y(ma)" stroke="var(--grid)" />
        <text x="29" :y="y(ma) + 5" text-anchor="end">{{ ma }}</text>
      </g>
      <g v-for="mv in [600, 620, 640, 660, 680]" :key="mv">
        <line :x1="x(mv)" :x2="x(mv)" y1="40" y2="244" stroke="var(--grid)" />
        <text :x="x(mv)" y="259" text-anchor="middle">{{ (mv / 1000).toFixed(2) }}</text>
      </g>
      <path d="M38 12 V240 H339 M34 20 38 12 42 20 M331 236 339 240 331 244"
        fill="none" stroke="var(--axis)" stroke-width="1.5" />
      <text x="50" y="23"><tspan class="symbol">I</tspan><tspan class="sub">D</tspan>（mA）</text>
      <text x="336" y="278" text-anchor="end"><tspan class="symbol">U</tspan><tspan class="sub">D</tspan>（V）</text>

      <path :d="'M38 ' + y(bias) + ' H' + x(voltage) + ' V240'" fill="none"
        stroke="var(--axis)" stroke-width="1.4" stroke-dasharray="3 4" />
      <polyline class="curve" :points="curve" />
      <polyline class="tangent" :points="tangent" />
      <circle :cx="x(voltage)" :cy="y(bias)" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />
      <text class="symbol" :x="x(voltage) - 11" :y="y(bias) - 10" text-anchor="end" fill="var(--deep)">Q</text>

      <path class="curve" d="M58 58 H89" />
      <text x="98" y="63">正向伏安曲线</text>
      <path class="tangent" d="M58 81 H89" />
      <text x="98" y="86">工作点切线</text>
    </svg>

    <div class="readings" aria-live="polite" aria-atomic="true">
      <MathFormula :tex="'U_{DQ}' + (bias === 1 ? '=' : '\\approx ') + volts + '\\,\\mathrm V'" />
      <MathFormula :tex="'r_d=\\frac{26\\,\\mathrm{mV}}{' + bias + '\\,\\mathrm{mA}}=' + resistance + '\\,\\Omega'" />
    </div>
    <figcaption>
      沿灰色虚线从 <MathFormula tex="Q" /> 点读出电压和电流。调大偏置电流，橙色切线变陡，斜率的倒数即动态电阻 <MathFormula tex="r_d" /> 随之减小。
      图中只画出正向曲线的一段。指数近似模型取 <MathFormula tex="n=1" />、<MathFormula tex="U_T=26\,\mathrm{mV}" />，规定电压为 <MathFormula tex="0.65\,\mathrm V" /> 时电流为 <MathFormula tex="1\,\mathrm{mA}" />。
    </figcaption>
  </figure>
</template>

<style scoped>
.diode-tangent {
  margin: 20px auto;
  padding: 16px clamp(6px, 2vw, 18px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.bias { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; max-width: 400px; margin: auto; }
button {
  min-height: 44px;
  padding: 4px 2px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}
button:hover { background: var(--tint); }
button[aria-pressed="true"] { color: var(--surface); background: var(--accent); border-color: var(--accent); }
svg { display: block; width: min(100%, 440px); margin: 12px auto; font-size: 14px; fill: var(--ink); }
.symbol { font: italic 18px var(--latin); }
.sub { font: 13px var(--latin); baseline-shift: sub; }
.curve { fill: none; stroke: #2164b4; stroke-width: 3; }
.tangent { fill: none; stroke: var(--accent); stroke-width: 2.6; stroke-dasharray: 7 3; }
.readings {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px 28px;
  margin-bottom: 14px;
  color: var(--deep);
}
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
</style>
