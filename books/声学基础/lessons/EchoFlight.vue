<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const distance = ref(75)
const speed = 1500
const sampleRate = 48000
const slowFactor = 50
const oneWayMs = computed(() => Math.round(1000 * distance.value / speed))
const roundTripMs = computed(() => 2 * oneWayMs.value)
const intervals = computed(() => roundTripMs.value * sampleRate / 1000)
const elapsed = ref(0)
const playing = ref(false)
const finished = computed(() => elapsed.value >= roundTripMs.value)
const returning = computed(() => elapsed.value >= oneWayMs.value)
const phase = computed(() => {
  if (finished.value) return '收到回波'
  if (!elapsed.value) return '发射脉冲'
  if (elapsed.value === oneWayMs.value) return '水底反射'
  return returning.value ? '返回探头' : '向下传播'
})

// Anchor the scene to metres and keep the three event labels evenly spaced.
const bottom = computed(() => 70 + 1.4 * distance.value)
const progress = computed(() => elapsed.value / roundTripMs.value)
const pulseY = computed(() => 70 + (bottom.value - 70) * (1 - Math.abs(1 - 2 * progress.value)))
const markers = computed(() => [
  { label: '探头发射', time: 0 },
  { label: '到达水底', time: oneWayMs.value },
  { label: '探头接收', time: roundTripMs.value },
])

let frame
let previous
function pause() {
  cancelAnimationFrame(frame)
  playing.value = false
}
function tick(now) {
  const next = elapsed.value + (now - previous) / slowFactor
  previous = now
  elapsed.value = Math.min(next, roundTripMs.value)
  if (finished.value) pause()
  else frame = requestAnimationFrame(tick)
}
function play(restart = false) {
  pause()
  if (restart || finished.value) elapsed.value = 0
  playing.value = true
  previous = performance.now()
  frame = requestAnimationFrame(tick)
}
function seek(ms) {
  pause()
  elapsed.value = ms
}
function changeDistance(metres) {
  const fraction = progress.value
  distance.value = metres
  elapsed.value = fraction * roundTripMs.value
}
onBeforeUnmount(pause)
</script>

