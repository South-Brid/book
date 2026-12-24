<script setup>
const kinds = [
  { name: 'NPN', regions: ['N', 'P', 'N⁺'], arrow: 'M230 150 L219.4 147.3 L225 140.2 Z', out: true },
  { name: 'PNP', regions: ['P', 'N', 'P⁺'], arrow: 'M211 134.8 L216 144.6 L221.6 137.5 Z', out: false },
]
const fill = kind => kind.startsWith('N') ? '#edf4ff' : 'var(--tint)'
</script>

<template>
  <figure class="schematic bjt-structure">
    <div class="pair">
      <div v-for="k in kinds" :key="k.name">
        <strong>{{ k.name }} 型</strong>
        <svg viewBox="0 0 260 222" role="img"
          :aria-label="k.name + ' 型三极管。左侧结构从上到下依次为集电区 ' + k.regions[0] + '、很薄的基区 ' + k.regions[1]
            + '、重掺杂发射区 ' + k.regions[2] + '，相邻区之间是集电结和发射结。右侧电路符号的箭头在发射极上，'
            + (k.out ? '从基极指向发射极。' : '从发射极指向基极。')">
          <g stroke="currentColor" stroke-width="2">
            <rect x="64" y="28" width="90" height="72" :fill="fill(k.regions[0])" />
            <rect x="64" y="100" width="90" height="36" :fill="fill(k.regions[1])" />
            <rect x="64" y="136" width="90" height="54" :fill="fill(k.regions[2])" />
            <g fill="none">
              <path d="M109 28 V17 M64 118 H30 M109 190 V201" />
              <path d="M182 118 H205 M205 106 L235 82 V20 M205 130 L235 154 V198" />
              <path d="M205 88 V148" stroke-width="4" />
            </g>
          </g>
          <path :d="k.arrow" fill="var(--accent)" stroke="var(--accent)" stroke-width="2" />
          <g fill="currentColor" text-anchor="middle" font-size="14">
            <text x="109" y="69">集电区 {{ k.regions[0] }}</text>
            <text x="109" y="123">基区 {{ k.regions[1] }}</text>
            <text x="109" y="168">发射区 {{ k.regions[2] }}</text>
            <g fill="var(--accent)" font-size="13" text-anchor="end">
              <text x="60" y="98">集电结</text><text x="60" y="147">发射结</text>
            </g>
            <g class="pins">
              <text x="109" y="13">C</text><text x="20" y="123">B</text><text x="109" y="217">E</text>
              <text x="235" y="14">C</text><text x="173" y="123">B</text><text x="235" y="215">E</text>
            </g>
          </g>
        </svg>
      </div>
    </div>
    <figcaption>每幅图左边是结构，右边是电路符号。先找带箭头的一端，它是发射极 E。箭头由 P 指向 N，也就是发射结正偏时的电流方向。结构图只表示层次，未按实际比例绘制。</figcaption>
  </figure>
</template>

<style scoped>
.pair { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px 32px; }
.pair > div { flex: 0 1 280px; text-align: center; }
.pins { font: 16px var(--latin); }
</style>
