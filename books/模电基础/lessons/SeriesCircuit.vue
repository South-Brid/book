<template>
  <figure class="schematic series">
    <svg viewBox="0 0 310 155" role="img" aria-label="串联电路。电压源上端连二极管阳极 A，阴极 K 连电阻上端，电阻下端接回电源下端。电源和电阻的电压都按上端电位减下端电位定义。">
      <g fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M52 66 V36 H130 M158 36 H244 V64 M244 108 V138 H52 V106" />
        <circle cx="52" cy="86" r="20" />
        <path d="M46 78 H58 M52 72 V84 M46 95 H58" />
        <path d="M130 21 V51 L158 36 Z" fill="currentColor" />
        <path d="M158 19 V53" stroke-width="3.5" />
        <rect x="235" y="64" width="18" height="44" />
      </g>
      <path d="M66 25 H108 l-7 -4 M108 25 l-7 4" stroke="var(--accent)" stroke-width="2" fill="none" />
      <g font-size="16" text-anchor="middle" fill="currentColor">
        <text x="114" y="57">A</text><text x="174" y="57">K</text>
        <text x="145" y="14">D</text><text x="217" y="91">R</text>
        <text x="282" y="57">+</text><text x="282" y="126">−</text>
        <text x="87" y="13" fill="var(--accent)">I<tspan> D</tspan></text>
        <text x="15" y="90">U<tspan> S</tspan></text><text x="282" y="90">U<tspan> R</tspan></text>
      </g>
    </svg>
    <figcaption>电流参考方向从 A 指向 K。电源电压 <MathFormula tex="U_S" /> 和电阻电压 <MathFormula tex="U_R" /> 都取上端电位减下端电位。</figcaption>
  </figure>
</template>

<style scoped>
.series { max-width: 360px; }
.series svg { padding: 8px 0; font-family: var(--latin); }
tspan { font-size: 12px; baseline-shift: sub; }
</style>
