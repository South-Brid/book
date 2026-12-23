<template>
  <figure class="schematic zener-curve">
    <svg viewBox="0 0 348 286" role="img"
      aria-label="稳压管反向特性示意图。横轴为反向电压大小，纵轴为反向电流大小。拐点后的曲线陡峭。工作点 Q 位于最低稳压电流与允许最大反向电流之间，电流变化时电压只改变少许。超过上限不能工作。">
      <rect x="58" y="34" width="270" height="32" fill="#fff0ed" />
      <rect x="58" y="66" width="270" height="144" fill="#edf4ff" />
      <path d="M54 66 H328 M54 210 H328" stroke="var(--axis)" stroke-dasharray="4 4" />
      <path d="M58 9 V253 H339 M54 17 58 9 62 17 M331 249 339 253 331 257"
        fill="none" stroke="var(--ink)" stroke-width="1.4" />
      <text x="69" y="21"><tspan class="symbol">I</tspan><tspan class="sub">Z</tspan>（mA）</text>
      <text x="338" y="275" text-anchor="end"><tspan class="symbol">U</tspan><tspan class="sub">KA</tspan>（V）</text>
      <g text-anchor="end">
        <text x="49" y="268">0</text>
        <text x="48" y="70"><tspan class="symbol">I</tspan><tspan class="sub">Zmax</tspan></text>
        <text x="48" y="214"><tspan class="symbol">I</tspan><tspan class="sub">Zmin</tspan></text>
      </g>

      <path d="M58 253 C95 249 161 253 182 237 Q193 228 197 210 L229 66"
        fill="none" stroke="#2164b4" stroke-width="3" />
      <path d="M229 66 236 34" stroke="#ae332a" stroke-width="3" stroke-dasharray="5 3" />
      <text x="77" y="55" fill="#a02b22">超限，禁止工作</text>
      <text x="77" y="91" fill="#185699">稳压区</text>
      <text x="77" y="230" fill="var(--muted)">电流不足</text>
      <path d="M186 233 210 230 H222" fill="none" stroke="var(--axis)" />
      <text x="229" y="235">拐点</text>

      <g fill="#2164b4">
        <circle cx="197" cy="210" r="4" />
        <circle cx="229" cy="66" r="4" />
      </g>
      <g fill="var(--accent)">
        <path d="M205 174 H221 V102" fill="none" stroke="var(--accent)" stroke-width="2" />
        <text x="230" y="143">Δ<tspan class="symbol">I</tspan><tspan class="sub">Z</tspan></text>
        <text x="207" y="194">Δ<tspan class="symbol">U</tspan><tspan class="sub">KA</tspan></text>
        <circle cx="213" cy="138" r="5.5" stroke="var(--surface)" stroke-width="1.6" />
        <text x="199" y="143" text-anchor="end">工作点 <tspan class="symbol">Q</tspan></text>
      </g>
    </svg>
    <figcaption>
      横轴和纵轴分别表示反向电压和反向电流的大小。沿蓝线向上看，从最低稳压电流 <MathFormula tex="I_{Z\mathrm{min}}" />
      到允许的最大反向电流 <MathFormula tex="I_{Z\mathrm{max}}" /> 是稳压工作范围。
      在 <MathFormula tex="Q" /> 点附近，橙色横边表示电压增量，竖边表示电流增量。
      动态电阻 <MathFormula tex="r_z\approx\frac{\Delta U_{KA}}{\Delta I_Z}" /> 越小，相同电流变化引起的电压变化越小。
    </figcaption>
  </figure>
</template>

<style scoped>
.zener-curve {
  padding: 12px clamp(6px, 2vw, 16px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.zener-curve svg { max-width: 410px; margin: auto; fill: currentColor; font-size: 15px; }
.symbol { font: italic 18px var(--latin); }
.sub { font: 13px var(--latin); baseline-shift: sub; }
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); }
</style>
