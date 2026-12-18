<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { trace } from './signal.js'

const frequency = ref(1000)
const wavelength = computed(() => 1500 / frequency.value)
const periodMs = computed(() => 1000 / frequency.value)
const playing = ref(false)
const cycle = ref(0)
const turn = 2 * Math.PI

// A right-going plane wave. At the hydrophone x = 4 m, cycle = 0 is a pressure maximum.
const listenX = 322
const pixelsPerMetre = 72
const span = computed(() => pixelsPerMetre * wavelength.value)
function column(x) {
  const phase = turn * (cycle.value + (listenX - x) / span.value)
  // Exaggerated longitudinal motion. The compression is largest where pressure is highest.
  return { x: x + 0.085 * span.value * Math.sin(phase), opacity: 0.64 + 0.36 * Math.cos(phase) }
}
const columns = computed(() => Array.from({ length: 79 }, (_, i) => column(4 + 5 * i)))
const focus = computed(() => column(124))
const recording = computed(() => Array.from({ length: 145 }, (_, i) =>
  Math.cos(turn * (cycle.value + (i - 144) / 72 / periodMs.value))
))
const current = computed(() => recording.value.at(-1))

let frame, last
function tick(now) {
  // Two real seconds per simulated millisecond, regardless of frequency.
  cycle.value = (cycle.value + Math.max(0, now - last) / 2000 / periodMs.value) % 1
  last = now
  frame = requestAnimationFrame(tick)
}
function pause() {
  cancelAnimationFrame(frame)
  playing.value = false
}
function play() {
  playing.value = true
  last = performance.now()
  frame = requestAnimationFrame(tick)
}
function step() {
  pause()
  cycle.value = (cycle.value + 0.25) % 1
}
function reset() {
  pause()
  cycle.value = 0
  frequency.value = 1000
}
onBeforeUnmount(pause)
</script>

<template>
  <figure class="lab pressure-wave">
    <div class="lab-header">
      <strong>一边看水，一边看记录</strong>
      <small>均匀水中 · 慢放 2 000 倍</small>
    </div>
    <svg viewBox="0 0 374 307" role="img"
      :aria-label="'水粒子左右往返，声波向右传播。水听器记录到频率为' + frequency + '赫兹、峰值为一帕的正弦波。'">
      <defs>
        <linearGradient id="pressure-water" x2="0" y2="1">
          <stop stop-color="#087984" />
          <stop offset="1" stop-color="#07344a" />
        </linearGradient>
        <clipPath id="pressure-field"><rect x="14" y="31" width="345" height="95" rx="10" /></clipPath>
        <path id="pressure-column" d="M0 44h.01 M0 56h.01 M0 68h.01 M0 80h.01 M0 92h.01 M0 104h.01 M0 116h.01"
          stroke="#d6fffa" stroke-width="2.7" stroke-linecap="round" />
      </defs>
      <g fill="currentColor" text-anchor="middle">
        <text x="124" y="19" fill="var(--copper)">一小团水</text>
        <text x="224" y="19">声波</text>
        <path d="M245 13 H280 m-7 -5 7 5 -7 5" stroke="var(--accent)" stroke-width="2" fill="none" />
        <text x="322" y="19">水听器</text>
      </g>
      <g clip-path="url(#pressure-field)">
        <rect x="14" y="31" width="345" height="95" fill="url(#pressure-water)" />
        <use v-for="(point, i) in columns" :key="i" href="#pressure-column" :x="point.x" :opacity="point.opacity" />
        <path d="M124 31 V126" stroke="#ffc688" stroke-dasharray="3 4" />
        <circle :cx="focus.x" cy="80" r="6" stroke="white" stroke-width="1.6" fill="#ff863e" />
        <path :d="'M' + (listenX - span) + ' 84 V126 M322 84 V126'" stroke="white" stroke-dasharray="3 3" />
      </g>
      <path d="M322 24 V58" stroke="var(--deep)" stroke-width="3" />
      <rect x="315" y="54" width="14" height="30" rx="6" fill="#06283c" stroke="white" stroke-width="1.6" />
      <path d="M317 62 H327 M317 67 H327" stroke="#99cdd0" stroke-width="2" />
      <circle cx="322" cy="78" r="3" fill="#ffb271" />
      <!-- Two positions one wavelength apart always compress and expand together. -->
      <path :d="'M' + (listenX - span) + ' 131 v11 m0 -5 H322 m0 -6 v11'" fill="none" stroke="var(--accent)" stroke-width="1.5" />
      <text :x="listenX - span / 2" y="158" text-anchor="middle" fill="var(--accent)">一个波长</text>
      <path d="M322 143 V279" stroke="var(--sea-line)" stroke-dasharray="4 3" />
      <g fill="currentColor">
        <text x="34" y="184">声压（Pa）</text>
        <text x="322" y="184" text-anchor="end" font-weight="700" fill="var(--copper)">
          {{ (Math.round(current * 100) / 100).toFixed(2) }} Pa
        </text>
        <path d="M34 202 H322 M34 278 H322 M106 202 V278 M178 202 V278 M250 202 V278" stroke="var(--grid)" />
        <path d="M34 202 V278 M34 240 H322" stroke="var(--axis)" />
        <g text-anchor="end">
          <text x="28" y="207">+1</text>
          <text x="28" y="245">0</text>
          <text x="28" y="283">−1</text>
        </g>
        <text x="34" y="300">2 ms 前</text>
        <text x="178" y="300" text-anchor="middle">1 ms 前</text>
        <text x="322" y="300" text-anchor="middle">现在</text>
      </g>
      <path :d="trace(recording, 34, 240, 288, 38)" stroke="var(--accent)" stroke-width="2.4" fill="none" />
      <circle cx="322" :cy="240 - 38 * current" r="5.2" stroke="white" stroke-width="1.5" fill="var(--copper)" />
    </svg>
    <div class="controls">
      <button type="button" class="primary" @click="playing ? pause() : play()">{{ playing ? '暂停' : '播放' }}</button>
      <button type="button" @click="step">走四分之一周期</button>
      <button type="button" @click="reset">复位</button>
      <label class="slider">
        <span>频率 <MathFormula :tex="frequency + '\\,\\mathrm{Hz}'" /></span>
        <input v-model.number="frequency" type="range" min="500" max="2000" step="100"
          aria-label="声波频率" :aria-valuetext="frequency + ' 赫兹'" />
      </label>
    </div>
    <div class="metrics">
      <div><small>声速</small><MathFormula tex="1\,500\,\mathrm{m/s}" /></div>
      <div><small>周期</small><MathFormula :tex="periodMs.toFixed(2) + '\\,\\mathrm{ms}'" /></div>
      <div><small>波长</small><MathFormula :tex="wavelength.toFixed(2) + '\\,\\mathrm{m}'" /></div>
    </div>
    <figcaption>先看上图。橙点只在虚线附近左右摆动，密集的亮带却一路向右。再看下图，亮带中心每经过一次水听器，右端的记录点就到达一次波峰。水粒子的位移已放大，调频后显示新频率下的稳定波形。</figcaption>
  </figure>
</template>

<style scoped>
.pressure-wave svg { max-width: 484px; font-size: 15px; }
.pressure-wave .controls button { padding-inline: .7rem; }
.pressure-wave .slider span { min-width: 7.25em; }
</style>
