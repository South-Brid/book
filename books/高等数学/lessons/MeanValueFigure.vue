<script setup>
defineProps({ kind: { type: String, required: true } })

// 以角度为参数，同时保留两端的竖直切向。
const inverseCurve = cosine => Array.from({ length: 161 }, (_, i) => {
  const angle = (i / 160 - 0.5) * Math.PI
  const x = 140 + 96 * Math.sin(angle)
  const y = 181 - 144 * (cosine ? Math.PI / 2 - angle : angle) / Math.PI
  return (i ? 'L' : 'M') + x + ' ' + y
}).join('')
</script>

<template>
  <figure class="mean-figure">
    <template v-if="kind === 'corner'">
      <svg viewBox="0 0 280 178" role="img" aria-label="绝对值函数在负一到一上呈 V 形，经过原点，左右两条线段的斜率不同。">
        <path class="axes" d="M14 136H266l-6-4m6 4-6 4 M140 156V10l-4 6m4-6 4 6" />
        <path class="guide" d="M40 136V36H240V136" />
        <path class="curve" d="M40 36L140 136L240 36" />
        <g fill="var(--accent)"><circle cx="40" cy="36" r="4"/><circle cx="240" cy="36" r="4"/></g>
        <circle cx="140" cy="136" r="4" fill="var(--orange)" />
        <text x="270" y="154">x</text><text x="157" y="19">y</text>
        <text x="40" y="157">−1</text><text x="125" y="155">0</text>
        <text x="240" y="157">1</text><text x="126" y="30">1</text>
        <text x="202" y="25">y = |x|</text>
      </svg>
      <figcaption>沿 <MathFormula tex="y=|x|" /> 从左走到右，两条线段在原点相接。看橙色点两边，斜率由负变正，无法在这里确定唯一的切线。</figcaption>
    </template>
    <template v-else-if="kind === 'interval'">
      <svg viewBox="0 0 280 74" role="img" aria-label="数轴上从左到右依次是左端点零、内点 ξ 和右端点 x。">
        <path class="axes" d="M10 31H267l-7-4m7 4-7 4" />
        <path class="curve" d="M36 31H227" />
        <g fill="var(--accent)"><circle cx="36" cy="31" r="4.5"/><circle cx="227" cy="31" r="4.5"/></g>
        <circle cx="115" cy="31" r="5" fill="var(--orange)" />
        <text x="36" y="56">0</text><text x="115" y="56">ξ</text>
        <text x="227" y="56">x</text><text x="264" y="20">t</text>
      </svg>
      <figcaption>蓝线段是使用定理的闭区间 <MathFormula tex="[0,x]" />。橙点只表示 <MathFormula tex="0<\xi<x" />，它的确切位置还不知道。</figcaption>
    </template>
    <template v-else-if="kind === 'inverse'">
      <div class="legend">
        <span><MathFormula tex="y=\arcsin x" /></span>
        <span><MathFormula tex="y=\arccos x" /></span>
      </div>
      <svg viewBox="0 0 280 280" role="img" aria-label="反正弦曲线从负一处的负二分之π上升到一处的二分之π，反余弦曲线从π降到零。在零处两者分别取零和二分之π。">
        <path class="axes" d="M12 181H267l-6-4m6 4-6 4 M140 269V8l-4 6m4-6 4 6" />
        <path class="guide" d="M44 181V37H140 M108 109H236V181 M44 181V253H140" />
        <text x="268" y="203">x</text><text x="156" y="18">y</text>
        <text x="44" y="203">−1</text><text x="151" y="202">0</text><text x="236" y="203">1</text>
        <text x="124" y="30">π</text>
        <g v-for="y in [109, 253]" :key="y" :transform="'translate(94 '+y+')'">
          <text y="-4">π</text>
          <path class="fraction" d="M-8 0H8"/>
          <text y="16">2</text>
          <text v-if="y === 253" x="-16" y="5">−</text>
        </g>
        <path class="curve" :d="inverseCurve(false)" />
        <path class="curve other" :d="inverseCurve(true)" />
        <g fill="var(--accent)">
          <circle cx="44" cy="253" r="4"/><circle cx="140" cy="181" r="4"/><circle cx="236" cy="109" r="4"/>
        </g>
        <g fill="var(--orange)">
          <circle cx="44" cy="37" r="4"/><circle cx="140" cy="109" r="4"/><circle cx="236" cy="181" r="4"/>
        </g>
      </svg>
      <figcaption>先沿纵轴读出 <MathFormula tex="x=0" /> 时两条曲线的高度，再看 <MathFormula tex="x=-1" /> 和 <MathFormula tex="x=1" /> 处的实心点。左端蓝点在横轴下方，读数要带负号。</figcaption>
    </template>
  </figure>
</template>

<style scoped>
.mean-figure { --orange: #a84112; width: min(100%, 300px); padding: 10px; background: var(--surface); border-radius: 12px; margin: 1em auto; }
svg { display: block; width: 100%; }
text { fill: var(--ink); font-size: 17px; text-anchor: middle; paint-order: stroke; stroke: var(--surface); stroke-width: 3px; font-family: "Cambria Math", serif; }
path { fill: none; }
.axes, .guide { stroke: var(--axis); stroke-width: 1.5; }
.guide { stroke-dasharray: 4 4; stroke-width: 1.2; }
.fraction { stroke: var(--ink); stroke-width: 1.25; }
.curve { stroke: var(--accent); stroke-width: 3; }
.other { stroke: var(--orange); }
.legend { display: flex; justify-content: space-around; flex-wrap: wrap; gap: 5px; font-size: 15px; color: var(--accent); }
.legend > span + span { color: var(--orange); }
figcaption { margin: 4px; color: var(--muted); font-size: 14px; line-height: 1.7; }
</style>
