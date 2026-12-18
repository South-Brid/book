<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ view: { type: String, default: 'formation' } })
const equilibrium = {
  layers: 3, current: '扩散电流与漂移电流大小相等、方向相反，净电流为零。',
}
const views = {
  formation: [
    { label: '多子扩散', layers: 0, current: '交界处的空穴向右扩散，电子向左扩散，两者产生的扩散电流都向右。' },
    { label: '耗尽层形成', layers: 2, dominant: 'diffusion', current: '交界处留下固定离子。内电场从 N 区指向 P 区，向左的漂移电流逐渐增大。' },
    { label: '动态平衡', ...equilibrium },
  ],
  bias: [
    { label: '零偏', ...equilibrium },
    { label: '正偏', layers: 1, dominant: 'diffusion', p: '接正极', n: '接负极', current: '耗尽层变窄，扩散占优势。正向电流从 P 区流向 N 区。' },
    { label: '反偏', layers: 4, dominant: 'drift', p: '接负极', n: '接正极', current: '耗尽层变宽，少子漂移占优势。击穿前，微小的反向电流从 N 区流向 P 区。' },
  ],
}
const index = ref(0)
const step = computed(() => views[props.view][index.value])
// For equal doping on both sides, the depletion region extends equally far into P and N.
const halfWidth = computed(() => step.value.layers * 20)
</script>

<template>
  <figure class="junction">
    <div class="options" role="group" :aria-label="view === 'bias' ? '选择偏置方式' : '选择 PN 结形成阶段'">
      <button v-for="(item, i) in views[view]" :key="item.label" type="button"
        :aria-pressed="index === i" @click="index = i">{{ item.label }}</button>
    </div>

    <svg viewBox="0 0 360 230" role="img"
      :aria-label="step.label + '。左侧为 P 区' + (step.p || '') + '，右侧为 N 区' + (step.n || '') + '。'
        + (halfWidth ? '耗尽层左侧为负离子，右侧为正离子，内电场向左。' : '') + step.current">
      <text x="52" y="24" class="side">P 区{{ step.p ? ' ' + step.p : '' }}</text>
      <text x="308" y="24" class="side">N 区{{ step.n ? ' ' + step.n : '' }}</text>
      <g v-if="halfWidth">
        <text x="180" y="15" fill="var(--field)">内电场</text>
        <path d="M221 25 H139 l7 -5 M139 25 l7 5" stroke="var(--field)" />
      </g>
      <text v-else x="180" y="24">交界面</text>

      <rect x="6" y="38" width="174" height="154" fill="var(--tint)" />
      <rect x="180" y="38" width="174" height="154" fill="#edf4ff" />
      <rect v-if="halfWidth" :x="180 - halfWidth" y="38" :width="2 * halfWidth" height="154"
        fill="var(--grid)" />
      <path d="M180 38 V192" stroke="var(--axis)" stroke-dasharray="3 5" stroke-width="1" />

      <g v-for="y in [54, 176]" :key="y" :transform="'translate(180 ' + y + ')'">
        <g v-for="i in 8" :key="i">
          <g v-if="i <= step.layers">
            <g v-for="side in [-1, 1]" :key="side" :transform="'translate(' + side * (20 * i - 10) + ' 0)'">
              <rect x="-8" y="-8" width="16" height="16" rx="2" fill="var(--surface)" stroke="var(--ink)" />
              <path d="M-4 0 H4" stroke="var(--ink)" />
              <path v-if="side === 1" d="M0 -4 V4" stroke="var(--ink)" />
            </g>
          </g>
          <g v-else>
            <circle :cx="10 - 20 * i" cy="0" r="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2" />
            <circle :cx="20 * i - 10" cy="0" r="5" fill="var(--electron)" />
          </g>
        </g>
      </g>

      <g v-for="(kind, k) in (halfWidth ? ['diffusion', 'drift'] : ['diffusion'])" :key="kind"
        :transform="'translate(180 ' + (halfWidth ? 78 + 51 * k : 103) + ')'"
        :class="{ secondary: step.dominant && step.dominant !== kind }">
        <text x="-132" y="5">空穴{{ k ? '漂移' : '扩散' }}</text>
        <text x="132" y="28">电子{{ k ? '漂移' : '扩散' }}</text>
        <g :transform="k ? 'scale(-1 1)' : undefined">
          <path class="shaft" d="M-90 0 H90" stroke="var(--accent)" />
          <path d="M83 -5 L90 0 83 5" stroke="var(--accent)" />
          <path class="shaft" d="M90 23 H-90" stroke="var(--electron)" />
          <path d="M-83 18 L-90 23 -83 28" stroke="var(--electron)" />
        </g>
      </g>
      <g v-if="halfWidth">
        <path :d="'M' + (180 - halfWidth) + ' 195 v7 h' + (2 * halfWidth) + ' v-7'"
          stroke="var(--muted)" stroke-width="1.5" />
        <text x="180" y="222">耗尽层</text>
      </g>
      <text v-else x="180" y="222">扩散开始时</text>
    </svg>

    <div class="legend">
      <div>
        <span><i class="hole"></i>空穴</span>
        <span><i class="electron"></i>电子</span>
      </div>
      <div v-if="halfWidth">
        <span><i>−</i>固定受主负离子</span>
        <span><i>+</i>固定施主正离子</span>
      </div>
    </div>
    <figcaption>
      <strong aria-live="polite" aria-atomic="true">{{ step.current }}</strong>
      橙、蓝箭头分别表示空穴和电子的运动方向。<template v-if="step.dominant">虚线箭头表示较弱的过程。</template>常规电流与空穴同向，与电子反向。图示两侧掺杂浓度相同，宽度仅作比较。
    </figcaption>
  </figure>
</template>

<style scoped>
.junction {
  --electron: #2164b4;
  --field: #006653;
  margin: 20px auto;
  padding: 16px clamp(6px, 2vw, 18px);
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}
.options, .legend, .legend div { display: flex; justify-content: center; flex-wrap: wrap; gap: 6px; }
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
button[aria-pressed="true"] { color: var(--surface); background: var(--accent); border-color: var(--accent); font-weight: 700; }
svg { display: block; width: min(100%, 480px); margin: 14px auto 8px; text-anchor: middle; fill: var(--ink); font-size: 15px; }
.side { font-weight: 700; }
path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
path:not([stroke-width]) { stroke-width: 2.2; }
.secondary .shaft { stroke-width: 1.4; stroke-dasharray: 4 4; }
.legend, .legend div { gap: 4px 14px; }
.legend { margin: 0 auto 12px; font-size: 14px; }
.legend span { display: flex; gap: 5px; align-items: center; }
i {
  display: grid;
  place-content: center;
  width: 15px;
  height: 15px;
  border: 1px solid var(--ink);
  border-radius: 2px;
  font: 700 14px/1 sans-serif;
}
.hole, .electron { width: 11px; height: 11px; border-radius: 50%; }
.hole { border: 2px solid var(--accent); }
.electron { border: none; background: var(--electron); }
figcaption { padding: 10px 6px 0; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
figcaption strong { display: block; margin-bottom: 4px; color: var(--deep); font-size: 15px; }
</style>