<template>
  <figure class="lab echo-flight">
    <svg viewBox="0 0 370 284" role="img"
      :aria-label="`探头距水底${distance}米，脉冲在${oneWayMs}毫秒时到达水底，${roundTripMs}毫秒时回到探头。`">
      <defs>
        <linearGradient id="echo-water" x2="0" y2="1">
          <stop stop-color="#138488" />
          <stop offset="1" stop-color="#06364e" />
        </linearGradient>
        <clipPath id="echo-scene"><rect width="236" height="284" rx="12" /></clipPath>
        <clipPath id="echo-path"><rect y="70" width="236" :height="bottom - 70" /></clipPath>
      </defs>
      <g clip-path="url(#echo-scene)">
        <rect width="236" height="284" fill="#dcf2f6" />
        <circle cx="202" cy="24" r="12" fill="#ffcc83" />
        <path d="M9 26 Q13 18 20 20 Q27 5 40 20 Q52 20 54 26Z" fill="white" />
        <rect y="48" width="236" height="236" fill="url(#echo-water)" />
        <path d="M0 48 H54 L7 177 H0 M72 48 H91 L35 218 H17 M175 48 H215 L155 217 H130"
          fill="#acfcfa" opacity=".09" />
        <path d="M0 48 Q12 43 24 48 T48 48 T72 48 T96 48 T120 48 T144 48 T168 48 T192 48 T216 48 T240 48"
          fill="none" stroke="#b1eaee" stroke-width="4" />
        <!-- The transducer stays at the same point on the hull throughout the trip. -->
        <path d="M112 36 V9 M105 16 H119" stroke="#134960" stroke-width="2" />
        <path d="M113 9 l16 4 -16 3Z" fill="#da5d22" />
        <path d="M87 42 V33 H101 V22 H136 L144 42Z" fill="#fff" stroke="#134960" stroke-width="2" />
        <path d="M107 28 H118 M122 28 H132" stroke="#21949a" stroke-width="6" />
        <path d="M68 39 H148 L178 34 L157 57 H80Z" fill="#08374b" />
        <path d="M76 49 H163 L158 55 H80Z" fill="#ed8248" />
        <rect x="108" y="56" width="20" height="13" rx="3" fill="#052637" />
        <path d="M110 69 H126" stroke="#f3fcff" stroke-width="3" />
        <text x="156" y="78" fill="white">探头</text>

        <g :transform="`translate(0 ${bottom})`">
          <rect width="236" height="185" fill="#805643" />
          <path d="M0 0 H236 V17 Q197 10 177 18 T111 13 T52 19 T0 14Z" fill="#d69a64" />
          <path d="M0 0 H236" stroke="#ffe1ab" stroke-width="3" />
          <path d="M-5 55 Q19 35 74 57 T161 54 T251 58 M-6 124 Q23 105 74 128 T175 120 T251 121"
            stroke="#9e7051" stroke-width="12" fill="none" />
          <path d="M27 7 h13 m43 1 h8 m83 -1 h12 m23 2 h8" stroke="#926447" stroke-width="3" stroke-linecap="round" />
          <text x="118" y="36" text-anchor="middle" fill="white">水底</text>
        </g>
        <path :d="`M24 70 H14 V${bottom} H24`" stroke="#c2f6f2" fill="none" stroke-width="1.5" />
        <text x="25" :y="(70 + bottom) / 2 + 5" fill="white" font-weight="600">{{ distance }} m</text>
        <path :d="`M118 70 V${bottom}`" stroke="#b5e7e7" stroke-dasharray="4 5" />
        <g clip-path="url(#echo-path)">
          <g :transform="`translate(118 ${pulseY}) scale(1 ${returning ? -1 : 1})`"
            :stroke="returning ? '#ffbd73' : '#a6fff2'" fill="none" stroke-width="3" stroke-linecap="round">
            <path v-for="i in 3" :key="i" :opacity="1 - (i - 1) * .27"
              :d="`M-26 ${-5 - (i - 1) * 7} q26 10 52 0`" />
          </g>
        </g>
        <circle v-if="elapsed === oneWayMs || finished || !elapsed" cx="118" :cy="pulseY"
          r="13" fill="none" stroke="white" stroke-width="1.5" opacity=".75" />
        <circle cx="118" :cy="pulseY" r="9" :fill="returning ? '#ffaf59' : '#49f0de'" opacity=".38" />
        <circle cx="118" :cy="pulseY" r="4.5" :fill="returning ? '#ed772b' : '#3be1cc'" stroke="white" stroke-width="2" />
      </g>
      <!-- The vertical timeline spans the selected round trip. -->
      <path d="M262 37 V233" stroke="#ccdadd" stroke-width="3" />
      <path :d="`M262 37 V${37 + progress * 196}`" stroke="var(--accent)" stroke-width="3" />
      <g v-for="(event, i) in markers" :key="event.label" :transform="`translate(262 ${37 + i * 98})`">
        <circle r="5" stroke-width="2" :stroke="elapsed >= event.time ? 'var(--accent)' : '#99a9b2'"
          :fill="elapsed >= event.time ? 'var(--accent)' : 'white'" />
        <text x="16" y="-3" fill="var(--deep)">{{ event.label }}</text>
        <text x="16" y="21" font-size="19" fill="var(--accent)" font-weight="700">{{ event.time }} ms</text>
      </g>
      <circle cx="262" :cy="37 + progress * 196" r="7.5" fill="#dc6526" stroke="white" stroke-width="2" />
    </svg>
    <div class="controls echo-sliders">
      <label>
        <span>探头到水底 <b>{{ distance }} m</b></span>
        <input type="range" min="30" max="120" step="3" :value="distance"
          :aria-valuetext="distance + ' 米'" @input="changeDistance($event.target.valueAsNumber)" />
      </label>
      <label>
        <span>{{ phase }} <b>{{ elapsed.toFixed(1) }} ms</b></span>
        <input type="range" min="0" :max="roundTripMs" step="1" :value="elapsed"
          aria-label="慢放进度" :aria-valuetext="elapsed.toFixed(1) + ' 毫秒'" @input="seek($event.target.valueAsNumber)" />
      </label>
    </div>
    <div class="controls">
      <button type="button" class="primary" @click="playing ? pause() : play()">
        {{ playing ? '暂停' : elapsed && !finished ? '继续' : '播放' }}
      </button>
      <button type="button" @click="seek(oneWayMs)">停在水底</button>
      <button type="button" @click="play(true)">重播</button>
    </div>
    <figcaption>慢放 {{ slowFactor }} 倍。左边看声音走到哪儿，右边看时间。当前往返要 <b>{{ roundTripMs }} 毫秒</b>。拖动距离，试试让水底更深。</figcaption>
  </figure>
  <p>到达水底时，<strong>计时只走了一半</strong>。声音还得原路返回，探头才能听见。声速相同时，等回波的时间越长，水底就越远。</p>
  <p>这段模拟把水中声速设为每秒 1500 米。探头发出的声音走了一个来回，<strong>总路程的一半</strong>才是探头到水底的距离。要从水面算水深，还得加上探头的入水深度。</p>
  <p class="footnote">采样率为 48 kHz 时，这次收发相隔 {{ intervals }} 个采样周期。真正测深时，要用当地声速并扣除设备自身的延迟。</p>
</template>

<style scoped>
.echo-flight svg { display: block; width: 100%; max-width: 484px; margin: 0 auto; font-size: 16px; font-variant-numeric: tabular-nums; }
.echo-flight .echo-sliders { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 205px), 1fr)); gap: 4px 24px; }
.echo-flight .echo-sliders label { display: grid; grid-template-columns: minmax(0, 1fr); min-width: 0; gap: 0; }
.echo-sliders span { display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; }
.echo-sliders b { color: var(--accent); }
.echo-flight .echo-sliders input { width: 100%; min-width: 0; margin: 0; }
</style>
