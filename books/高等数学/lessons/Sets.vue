<script setup>
import PurposeCard from './PurposeCard.vue'
import { computed, ref } from 'vue'

const left = ref(false)
const right = ref(false)
const radius = ref(1)
const omit = ref(false)
const low = computed(() => 2 - radius.value)
const high = computed(() => 2 + radius.value)
const intervalName = computed(() => {
  if (left.value !== right.value) return '半开半闭区间'
  return left.value ? '闭区间' : '开区间'
})

const intervalTex = computed(() =>
  String.raw`${left.value ? '[' : '('}1,3${right.value ? ']' : ')'}\iff 1 ${left.value ? '\\le' : '<'} x ${right.value ? '\\le' : '<'} 3`
)
const nearTex = computed(() => {
  const interval = omit.value
    ? String.raw`(${low.value},2)\cup(2,${high.value})`
    : String.raw`(${low.value},${high.value})`
  return String.raw`${omit.value ? '0 < ' : ''}|x-2| < ${radius.value}\iff x\in ${interval}`
})
</script>

<template>
<article class="lesson-body">
<section id="sets" data-group="数集">
    <h2>数集与有理数</h2>
    <p><MathFormula tex="x \in S" /> 表示 <MathFormula tex="x" /> 属于集合 <MathFormula tex="S" />。<MathFormula tex="A \subseteq B" /> 表示对每个 <MathFormula tex="x \in A" />，都有 <MathFormula tex="x \in B" />。</p>
    <p><MathFormula tex="\mathbb{N} ^{+}" /> 是正整数集，<MathFormula tex="\mathbb{N}" /> 在本课中还包含 0，<MathFormula tex="\mathbb{Z}" /> 包含所有整数。<MathFormula tex="\mathbb{Q}" /> 中的数可写成两个整数之比，分母非零。<MathFormula tex="\mathbb{R}" /> 包含有理数和无理数。</p>
    <figure><div class="board">
    <div class="layer"><b><MathFormula tex="\mathbb{R}" /></b> 实数 <small><MathFormula tex="\sqrt{2}" />，<MathFormula tex="\pi" /></small>
      <div class="layer"><b><MathFormula tex="\mathbb{Q}" /></b> 有理数 <small><MathFormula tex="\frac{1}{2}" /></small>
        <div class="layer"><b><MathFormula tex="\mathbb{Z}" /></b> 整数 <small><MathFormula tex="-3" /></small>
          <div class="layer"><b><MathFormula tex="\mathbb{N}" /></b> 自然数 <small>0</small>
            <div class="layer"><b><MathFormula tex="\mathbb{N} ^{+}" /></b> 正整数 <small>1，2，…</small></div>
          </div>
        </div>
      </div>
    </div></div>
    <figcaption class="caption">外框包含内框。比如 <MathFormula tex="-3" /> 同时落在 <MathFormula tex="\mathbb{Z}" />、<MathFormula tex="\mathbb{Q}" /> 和 <MathFormula tex="\mathbb{R}" /> 里。</figcaption></figure>
    <LessonExample label="板书题">
      <p>把 <MathFormula tex="1.2" /> 和 <MathFormula tex="0.333\ldots" /> 写成两个整数之比。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=125">02:05</a></small>
      <template #solution>
        <p class="caption"><strong>课堂例</strong>　<MathFormula tex="1.2 = \frac{6}{5}" />，<MathFormula tex="0.333\ldots = \frac{1}{3}" />。一个有限，一个无限循环，都能写成整数之比，所以都是有理数。</p>
        <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=125">有理数板书 02:05</a>
      </template>
    </LessonExample>
  </section>

