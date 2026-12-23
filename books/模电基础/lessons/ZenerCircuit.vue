<script setup>
defineProps({ open: { type: Boolean, default: false } })
</script>

<template>
  <figure class="schematic zener-circuit">
    <svg viewBox="0 0 316 188" role="img"
      :aria-label="'并联稳压电路。输入电源上正下负，经限流电阻向右接输出正端。稳压管阴极 K 接输出正端，阳极 A 接下方公共端。'
        + (open ? '负载断开，输出端空载。' : '负载与稳压管并联，两支路电流均以向下为正。')">
      <g fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M52 90 V38 H100 M144 38 H292 M292 178 H52 V126" />
        <circle cx="52" cy="108" r="18" />
        <path d="M47 101 H57 M52 96 V106 M47 116 H57" />
        <rect x="100" y="29" width="44" height="18" />

        <path d="M172 38 V94 M172 122 V178" />
        <path d="M157 122 H187 L172 94 Z" fill="currentColor" />
        <path d="M150 102 L157 94 H187 L194 86" stroke-width="3.5" />
        <circle cx="172" cy="38" r="2.3" fill="currentColor" />
        <circle cx="172" cy="178" r="2.3" fill="currentColor" />

        <g v-if="!open">
          <path d="M242 38 V86 M242 130 V178" />
          <rect x="233" y="86" width="18" height="44" />
          <circle cx="242" cy="38" r="2.3" fill="currentColor" />
          <circle cx="242" cy="178" r="2.3" fill="currentColor" />
        </g>
        <circle cx="296" cy="38" r="4" />
        <circle cx="296" cy="178" r="4" />
      </g>

      <g fill="none" stroke="var(--accent)" stroke-width="2">
        <path d="M56 26 H92 l-7 -4 M92 26 l-7 4" />
        <path d="M159 46 V74 l-4 -7 M159 74 l4 -7" />
        <path v-if="!open" d="M229 46 V74 l-4 -7 M229 74 l4 -7" />
      </g>
      <g class="symbols" fill="currentColor" text-anchor="middle" font-size="17">
        <text x="16" y="113">U<tspan>i</tspan></text>
        <text x="122" y="19">R</text>
        <text x="145" y="88">K</text><text x="145" y="142">A</text>
        <text x="127" y="115">D<tspan>Z</tspan></text>
        <text v-if="!open" x="269" y="113">R<tspan>L</tspan></text>
        <text x="296" y="66">+</text><text x="296" y="161">−</text>
        <text x="296" y="113">U<tspan>o</tspan></text>
        <g fill="var(--accent)">
          <text x="74" y="14">I<tspan>R</tspan></text>
          <text x="139" y="64">I<tspan>Z</tspan></text>
          <text v-if="!open" x="209" y="64">I<tspan>L</tspan></text>
        </g>
      </g>
      <text v-if="open" x="242" y="113" text-anchor="middle" fill="var(--muted)" font-size="15">空载</text>
    </svg>
    <figcaption>
      沿 <MathFormula tex="R" /> 向右看，稳压管 <MathFormula tex="D_Z" /> 的折线端是阴极 K，接输出正端。
      <template v-if="open">负载已断开，仍从右侧两端读取 <MathFormula tex="U_o" />。</template>
      <template v-else>负载 <MathFormula tex="R_L" /> 与稳压管并联，两端电压均为 <MathFormula tex="U_o" />。</template>
    </figcaption>
  </figure>
</template>

<style scoped>
.zener-circuit { width: min(100%, 400px); }
.zener-circuit svg { padding: 8px 0; }
.symbols { font-family: var(--latin); }
tspan { font-size: 13px; baseline-shift: sub; }
</style>
