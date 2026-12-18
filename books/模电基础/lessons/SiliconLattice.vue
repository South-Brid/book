<script setup>
import { computed, useId } from 'vue'

const materials = {
  pure: {
    label: '本征硅', symbol: 'Si', atom: '硅原子',
    transfer: 'M272 104 Q273 76 261 65',
    detail: '硅有 4 个价电子。右侧共价键中的一个电子受热成为自由电子，原处留下一个空穴。',
  },
  donor: {
    label: '掺磷 · N 型', symbol: 'P⁺', atom: '固定的磷正离子',
    transfer: 'M147 105 Q187 51 231 56',
    detail: '磷有 5 个价电子。4 个参与成键，第 5 个容易成为自由电子，磷正离子留在原位。',
  },
  acceptor: {
    label: '掺硼 · P 型', symbol: 'B⁻', atom: '固定的硼负离子',
    transfer: 'M272 104 C267 39 184 39 175 105',
    detail: '硼有 3 个价电子。它接受右侧共价键中的一个电子，成为固定的硼负离子，原来的键中留下一个空穴。',
  },
}
const mode = defineModel({ type: String, required: true })
const material = computed(() => materials[mode.value])
const arrow = useId()
const neighbors = [[27, 122], [223, 122], [321, 122], [125, 26], [125, 218]]
</script>

<template>
  <figure class="lattice">
    <div class="materials" role="group" aria-label="选择硅晶体的掺杂情况">
      <button v-for="(item, key) in materials" :key="key" type="button"
        :aria-pressed="mode === key" @click="mode = key">{{ item.label }}</button>
    </div>

    <svg viewBox="0 0 348 244" role="img" :aria-label="material.label + '晶格局部示意图。' + material.detail">
      <defs>
        <marker :id="arrow" refX="8" refY="5" markerWidth="10" markerHeight="10"
          orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1 8 5 1 9" fill="none" stroke="var(--electron)" stroke-width="1.8" />
        </marker>
      </defs>

      <path d="M27 122 H321 M125 26 V218" fill="none" stroke="var(--line)" stroke-width="21" />
      <g fill="var(--electron)">
        <g v-for="x in [76, 174, 272]" :key="x">
          <circle :cx="x" cy="128" r="4" />
          <circle v-if="x === 272 && mode !== 'donor'" :cx="x" cy="116" r="5.5"
            fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5" />
          <circle v-else :cx="x" cy="116" r="4" />
        </g>
        <g v-for="y in [74, 170]" :key="y">
          <circle cx="119" :cy="y" r="4" />
          <circle cx="131" :cy="y" r="4" />
        </g>
      </g>

      <g v-for="[x, y] in neighbors" :key="x + '-' + y">
        <circle :cx="x" :cy="y" r="19" fill="var(--paper)" stroke="var(--axis)" />
        <text :x="x" :y="y + 6" font-size="17">Si</text>
      </g>
      <circle cx="125" cy="122" r="22" fill="var(--tint)" stroke="var(--accent)" stroke-width="1.5" />
      <text x="125" y="129" font-size="19" font-weight="600">{{ material.symbol }}</text>

      <path d="M54 73 76 91 V107 M109 140 54 161 V170" fill="none" stroke="var(--axis)" />
      <text x="54" y="65">共用电子对</text>
      <text x="54" y="190">{{ material.atom }}</text>
      <path :d="material.transfer" fill="none" stroke="var(--electron)" stroke-width="1.8"
        stroke-dasharray="4 4" :marker-end="'url(#' + arrow + ')'" />
      <text v-if="mode === 'acceptor'" x="215" y="41">硼接受电子</text>
      <g v-else>
        <circle cx="247" cy="56" r="11" fill="var(--electron)" />
        <path d="M242 56 H252" stroke="var(--surface)" stroke-width="2" />
        <text x="247" y="33">自由电子</text>
      </g>
      <g v-if="mode !== 'donor'">
        <path d="M280 116 288 125 V161" fill="none" stroke="var(--axis)" />
        <text x="288" y="181">空穴</text>
      </g>
    </svg>

    <figcaption>
      <strong aria-live="polite" aria-atomic="true">{{ material.detail }}</strong>
      沿虚线箭头看电子的转移方向，空心圆表示空穴。掺杂图只标出杂质电离产生的载流子。这里用平面图表示局部晶格，实际晶体中 4 个近邻位于四面体的顶点。
      <a v-if="mode === 'donor'" href="#n-type">读 N 型讲解</a>
      <a v-if="mode === 'acceptor'" href="#p-type">读 P 型讲解</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.lattice {
  --electron: #2164b4;
  scroll-margin-top: 60px;
  margin: 20px auto;
  padding: 16px clamp(6px, 2vw, 18px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.materials { display: flex; justify-content: center; gap: 6px; flex-wrap: wrap; }
button {
  min-height: 44px;
  padding: 4px clamp(6px, 2vw, 16px);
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
svg {
  display: block;
  width: min(100%, 420px);
  margin: 12px auto;
  font-size: 14px;
  text-anchor: middle;
  fill: var(--ink);
}
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
figcaption strong { display: block; margin-bottom: 4px; color: var(--deep); font-size: 15px; }
figcaption a { white-space: nowrap; }
</style>