<section id="interval" data-group="区间与邻域">
    <h2>区间与端点</h2>
    <p>设 <MathFormula tex="a &lt; b" />。<MathFormula tex="(a, b)" /> 包含满足 <MathFormula tex="a &lt; x &lt; b" /> 的所有实数；<MathFormula tex="[a, b]" /> 把两个端点也算进去。<MathFormula tex="[a, b)" /> 只包含左端点，<MathFormula tex="(a, b]" /> 只包含右端点。</p>
    <LessonExample label="板书题">
      <p>把 <MathFormula tex="\{x\mid1&lt;x&lt;3\}" /> 写成区间，并在数轴上标出两个端点。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=222">03:42</a></small>
      <template #solution>
        <figure><div class="board">
        <output id="intervalText" for="left right" aria-live="polite">{{ intervalName }}　<MathFormula :tex="intervalTex" /></output>
        <div class="axis" style="--lo:20%;--hi:80%" aria-hidden="true"><div class="segment"></div><span id="leftDot" :class="{ closed: left }" class="point" style="--x:20%">1</span><span id="rightDot" :class="{ closed: right }" class="point" style="--x:80%">3</span></div>
        <div class="controls"><label><input v-model="left" type="checkbox" id="left"> 包含 1</label><label><input v-model="right" type="checkbox" id="right"> 包含 3</label></div></div>
        <figcaption class="caption">● 取到端点，用方括号；○ 排除端点，用圆括号。</figcaption></figure>
        <p class="caption"><strong>课堂例</strong>　<MathFormula tex="\{x | 1 &lt; x &lt; 3\} = (1, 3)" />。端点 1 和 3 都不满足严格不等式，所以两端都是空心点。</p>
        <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=222">开区间板书 03:42</a>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>把 <MathFormula tex="0&lt;x&lt;1" /> 写成集合和区间。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=399">06:39</a></small>
      <template #solution>
        <p>把 <MathFormula tex="0 &lt; x &lt; 1" /> 写成集合 <MathFormula tex="\{x | 0 &lt; x &lt; 1\}" />，再简记为 <MathFormula tex="(0, 1)" />。从不等式到集合再到区间，选出的都是同一段数轴。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=399">板书 06:39</a></p>
      </template>
    </LessonExample>
    <h3>从有限区间到无穷区间</h3>
    <LessonExample label="板书题">
      <p>在数轴上分别表示 <MathFormula tex="x&gt;1" />、<MathFormula tex="x\ge2" />、<MathFormula tex="x&lt;0" /> 和 <MathFormula tex="x\le2" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=695">11:35</a></small>
      <template #solution>
        <p>先找端点，再看方向。例如 <MathFormula tex="x \le 2" />，在 2 处画实心点，向左延伸。</p>
        <img data-plot="rays" src="../assets/plots/rays.svg" class="plot" alt="x 大于 1：从 1 空心向右。x 大于等于 2：从 2 实心向右。x 小于 0：从 0 空心向左。x 小于等于 2：从 2 实心向左。">
        <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=695">四个例子的板书 11:35</a>
      </template>
    </LessonExample>
  </section>

