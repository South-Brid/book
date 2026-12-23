<script setup>
defineProps({ cases: Boolean, example: Boolean })

const horizontal = [
  {
    id: 'one', alt: '两端等高。曲线在区间内先升后降，最高点有一条水平切线。',
    curve: 'M62 122 Q142 -54 222 122',
    ends: [122, 122], contacts: [[142, 34, 'ξ']],
  },
  {
    id: 'two', alt: '两端等高。曲线在区间内先升后降再升，最高点和最低点都有水平切线。',
    curve: 'M62 84 C74 51 82 32 102 32 C132 32 152 136 182 136 C202 136 210 117 222 84',
    ends: [84, 84], contacts: [[102, 32, 'ξ₁'], [182, 136, 'ξ₂']],
  },
]

// （b）和（d）共用一条递增曲线，只有右端点的取值不同。
const rising = 'M62 124 Q142 54 222 44'
const exceptions = [
  {
    id: 'gap', alt: '曲线在内点 c 处断开。两侧越靠近 c，函数值越大，左右两支都没有水平切线。',
    curve: 'M62 124 Q124 114 133 18 M151 18 Q160 114 222 124',
    ends: [124, 124],
  },
  {
    id: 'jump', alt: '递增曲线在右端点 b 处留出空心点，实际点值落在与左端点等高的实心点。',
    curve: rising, ends: [124, 124],
  },
  {
    id: 'corner', alt: '曲线两端等高且连续，但在最低点 c 处有尖角，左右斜率不同。',
    curve: 'M62 42 Q102 42 142 124 Q182 42 222 42', ends: [42, 42],
  },
  {
    id: 'unequal', alt: '连续且处处上升的曲线，右端点高于左端点，区间内没有水平切线。',
    curve: rising, ends: [124, 44],
  },
]

// 例 1 取 x = 3 − t²，y = 3t − t³。t 从 √3 线性减到 0，得到精确的三次贝塞尔曲线。
// 原点 (30,160)，两个方向每单位均为 64 像素。
const root = Math.sqrt(3)
const graph = [{
  id: 'root', alt: '曲线从原点上升到最高点（2，2），再下降到（3，0）。最高点的切线平行于横轴。',
  curve: 'M30 160 C158 ' + (160 - 128 * root) + ' 222 ' + (160 - 64 * root) + ' 222 160',
  ends: [160, 160], contacts: [[158, 32, '2']],
}]
</script>

