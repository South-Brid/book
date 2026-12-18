<script setup>
import { computed, ref } from 'vue'

defineProps({ interactive: Boolean })

// 每一步代表原边长的百分之一。按整数计算读数，消除浮点尾差。
const step = ref(20)
const strip = computed(() => step.value * 1.6)
const area = n => String(n / 10000)
</script>

<template>
  <figure class="sheet-growth" :class="{ interactive }">
    <template v-if="!interactive">
      <div class="before-after">
        <div>
          <svg viewBox="0 0 120 108" role="img" aria-label="温度改变前，正方形边长为 x₀">
            <rect x="20" y="24" width="80" height="80" />
          </svg>
          原边长 <MathFormula tex="x_0" />
        </div>
        <div>
          <svg viewBox="0 0 120 108" role="img" aria-label="温度改变后，正方形边长为 x₀ 加 Δx">
            <rect x="12" y="8" width="96" height="96" />
          </svg>
          新边长 <MathFormula tex="x_0+\Delta x" />
        </div>
      </div>
      <figcaption>图 2-5 · 正方形金属薄片。左右两图依次表示变化前后，图中按边长增加的情形示意。</figcaption>
    </template>
    <template v-else>
      <strong>补充图解 · 看右上角有多大</strong>
      <svg class="diagram" viewBox="0 0 312 268" role="img" aria-label="原正方形上方和右侧各添一个长条，右上角另添一个小正方形。">
        <rect x="54" y="86" width="160" height="160" fill="var(--tint)" stroke="var(--accent)" stroke-width="1.5"/>
        <g fill="#abebdc" stroke="#087268" stroke-width="1.2">
          <rect x="54" :y="86-strip" width="160" :height="strip"/>
          <rect x="214" y="86" :width="strip" height="160"/>
        </g>
        <rect x="214" :y="86-strip" :width="strip" :height="strip" fill="#ffc277" stroke="#af4c0e" stroke-width="1.3"/>
        <path :d="'M214 ' + (86-strip) + 'L199 15H168'" fill="none" stroke="#af4c0e" stroke-width="1.4"/>
        <g text-anchor="middle" font-size="17" font-style="italic" fill="var(--ink)">
          <text x="134" y="172">x₀²</text>
          <text x="134" y="263">x₀</text><text x="34" y="172">x₀</text>
          <text x="30" :y="92-strip/2">Δx</text><text :x="Math.max(226,214+strip/2)" y="263">Δx</text>
          <text x="136" y="20" fill="#973d09">(Δx)²</text>
        </g>
      </svg>
      <div class="control">
        <label>取 <MathFormula tex="x_0=1" />，调节 <MathFormula tex="\Delta x" />
          <input v-model.number="step" type="range" min="1" max="40" :aria-valuetext="String(step / 100)" />
        </label>
        <MathFormula :tex="'\\Delta x=' + step / 100" />
      </div>
      <div class="readout" aria-live="polite" aria-atomic="true">
        <div>两个长条 <MathFormula :tex="'2x_0\\Delta x=' + area(200 * step)" /></div>
        <div>右上小块 <MathFormula :tex="'(\\Delta x)^2=' + area(step * step)" /></div>
        <div>实际增加 <MathFormula :tex="'\\Delta S=' + area(200 * step + step * step)" /></div>
      </div>
      <figcaption>把边长增量调到原来的一半，绿色长条的总面积也减半，橙色小块的面积只剩原来的 <MathFormula tex="\frac14" />。这就是小块越来越容易忽略的原因。</figcaption>
    </template>
  </figure>
</template>

<style scoped>
.sheet-growth { width: min(100%, 350px); margin: 1rem auto; font-size: 14px; }
.before-after { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: center; }
.before-after svg { display: block; margin: auto auto 6px; width: min(100%, 120px); fill: var(--tint); stroke: var(--accent); stroke-width: 1.6; }
figcaption { color: var(--muted); line-height: 1.65; margin-top: 10px; }
.interactive { width: min(100%, 410px); padding: 14px; }
.diagram { display: block; width: min(100%, 312px); margin: 10px auto; }
.control { display: flex; align-items: flex-end; gap: 8px; }
.control > span { min-width: 90px; line-height: 30px; text-align: right; font-size: 16px; }
label { flex: 1; min-width: 0; }
input { display: block; width: 100%; height: 30px; margin: 0; accent-color: var(--accent); cursor: pointer; }
.readout { margin-top: 6px; padding: 8px 12px; border-radius: 8px; background: var(--panel); }
.readout > div { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 2px 6px; }
.readout > div:first-child { color: #06675d; }
.readout > div:nth-child(2) { color: #973d09; }
.readout > div:last-child { padding-top: 4px; margin-top: 4px; border-top: 1px solid var(--line); }
.readout span { font-size: 16px; }
@media (max-width: 420px) {
  .interactive { padding: 9px; }
  .readout { padding-inline: 6px; }
  .readout span { font-size: 15px; }
}
</style>
