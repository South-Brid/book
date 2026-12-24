<template>
  <figure class="schematic bjt-circuit">
    <svg viewBox="0 0 360 232" role="img"
      aria-label="NPN 共发射极直流电路。基极电源经基极电阻接 B，集电极电源经集电极电阻接 C，发射极 E 接两个电源的公共负端。基极电流和集电极电流流入管子，发射极电流流出。">
      <g fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M40 150 V120 H84 M128 120 H180 M40 186 V216 H300 V138" />
        <path d="M180 110 L208 88 V76 M208 36 V20 H300 V102 M180 130 L208 152 V216" />
        <path d="M180 98 V142" stroke-width="4" />
        <rect x="84" y="111" width="44" height="18" /><rect x="199" y="36" width="18" height="40" />
        <circle cx="40" cy="168" r="18" /><circle cx="300" cy="120" r="18" />
        <path d="M35 161 H45 M40 156 V166 M35 176 H45 M295 113 H305 M300 108 V118 M295 128 H305" />
        <circle cx="208" cy="216" r="2.3" fill="currentColor" />
      </g>
      <path d="M203 148 L192.4 145.6 L198 138.2 Z" fill="currentColor" stroke="currentColor" />
      <g fill="none" stroke="var(--accent)" stroke-width="2">
        <path d="M138 108 H168 l-7 -4 M168 108 l-7 4" />
        <path d="M189 34 V68 l-4 -7 M189 68 l4 -7" />
        <path d="M222 168 V200 l-4 -7 M222 200 l4 -7" />
      </g>
      <g class="symbols" fill="currentColor" text-anchor="middle" font-size="17">
        <text x="106" y="101">R<tspan>B</tspan></text><text x="236" y="61">R<tspan>C</tspan></text>
        <text x="82" y="174">V<tspan>BB</tspan></text><text x="338" y="126">V<tspan>CC</tspan></text>
        <text x="168" y="139">B</text><text x="222" y="96">C</text><text x="222" y="155">E</text>
        <text x="252" y="96">+</text><text x="252" y="126">U<tspan>CE</tspan></text><text x="252" y="155">−</text>
        <g fill="var(--accent)">
          <text x="152" y="93">I<tspan>B</tspan></text><text x="171" y="56">I<tspan>C</tspan></text><text x="241" y="190">I<tspan>E</tspan></text>
        </g>
      </g>
    </svg>
    <figcaption>左边是基极回路，右边是集电极回路，两者共用发射极 E。沿 <MathFormula tex="R_C" /> 往下看，电源电压减去电阻压降就是管子两端的 <MathFormula tex="U_{CE}" />。</figcaption>
  </figure>
</template>

<style scoped>
.bjt-circuit { width: min(100%, 420px); }
.symbols { font-family: var(--latin); }
tspan { font-size: 12px; baseline-shift: sub; }
</style>