<template>
  <div class="rolle-plots">
    <figure v-for="plot in example ? graph : cases ? exceptions : horizontal" :key="plot.id">
      <svg viewBox="0 0 280 188" role="img" :aria-label="plot.alt">
        <path class="axis" d="M17 160H260m-6-4 6 4-6 4 M30 166V9m-4 6 4-6 4 6" />
        <text x="271" y="165">x</text>
        <text x="14" y="16">y</text>
        <text x="18" y="179">{{ example ? '0' : 'O' }}</text>
        <g v-if="example">
          <path class="guide" d="M30 32H118" />
          <text x="15" y="38" class="number">2</text>
          <text x="222" y="179" class="number">3</text>
          <text class="slope" x="224" y="37">y = 2</text>
        </g>
        <g v-else>
          <path class="guide" :d="'M62 160V' + plot.ends[0] + ' M222 160V' + plot.ends[1]" />
          <path v-if="plot.ends[0] === plot.ends[1]" class="guide" :d="'M62 ' + plot.ends[0] + 'H222'" />
          <text x="62" y="179">a</text>
          <text x="222" y="179">b</text>
          <template v-if="plot.id === 'gap' || plot.id === 'corner'">
            <path class="guide" :d="plot.id === 'gap' ? 'M142 160V10' : 'M142 160V124'" />
            <text x="142" y="179">c</text>
          </template>
          <template v-if="plot.id === 'jump'">
            <path class="guide" d="M222 124V44" />
            <path class="curve extension" d="M222 44 Q238 42 254 42.4" />
          </template>
        </g>
        <path class="curve" :d="plot.curve" />
        <path v-if="plot.id === 'gap'" class="curve" d="M128 25L133 16L136 26 M148 26L151 16L156 25" />
        <circle :cx="example ? 30 : 62" :cy="plot.ends[0]" r="4" />
        <circle cx="222" :cy="plot.ends[1]" r="4" />
        <circle v-if="plot.id === 'jump'" class="hole" cx="222" cy="44" r="4.5" />
        <circle v-if="plot.id === 'corner'" class="highlight" cx="142" cy="124" r="4" />
        <g v-for="[x,y,label] in plot.contacts" :key="label">
          <path class="guide" :d="'M' + x + ' ' + y + 'V160'" />
          <path class="tangent" :d="'M' + (x - 40) + ' ' + y + 'h80'" />
          <circle class="highlight" :cx="x" :cy="y" r="4.5" />
          <text :x="x" y="179" :class="{ number: example }">{{ label }}</text>
        </g>
      </svg>
      <figcaption v-if="plot.id === 'one'">
        <strong>一条水平切线。</strong>沿蓝色曲线看，只有峰顶处的切线水平。切点的横坐标是 <MathFormula tex="\xi" />。
      </figcaption>
      <figcaption v-else-if="plot.id === 'two'">
        <strong>两条水平切线。</strong>峰顶和谷底处的切线都水平，<MathFormula tex="\xi_1" />、<MathFormula tex="\xi_2" /> 都满足定理的结论。
      </figcaption>
      <figcaption v-else-if="plot.id === 'gap'">
        <strong>（a）内部断开。</strong>从两侧靠近 <MathFormula tex="c" /> 时，函数值趋于正无穷。两端虽等高，左右两支都没有水平切线。
      </figcaption>
      <figcaption v-else-if="plot.id === 'jump'">
        <strong>（b）端点不连续。</strong>靠近 <MathFormula tex="b" /> 时曲线趋向空心点，实心点才是 <MathFormula tex="f(b)=f(a)" /> 的高度。蓝色虚线是区间外的延伸。
      </figcaption>
      <figcaption v-else-if="plot.id === 'corner'">
        <strong>（c）内点不可导。</strong>在 <MathFormula tex="c" /> 处，左导数为负，右导数为正。尖角处没有水平切线。
      </figcaption>
      <figcaption v-else-if="plot.id === 'unequal'">
        <strong>（d）端点值不同。</strong>看两端的实心点，<MathFormula tex="f(a)<f(b)" />。这条曲线在区间内的切线斜率始终为正。
      </figcaption>
      <figcaption v-else>
        <strong>补充图解。</strong>曲线 <MathFormula tex="y=x\sqrt{3-x}" /> 两端都在横轴上。最高点 <MathFormula tex="(2,2)" /> 处的切线水平，对应 <MathFormula tex="\xi=2" />。
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.rolle-plots { display: flex; justify-content: center; flex-wrap: wrap; gap: 16px; margin: 1.2em auto; max-width: 640px; }
figure { --orange: #aa410f; flex: 0 1 300px; min-width: 0; background: var(--surface); border-radius: 12px; margin: 0; padding: 10px; }
svg { display: block; width: 100%; fill: var(--ink); }
text { font: italic 17px 'Times New Roman', serif; text-anchor: middle; }
text.number { font-style: normal; }
path { fill: none; stroke-linejoin: round; }
.axis, .guide { stroke: var(--axis); stroke-width: 1.4; }
.guide { stroke-dasharray: 4 4; }
.curve { stroke: var(--accent); stroke-width: 2.8; }
.extension { stroke-dasharray: 5 4; }
.hole { stroke: var(--accent); stroke-width: 2.4; fill: var(--surface); }
.tangent { stroke: var(--orange); stroke-width: 2; }
.highlight, .slope { fill: var(--orange); }
figcaption { margin: 6px 4px 2px; font-size: 14px; line-height: 1.7; color: var(--muted); text-wrap: pretty; }
strong { color: var(--ink); }
</style>
