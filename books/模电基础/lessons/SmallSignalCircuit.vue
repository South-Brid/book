<script setup>
import { computed } from 'vue'

const props = defineProps({ view: { type: String, default: 'original' } })
const circuit = computed(() => ({
  original: { current: 'i', voltage: 'u', sub: 'D', description: '原电路。左侧直流源和交流源串联，右侧二极管阳极在上、阴极在下。' },
  dc: { current: 'I', voltage: 'U', sub: 'DQ', description: '直流通路。左下方交流源短路，直流源、电阻和二极管串联。' },
  ac: { current: 'i', voltage: 'u', sub: 'd', description: '微变等效电路。左上方直流源短路，交流源、电阻和二极管的微变电阻串联。' },
})[props.view])
</script>

<template>
  <figure class="schematic small-signal">
    <strong class="circuit-title">{{ view === 'original' ? '原电路' : view === 'dc' ? '直流通路' : '微变等效电路' }}</strong>
    <svg viewBox="0 0 290 194" role="img"
      :aria-label="circuit.description + '电流以从左向右流过顶部电阻为正。右侧输出取上端电位减下端电位。'">
      <g fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M59 59 V36 H114 M162 36 H217 V88 M217 132 V184 H59 V161 M59 95 V125" />
        <rect x="114" y="27" width="48" height="18" />

        <g v-if="view !== 'ac'">
          <circle cx="59" cy="77" r="18" />
          <path d="M54 70 H64 M59 65 V75 M54 85 H64" />
        </g>
        <g v-if="view !== 'dc'">
          <circle cx="59" cy="143" r="18" />
          <path d="M47 143 Q53 128 59 143 T71 143" />
        </g>
        <g v-if="view !== 'original'" :transform="view === 'ac' ? 'translate(59 77)' : 'translate(59 143)'"
          stroke="var(--accent)" fill="var(--accent)">
          <path d="M0 -18 V18" />
          <circle cy="-18" r="2" />
          <circle cy="18" r="2" />
          <text x="-23" y="5" font-size="14" text-anchor="end" stroke="none">短路</text>
        </g>

        <rect v-if="view === 'ac'" x="208" y="88" width="18" height="44" />
        <g v-else>
          <path d="M217 88 V96 M217 124 V132" />
          <path d="M202 96 H232 L217 124 Z" fill="currentColor" />
          <path d="M200 124 H234" stroke-width="3.5" />
        </g>

        <path d="M217 71 H263 M217 149 H263" />
        <circle cx="217" cy="71" r="2" fill="currentColor" />
        <circle cx="217" cy="149" r="2" fill="currentColor" />
        <circle cx="267" cy="71" r="4" />
        <circle cx="267" cy="149" r="4" />
      </g>

      <path d="M65 26 H104 l-7 -4 M104 26 l-7 4" stroke="var(--accent)" stroke-width="2" fill="none" />
      <g class="symbols" text-anchor="middle" font-size="17" fill="currentColor">
        <text x="85" y="13" fill="var(--accent)">{{ circuit.current }}<tspan>{{ circuit.sub }}</tspan></text>
        <text x="138" y="18">R</text>
        <text v-if="view !== 'ac'" x="21" y="82">U<tspan>S</tspan></text>
        <g v-if="view !== 'dc'">
          <text x="21" y="148">u<tspan>s</tspan></text>
          <text x="81" y="127">+</text><text x="81" y="170">−</text>
        </g>
        <text v-if="view === 'ac'" x="182" y="115">r<tspan>d</tspan></text>
        <text v-else x="182" y="115">D</text>
        <text x="267" y="93">+</text><text x="267" y="139">−</text>
        <text x="267" y="115">{{ circuit.voltage }}<tspan>{{ circuit.sub }}</tspan></text>
      </g>
    </svg>
    <figcaption v-if="view === 'original'">
      <MathFormula tex="U_S" /> 和 <MathFormula tex="u_s" /> 串联叠加。沿箭头看 <MathFormula tex="i_D" /> 的正方向，右侧输出 <MathFormula tex="u_D" /> 取上端电位减下端电位。
    </figcaption>
    <figcaption v-else-if="view === 'dc'">
      交流源 <MathFormula tex="u_s" /> 置零后等效为导线。由 <MathFormula tex="U_S" />、<MathFormula tex="R" /> 和二极管确定静态电流 <MathFormula tex="I_{DQ}" /> 和管压降 <MathFormula tex="U_{DQ}" />。
    </figcaption>
    <figcaption v-else>
      直流源 <MathFormula tex="U_S" /> 置零后等效为导线。<MathFormula tex="i_d" /> 流过串联的 <MathFormula tex="R" /> 和 <MathFormula tex="r_d" />，输出 <MathFormula tex="u_d" /> 只取 <MathFormula tex="r_d" /> 两端的电压。
    </figcaption>
  </figure>
</template>

<style scoped>
.small-signal { width: min(100%, 290px); }
.circuit-title { display: block; margin-bottom: 4px; color: var(--deep); font-size: 15px; text-align: center; }
.small-signal svg { padding: 8px 0; }
.symbols { font-family: var(--latin); }
tspan { font-size: 12px; baseline-shift: sub; }
</style>
