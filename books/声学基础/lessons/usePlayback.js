import { onUnmounted, ref } from 'vue'

// One cycle lasts duration milliseconds. The user starts motion explicitly.
export function usePlayback(duration = 4000, loop = false) {
  const progress = ref(0)
  const playing = ref(false)
  let frame, last
  function pause() {
    cancelAnimationFrame(frame)
    playing.value = false
  }
  function seek(value) {
    pause()
    progress.value = Math.min(1, Math.max(0, Number(value)))
  }
  function tick(now) {
    const next = progress.value + Math.min(80, Math.max(0, now - last)) / duration
    last = now
    if (next >= 1 && !loop) return seek(1)
    progress.value = next % 1
    frame = requestAnimationFrame(tick)
  }
  function toggle() {
    if (playing.value) return pause()
    if (progress.value === 1) progress.value = 0
    playing.value = true
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  onUnmounted(pause)
  return { progress, playing, toggle, pause, reset: () => seek(0), seek }
}