<section id="near" data-group="区间与邻域">
    <h2>邻域与去心邻域</h2>
    <PurposeCard ask="怎样准确地说“在某一点附近”？">“附近”太含糊，邻域用一个半径把它说清楚。去心邻域再去掉中心点，后面讲极限时，只看靠近的过程，不看那一点本身。</PurposeCard>
    <p>给定中心 <MathFormula tex="a" /> 和半径 <MathFormula tex="\delta &gt; 0" />，<MathFormula tex="|x - a| &lt; \delta" /> 的所有点构成邻域 <MathFormula tex="(a - \delta , a + \delta )" />。再加上 <MathFormula tex="x \ne a" />，距离条件就成为 <MathFormula tex="0 &lt; |x - a| &lt; \delta" />，这叫去心邻域。</p>
    <LessonExample label="板书题">
      <p>把 <MathFormula tex="|x-2|&lt;\delta" /> 写成区间。若还要求 <MathFormula tex="x\ne2" />，这个集合怎样变化？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=969">16:09</a></small>
      <template #solution>
        <p>取中心 <MathFormula tex="a" />、半径 <MathFormula tex="\delta &gt; 0" />。把 <MathFormula tex="|x - a| &lt; \delta" /> 拆成 <MathFormula tex="-\delta &lt; x - a &lt; \delta" />，三边同时加 <MathFormula tex="a" />，得到 <MathFormula tex="a - \delta &lt; x &lt; a + \delta" />。下图取 <MathFormula tex="a = 2" />，可拖动半径练习。</p>
        <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=969">邻域推导 16:09</a>
        <figure><div class="board">
        <output id="nearText" for="radius omit" aria-live="polite"><MathFormula :tex="nearTex" /></output>
        <div class="axis" id="nearAxis" :style="{ '--lo': (50 - 20 * radius) + '%', '--hi': (50 + 20 * radius) + '%' }" aria-hidden="true"><div class="ruler"><span><MathFormula tex="\delta" /></span></div><div class="segment"></div><span class="point" id="low" style="--x:var(--lo)"><MathFormula :tex="String(low)" /></span><span class="point" :class="{ closed: !omit }" id="center" style="--x:50%">2</span><span class="point" id="high" style="--x:var(--hi)"><MathFormula :tex="String(high)" /></span></div>
        <div class="controls"><label>半径 <MathFormula tex="\delta" /> <input v-model.number="radius" type="range" id="radius" min="0.5" max="2" step="0.5"></label><label><input v-model="omit" type="checkbox" id="omit"> 去掉中心</label></div></div>
        <figcaption class="caption">从中心向两边各走 <MathFormula tex="\delta" />，取两端之间的点；挖掉中心就是去心邻域。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

<section id="bounds" data-group="有界集">
    <h2>上界、下界与有界集</h2>
    <PurposeCard ask="怎样说明一组数不会无限变大或变小？">找两个固定的数把它们全部夹住即可。后面判断数列、函数能不能“跑到无穷远”，都靠这个概念。</PurposeCard>
    <p>若存在实数 <MathFormula tex="m" />、<MathFormula tex="M" />，使集合 <MathFormula tex="S" /> 中每个 <MathFormula tex="x" /> 都满足 <MathFormula tex="m \le x \le M" />，则 <MathFormula tex="S" /> 有界。<MathFormula tex="m" /> 是一个下界，<MathFormula tex="M" /> 是一个上界，二者都可以取在集合外。</p>
    <LessonExample label="板书题">
      <p>判断 <MathFormula tex="(0,1)" /> 和 <MathFormula tex="\mathbb Z" /> 是否有界，并说明理由。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=1260">21:00</a></small>
      <template #solution>
        <figure><img data-plot="bounds" src="../assets/plots/bounds.svg" class="plot" alt="上图是 0 和 1 之间的开区间。下图是向左右无限延伸的离散整数点。">
        <figcaption class="caption"><strong>课堂例</strong>　<MathFormula tex="(0, 1)" /> 里的数都被 0 和 1 夹住，因此有界。整数集 <MathFormula tex="\mathbb{Z}" /> 向两边无限延伸，因此无界。</figcaption></figure>
        <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=1&amp;t=1260">有界与无界板书 21:00</a>
        <details><summary>端点没取到，为什么也能作界？</summary><p>上界只需大于或等于集合里的每个数。所以 1 是 <MathFormula tex="(0, 1)" /> 的上界，2 也是。最大值还必须属于集合本身。</p></details>
      </template>
    </LessonExample>
  </section>

<section id="programming" data-group="程序应用">
    <h2>程序应用</h2>
    <LessonExample label="程序题">
      <p>监控把接口耗时按 <MathFormula tex="\left[0,100\right)" />、<MathFormula tex="\left[100,300\right)" />、<MathFormula tex="\left[300,+\infty\right)" /> 毫秒分桶。正好耗时 100 毫秒和 300 毫秒的请求各进哪一桶？</p>
      <template #solution>
        <p>一次请求耗时正好 100 ms，该进哪个桶？假设监控按 <MathFormula tex="[0, 100)" />、<MathFormula tex="[100, 300)" />、<MathFormula tex="[300, +\infty )" /> 统计。100 属于第二个桶，300 属于第三个。每个非负耗时恰好落入一个区间，统计时不会重复或遗漏。</p>
        <figure class="example-plot"><img src="../assets/plots/latency-buckets.svg" alt="三个延迟区间沿毫秒轴排列。100 位于第二行的实心左端，300 位于第三行的实心左端。"><figcaption>沿 100 ms 竖着看，第一行是空心，第二行是实心，所以正好 100 ms 的请求只计入第二桶。</figcaption></figure>
        <details><summary>看 Python 怎样处理端点</summary>
        <pre class="example-code"><code>def latency_bucket(ms):
    if ms &lt; 0:
        raise ValueError("耗时必须非负")
    if ms &lt; 100:
        return "[0, 100)"
    if ms &lt; 300:
        return "[100, 300)"
    return "[300, +∞)"

