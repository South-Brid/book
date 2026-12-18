<script setup>
// One period, with the same 0.7 V model used in the Python exercise.
function wave(rectified) {
  return Array.from({ length: 361 }, (_, degree) => {
    const input = 2 * Math.sin(degree * Math.PI / 180)
    const v = rectified ? Math.max(0, input - 0.7) : input
    return [45 + degree * 0.75, 100 - v * 33].join(',')
  }).join(' ')
}
const input = wave(false)
const output = wave(true)
</script>

<template>
  <figure class="schematic waveform">
    <svg viewBox="0 0 355 208" role="img" aria-label="一个周期内，虚线输入正弦波峰值为 2 伏、谷值为负 2 伏。实线输出正峰值为 1.3 伏，负半周为零。">
      <path d="M45 34 H112.5 V100 M45 57.1 H112.5 M45 166 H247.5 V100" stroke="var(--axis)" fill="none" stroke-dasharray="3 4" />
      <path d="M45 180 V7 l-4 7 M45 7 l4 7 M40 100 H341 l-7 -4 M341 100 l-7 4" stroke="currentColor" fill="none" stroke-width="1.4" />
      <polyline :points="input" stroke="#2164b4" stroke-dasharray="6 3" />
      <polyline :points="output" stroke="var(--accent)" />
      <circle cx="112.5" cy="34" r="3.5" fill="#2164b4" />
      <circle cx="112.5" cy="57.1" r="3.5" fill="var(--accent)" />
      <g text-anchor="end">
        <text x="37" y="39">2</text><text x="37" y="62">1.3</text>
        <text x="37" y="105">0</text><text x="37" y="171">−2</text>
      </g>
      <text x="55" y="15">电压（V）</text>
      <text x="307" y="87">时间</text>
      <text x="127" y="29" fill="#2164b4">输入</text>
      <text x="114" y="81" text-anchor="middle" fill="var(--accent)">输出</text>
      <text x="111" y="197" text-anchor="middle">正半周</text>
      <text x="247" y="197" text-anchor="middle">负半周</text>
    </svg>
    <figcaption>跟着蓝色虚线读输入，再看同一时刻的实线输出。只有输入高于模型给定的压降时，电阻两端才有正电压。</figcaption>
  </figure>
</template>

<style scoped>
.waveform { max-width: 440px; padding: 8px; }
svg { font-size: 16px; fill: currentColor; }
polyline { fill: none; stroke-width: 3; }
</style>
