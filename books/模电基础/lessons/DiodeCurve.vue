<script setup>
import { computed, ref } from 'vue'

const regions = {
  breakdown: {
    label: '反向击穿', x: 36, y: 204, tx: 102, ty: 226, guide: 'M44 206 61 221 H67',
    detail: '沿曲线向左看，进入击穿区后，反向电压的绝对值稍有增加，反向电流的绝对值就会迅速增大。',
  },
  leakage: {
    label: '反向漏电', x: 115, y: 147, tx: 115, ty: 181, guide: 'M115 155 V165',
    detail: '击穿前，曲线贴近横轴下方。反向电流很小，近似分析时常把它看作零。',
  },
  zero: {
    label: '零偏', x: 190, y: 134, tx: 220, ty: 170, guide: 'M196 140 211 155',
    detail: '原点表示外加电压为零。在无光照的热平衡状态下，二极管的净电流为零。',
  },
  forward: {
    label: '正向导通', x: 280, y: 65, tx: 238, ty: 49, guide: 'M249 56 261 65 H272',
    detail: '沿曲线向右看，正向电流先缓慢增加，随后迅速上升。曲线连续变化，没有固定的开通门槛。',
  },
}
const selected = ref('forward')
const current = computed(() => regions[selected.value])
</script>

<template>
  <figure class="diode-curve">
    <div class="regions" role="group" aria-label="选择二极管的工作状态">
      <button v-for="(region, key) in regions" :key="key" type="button"
        :aria-pressed="selected === key" @click="selected = key">{{ region.label }}</button>
    </div>

    <svg viewBox="0 0 348 244" role="img"
      :aria-label="'硅二极管伏安特性示意图。横轴为电压，纵轴为电流。当前标出' + current.label + '。' + current.detail">
      <g stroke="var(--axis)" stroke-width="1.4" fill="none">
        <path d="M9 134 H338 M330 130 338 134 330 138 M190 232 V9 M186 17 190 9 194 17" />
        <path d="M48 130 V156" stroke-dasharray="4 3" />
      </g>
      <g class="axes">
        <text x="303" y="121">U<tspan>D</tspan></text>
        <text x="203" y="23">I<tspan>D</tspan></text>
        <text x="171" y="124">0</text>
        <text x="26" y="121">−U<tspan>BR</tspan></text>
      </g>

      <path d="M35 231 Q35 220 36 204 C38 175 40 163 48 156
        S81 147 115 147 C175 147 176 134.3 190 134
        C229 133.2 243 133 255 125 S275 95 280 65 Q283 45 286 15"
        fill="none" stroke="#2164b4" stroke-width="3" stroke-linecap="round" />

      <g v-for="(region, key) in regions" :key="key" class="region"
        :class="{ active: key === selected }" @click="selected = key">
        <path :d="region.guide" stroke="currentColor" fill="none" />
        <text :x="region.tx" :y="region.ty" text-anchor="middle" fill="currentColor">{{ region.label }}</text>
        <circle :cx="region.x" :cy="region.y" r="16" fill="transparent" />
      </g>
      <circle :cx="current.x" :cy="current.y" r="6.5" fill="var(--accent)"
        stroke="var(--surface)" stroke-width="2" pointer-events="none" />
    </svg>

    <figcaption>
      <strong aria-live="polite" aria-atomic="true">{{ current.label }}　{{ current.detail }}</strong>
      横轴是二极管电压 <MathFormula tex="U_D" />，纵轴是电流 <MathFormula tex="I_D" />。
      <MathFormula tex="U_{\mathrm{BR}}" /> 表示击穿电压的大小，图上对应负电压。
      这是定性示意图，正向和反向的刻度比例不同，反向漏电流已放大。
    </figcaption>
  </figure>
</template>

<style scoped>
.diode-curve {
  margin: 20px auto;
  padding: 16px clamp(6px, 2vw, 18px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.regions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  max-width: 440px;
  margin: auto;
}
button {
  min-height: 44px;
  padding: 4px 2px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}
button:hover { background: var(--tint); }
button[aria-pressed="true"] {
  color: var(--surface);
  background: var(--accent);
  border-color: var(--accent);
  font-weight: 700;
}
svg { display: block; width: min(100%, 440px); margin: 12px auto; font-size: 14px; fill: var(--ink); }
.axes { font: italic 18px var(--latin); }
.axes tspan { font-size: 13px; baseline-shift: sub; font-style: normal; }
.region { color: var(--muted); cursor: pointer; }
.region:hover, .region.active { color: var(--accent); font-weight: 700; }
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
figcaption strong { display: block; margin-bottom: 4px; color: var(--deep); font-size: 15px; }
</style>
