<script setup>
import { computed, ref } from 'vue'

const steps = [
  { key: 'emit', label: '发射', note: '发射结正偏，发射区的大量自由电子越过势垒进入基区。' },
  { key: 'recombine', label: '复合', note: '基区很薄，空穴又少，只有一小部分电子在这里与空穴复合。基极不断补充空穴，形成基极电流的主要部分。' },
  { key: 'collect', label: '收集', note: '其余电子扩散到集电结边缘，被反偏集电结的强电场扫入集电区，形成集电极电流的主要部分。' },
  { key: 'leak', label: '漏电', note: '集电区的少子空穴也会漂移到基区，形成很小的反向饱和电流。它与发射区送来多少电子无关。' },
]
const index = ref(0)
const step = computed(() => steps[index.value])
const dim = (...keys) => ({ dim: !keys.includes(step.value.key) })
const rows = [88, 103, 118, 133]
</script>

<template>
  <figure class="transport">
    <div class="options" role="group" aria-label="选择载流子运动过程">
      <button v-for="(s, i) in steps" :key="s.key" type="button" :aria-pressed="index === i" @click="index = i">{{ s.label }}</button>
    </div>
    <svg viewBox="0 0 360 240" role="img"
      :aria-label="'NPN 三极管从左到右为发射区、基区、集电区。' + step.note + '外部电流从基极和集电极流入，从发射极流出。'">
      <rect x="10" y="48" width="110" height="136" fill="#edf4ff" />
      <rect x="120" y="48" width="54" height="136" fill="var(--tint)" />
      <rect x="174" y="48" width="176" height="136" fill="#edf4ff" />
      <path d="M120 30 V184 M174 30 V184" stroke="var(--axis)" stroke-dasharray="3 4" />
      <text x="80" y="24">发射结正偏</text><text x="214" y="24">集电结反偏</text>
      <g class="region">
        <text x="65" y="68">发射区 N⁺</text><text x="147" y="68">基区 P</text><text x="262" y="68">集电区 N</text>
      </g>

      <g stroke="var(--electron)">
        <g v-for="y in rows" :key="y">
          <g :class="dim('emit')">
            <circle cx="30" :cy="y" r="4.5" fill="var(--electron)" />
            <path :d="`M40 ${y} H134 m-6 -4 l6 4 l-6 4`" />
          </g>
          <path :class="dim('collect')" :d="`M142 ${y} H320 m-6 -4 l6 4 l-6 4`" />
        </g>
        <g :class="dim('emit', 'recombine')">
          <circle cx="30" cy="150" r="4.5" fill="var(--electron)" />
          <path d="M40 150 H134 m-6 -4 l6 4 l-6 4" />
        </g>
      </g>
      <circle :class="dim('recombine')" cx="146" cy="150" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2" />
      <g :class="dim('leak')" stroke="var(--accent)">
        <circle cx="300" cy="170" r="5" fill="var(--surface)" stroke-width="2" />
        <path stroke-dasharray="5 4" d="M290 170 H152" /><path d="M158 166 l-6 4 l6 4" />
      </g>

      <g stroke="var(--ink)">
        <path d="M65 184 V226 M147 184 V226 M262 184 V226" />
        <path d="M60 206 l5 8 l5 -8 M142 208 l5 -8 l5 8 M257 208 l5 -8 l5 8" />
      </g>
      <g class="current">
        <text x="87" y="213">I<tspan>E</tspan></text><text x="169" y="213">I<tspan>B</tspan></text><text x="284" y="213">I<tspan>C</tspan></text>
        <text x="48" y="232">E</text><text x="130" y="232">B</text><text x="245" y="232">C</text>
      </g>
    </svg>
    <div class="legend"><span><i class="electron"></i>自由电子</span><span><i></i>空穴</span></div>
    <figcaption><strong aria-live="polite" aria-atomic="true">{{ step.note }}</strong>从左往右看蓝色电子流，大部分穿过基区，少量停在基区。下方黑色箭头是常规电流，与电子运动方向相反。线条数量只示意多少，不代表实际比例。</figcaption>
  </figure>
</template>

<style scoped>
.transport { --electron: #2164b4; margin: 20px auto; padding: 16px clamp(6px, 2vw, 18px); border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
.options, .legend { display: flex; justify-content: center; flex-wrap: wrap; gap: 6px 14px; }
.options { gap: 6px; }
button { min-height: 44px; padding: 4px clamp(8px, 2vw, 18px); border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--ink); font: inherit; font-size: 14px; cursor: pointer; }
button:hover { background: var(--tint); }
button[aria-pressed="true"] { color: var(--surface); background: var(--accent); border-color: var(--accent); font-weight: 700; }
svg { display: block; width: min(100%, 500px); margin: 14px auto 8px; text-anchor: middle; fill: var(--ink); font-size: 14px; }
path { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.region { font-weight: 700; font-size: 13px; }
.dim { opacity: .22; }
.current { font: 17px var(--latin); }
tspan { font-size: 13px; baseline-shift: sub; }
.legend { margin-bottom: 12px; font-size: 14px; }
.legend span { display: flex; align-items: center; gap: 5px; }
i { width: 11px; height: 11px; border: 2px solid var(--accent); border-radius: 50%; }
i.electron { border-color: var(--electron); background: var(--electron); }
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
figcaption strong { display: block; margin-bottom: 4px; color: var(--deep); font-size: 15px; }
</style>
