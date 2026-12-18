// A single 20 ms burst has 960 samples. The second burst is a delayed, quieter copy.
export const sampleRate = 48000
export const perMs = sampleRate / 1000
export const burstLength = 20 * perMs
export const echoStart = 100 * perMs

export function burst(hz = 1000, peak = 1, harmonic = 0) {
  return Array.from({ length: burstLength }, (_, n) => {
    const phase = 2 * Math.PI * hz * n / sampleRate
    return peak * (Math.sin(phase) + harmonic * Math.sin(2 * phase))
  })
}

export function trace(values, x, y, width, scale) {
  return values.map((v, i) =>
    (i ? 'L' : 'M') + (x + i * width / (values.length - 1)).toFixed(2) + ' ' + (y - v * scale).toFixed(2)
  ).join('')
}

// Compute the visible, positive bins of the DFT without padding. DC is not doubled.
export function spectrum(samples, maxHz) {
  const length = samples.length
  const step = sampleRate / length
  return Array.from({ length: 1 + Math.floor(maxHz / step) }, (_, k) => {
    let real = 0, imag = 0
    for (let n = 0; n < length; n++) {
      const phase = 2 * Math.PI * k * n / length
      real += samples[n] * Math.cos(phase)
      imag -= samples[n] * Math.sin(phase)
    }
    const factor = k === 0 || 2 * k === length ? 1 : 2
    return { hz: k * step, value: Math.hypot(real, imag) * factor / length }
  })
}