print([latency_bucket(ms) for ms in (99, 100, 300)])</code></pre>
        <p>第二个判断只写 <code>ms &lt; 300</code> 就够了。走到这一行时，前面的判断已经保证了 <code>ms ≥ 100</code>。</p></details>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
h1,h2,p,figure{margin:0}
h1,h2{font-family:"STIX Two Text","SimSun",serif}
h2{font-size:26px;margin-bottom:10px}

section{min-width:0;padding:19px 0;border-bottom:1px solid var(--line)}
.board{border:1px solid var(--line);border-radius:8px;padding:15px 19px;min-height:174px;background-color:var(--panel);background-image:linear-gradient(90deg,var(--grid) 1px,transparent 1px),linear-gradient(var(--grid) 1px,transparent 1px);background-size:18px 18px}
.layer{border:1px solid #9fb0f5;border-radius:5px;padding:2px 7px 4px 11px;background:#edf1ff}
.layer .layer{margin-left:9px;background:#dfe6ff}
.layer .layer .layer{background:#cfd9ff}
.layer .layer .layer .layer{background:#becbff}
.layer .layer .layer .layer .layer{background:#adbdff}
.layer b{font-family:"Cambria Math","Microsoft YaHei",sans-serif;margin-right:5px}
.layer small{float:right;font:16px/1.55 "Cambria Math",serif}
.formula,output,.point,.ruler{font-family:"Cambria Math","Microsoft YaHei",serif;font-variant-numeric:tabular-nums}
output{display:block;font-size:clamp(16px,1.8vw,20px);text-align:center}
.axis{position:relative;height:67px;margin:6px 8px}
.axis::before{content:"";position:absolute;inset:29px 0 auto;border-top:2px solid var(--axis)}
.axis::after{content:"";position:absolute;right:-1px;top:25px;border:5px solid transparent;border-right:0;border-left:8px solid var(--axis)}
.segment{position:absolute;left:var(--lo);width:calc(var(--hi) - var(--lo));top:26px;height:8px;background:var(--accent)}
.point{position:absolute;left:var(--x);top:22px;transform:translateX(-50%);display:grid;justify-items:center;gap:2px;white-space:nowrap}
.point::before{content:"";width:12px;height:12px;border:2px solid var(--accent);border-radius:50%;background:var(--panel)}
.point.closed::before{background:var(--accent)}
.controls{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 18px;margin-top:8px;font-size:14px}
label,summary{cursor:pointer}
input{accent-color:var(--accent);vertical-align:middle}
input[type=range]{width:76px}
.ruler{position:absolute;left:50%;width:calc(var(--hi) - 50%);top:1px;height:8px;border:solid var(--accent);border-width:0 1px 1px;text-align:center;color:var(--accent);line-height:0}
.ruler span{background:var(--panel);padding:0 3px}
.caption{margin-top:8px}
.plot{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:8px}
.replay{font-size:14px;display:inline-block;margin-top:6px}
details{margin-top:8px;font-size:14px;color:var(--muted)}
details p{margin:4px 0}
summary,a{color:var(--accent)}
@media(max-width:760px){.board{min-height:auto;padding:14px}.layer{padding-left:7px}.layer .layer{margin-left:4px}}
.example-code{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:12px 14px;overflow-x:auto;font:14px/1.6 Consolas,monospace}
</style>
