<script setup>
import PurposeCard from './PurposeCard.vue'
import { ref } from 'vue'
const band = ref(4)
</script>

<template>
<article class="lesson-body">
<section id="sequence" data-group="数列">
    <h2>数列、通项和子列</h2>
    <p>把正整数 <MathFormula tex="n" /> 按次序送入同一条规则，得到的第 <MathFormula tex="n" /> 项记作 <MathFormula tex="a_{n}" />。</p>
    <LessonExample label="板书题">
      <p>试写数列 <MathFormula tex="\frac12,\frac14,\frac18,\ldots" /> 和 <MathFormula tex="\frac12,\frac23,\frac34,\ldots" /> 的一个通项。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=136">02:16</a></small>
      <template #solution>
        <p>比较 <MathFormula tex="\frac{1}{2}" />，<MathFormula tex="\frac{1}{4}" />，<MathFormula tex="\frac{1}{8}" />，… 和 <MathFormula tex="\frac{1}{2}" />，<MathFormula tex="\frac{2}{3}" />，<MathFormula tex="\frac{3}{4}" />，…：第一列的通项是 <MathFormula tex="\frac{1}{2^{n}}" />，第二列是 <MathFormula tex="\frac{n}{n+1}" />。写下通项，才能讨论后面任意一项。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=136">板书 02:16</a></p>
      </template>
    </LessonExample>
    <p><b>有界</b>：存在固定的 <MathFormula tex="M &gt; 0" />，对每一项都有 <MathFormula tex="|a_{n}| \le M" />。<b>单调不减</b>：每项都不小于前一项；单调不增则相反。<b>子列</b>：按原来的先后次序挑出无穷多项，例如所有偶数项。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=364">板书 06:04</a></p>
  </section>

<section id="epsilon" data-group="极限的定义与证明">
    <h2>收敛的直观与 <MathFormula tex="\varepsilon \text{–}N" /> 定义</h2>
    <LessonExample label="板书题">
      <p>比较常数列 <MathFormula tex="1" />、<MathFormula tex="\frac1n" /> 和 <MathFormula tex="n" /> 的极限。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=674">11:14</a></small>
      <template #solution>
        <p>常数列 1 的各项都在高度 1；数列 <MathFormula tex="\frac{1}{n}" /> 一直下降并靠近 0；数列 <MathFormula tex="n" /> 一直增大，没有有限极限。数列也可以在目标高度的两侧交替取值，只要到这个高度的距离趋于 0。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=674">板书 11:14</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="怎样证明数列真的越来越靠近某个数？">“越来越近”只是感觉，无法证明。这个定义把它变成可以检查的要求。你任意指定允许的误差，我都能找到一项，从它以后误差全部达标。</PurposeCard>
    <p class="definition"><b>定义</b>　对任意 <MathFormula tex="\varepsilon &gt; 0" />，都存在正整数 <MathFormula tex="N" />，使得对<b>所有</b> <MathFormula tex="n &gt; N" />，都有 <MathFormula tex="|a_{n} - A| &lt; \varepsilon" />。记作 <span class="formula"><MathFormula tex="\lim\limits_{n\to \infty} a_{n} = A" /></span>。</p>
    <a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=765">板书 12:45</a>
    <p><b>符号怎么读？</b> <MathFormula tex="\varepsilon" /> 指定纵轴上的距离，<MathFormula tex="N" /> 是横轴上的项号门槛。<MathFormula tex="|a_{n}-A| &lt; \varepsilon" /> 等价于 <MathFormula tex="A-\varepsilon &lt; a_{n} &lt; A+\varepsilon" />。先给任意 <MathFormula tex="\varepsilon" />，再找一个能管住整个尾部的 <MathFormula tex="N" />；若存在某个 <MathFormula tex="\varepsilon &gt; 0" />，无论 <MathFormula tex="N" /> 多大后面总有点落在带外，数列就不趋于这个 <MathFormula tex="A" />。</p>
    <LessonExample label="板书题">
      <p>对 <MathFormula tex="a_n=1+\frac{(-1)^{n+1}}n" />，写出前五项。以 1 为目标高度，分别取 <MathFormula tex="\varepsilon=\frac12,\frac14,\frac1{10}" />，从第几项起整列都在误差带内？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1187">19:47</a></small>
      <template #solution>
        <p>以数列 <span class="formula"><MathFormula tex="a_{n} = 1 + \frac{(-1)^{n+1}}{n}" /></span> 为例。前五项是 2、<MathFormula tex="\frac{1}{2}" />、<MathFormula tex="\frac{4}{3}" />、<MathFormula tex="\frac{3}{4}" />、<MathFormula tex="\frac{6}{5}" />，分别落在 1 的上下两侧。它们到 1 的距离都是 <b><MathFormula tex="\frac{1}{n}" /></b>。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1187">课堂图 19:47</a></p>
        <figure class="board">
        <fieldset><legend>选一个容许误差 <MathFormula tex="\varepsilon" /></legend><label><input type="radio" name="band" v-model="band" :value="2"> <MathFormula tex="\frac{1}{2}" /></label><label><input type="radio" name="band" v-model="band" :value="4"> <MathFormula tex="\frac{1}{4}" /></label><label><input type="radio" name="band" v-model="band" :value="10"> <MathFormula tex="\frac{1}{10}" /></label></fieldset>
        <img v-show="band === 2" data-plot="band2" src="../assets/plots/band2.svg" alt="误差为二分之一，第 2 项恰在边界，从第 3 项起都在带内。">
        <img v-show="band === 4" data-plot="band4" src="../assets/plots/band4.svg" alt="误差为四分之一，第 4 项恰在边界，从第 5 项起都在带内。">
        <img v-show="band === 10" data-plot="band10" src="../assets/plots/band10.svg" alt="误差为十分之一，第 10 项恰在边界，从第 11 项起都在带内。">
        <figcaption><output id="band-readout" aria-live="polite"><MathFormula :tex="String.raw`\varepsilon=\frac{1}{${band}}`" />，取 <MathFormula :tex="`N=${band}`" />。从第 {{ band + 1 }} 项起，每一点都严格落在带内。</output>空心点表示尚未满足误差要求，实心点表示满足。第 <MathFormula tex="N" /> 项恰在边界上。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>对 <MathFormula tex="a_n=\frac1n" /> 取 <MathFormula tex="\varepsilon=\frac14" />，从第几项起满足误差要求？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1455">24:15</a></small>
      <template #solution>
        <p>再看 <MathFormula tex="a_{n} = \frac{1}{n}" />。令 <MathFormula tex="\varepsilon = \frac{1}{4}" />，第 4 项恰在边缘，从第 5 项起才有 <MathFormula tex="|a_{n}-0| &lt; \frac{1}{4}" />，因此可以选 <MathFormula tex="N = 4" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1455">板书 24:15</a></p>
      </template>
    </LessonExample>
  </section>

<section id="proof" data-group="极限的定义与证明">
    <h2>例 1–3 · 用定义证明极限</h2>
    <LessonExample label="例 1">
      <p>用极限定义证明 <MathFormula tex="\lim_{n\to\infty}\frac{n}{n+1}=1" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1546">25:46</a></small>
      <template #solution>
        <div class="pair"><figure class="board"><img data-plot="fraction" src="../assets/plots/fraction.svg" alt="横轴为正整数 n，纵轴为第 n 项。n/(n+1) 的散点从下方趋近水平线 y=1。"><figcaption>例 1 的数列：横坐标一路增大，纵坐标越来越接近 1。</figcaption></figure>
        <div><p>把每个正整数 <MathFormula tex="n" /> 对应到一个数 <MathFormula tex="a_{n}" />，就得到数列。图上每个点是 <b><MathFormula tex="(n, a_{n})" /></b>。看极限时，沿横轴向右走，读的是点的<b>高度</b>。</p>
        <p class="formula"><MathFormula tex="a_{n} = \frac{n}{n+1}" />：<MathFormula tex="\frac{1}{2}" />，<MathFormula tex="\frac{2}{3}" />，<MathFormula tex="\frac{3}{4}" />，…</p><p>每项都小于 1；极限仍然可以等于 1。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1546">板书 25:46</a></p>
        </div></div>
        <ol><li><b>算距离。</b> 对 <MathFormula tex="n \ge 1" />，<span class="formula"><MathFormula tex="|\frac{n}{n+1} - 1| = \frac{1}{n+1}" /></span>。</li>
        <li><b>倒推项号。</b> 要让距离小于 <MathFormula tex="\varepsilon" />，解出 <span class="formula"><MathFormula tex="\frac{1}{n+1} &lt; \varepsilon \iff n &gt; \frac{1}{\varepsilon} - 1" /></span>。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1814">板书 30:14</a></li>
        <li><b>正向写证明。</b> 任给 <MathFormula tex="\varepsilon &gt; 0" />，从刚解出的门槛往上取一个整数。取 <span class="formula"><MathFormula tex="N = \max \{1, \lfloor \frac{1}{\varepsilon} -1\rfloor +1\}" /></span>，其中 <MathFormula tex="\lfloor \cdot \rfloor" /> 表示向下取整。这样 <MathFormula tex="N &gt; \frac{1}{\varepsilon} -1" />。只要 <MathFormula tex="n &gt; N" />，就有 <MathFormula tex="n+1 &gt; \frac{1}{\varepsilon}" />，所以 <MathFormula tex="|a_{n}-1| &lt; \varepsilon" />。由定义，极限为 1。</li></ol>
        <details><summary>为什么不必找最小的 <MathFormula tex="N" />？</summary><p>把 <MathFormula tex="N" /> 取大，只会略去更多开头的项，后面的保证依然成立。例如 <MathFormula tex="\varepsilon = 0.01" />，第 99 项误差恰为 0.01，从第 100 项起已经合格，取 <MathFormula tex="N = 100" /> 也能完成证明。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=1997">板书 33:17</a></p></details>
      </template>
    </LessonExample>
    <LessonExample label="例 2">
      <p>用极限定义证明 <MathFormula tex="2^{-n} \to 0" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2173">36:13</a></small>
      <template #solution>
        <p><MathFormula tex="2^{-n} &lt; \varepsilon \iff 2^{n} &gt; \frac{1}{\varepsilon} \iff n &gt; \log _{2}(\frac{1}{\varepsilon} )" />。取大于这个数的正整数 <MathFormula tex="N" /> 即可。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2173">例 2 36:13</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 3">
      <p>用极限定义证明 <MathFormula tex="q^{n} \to 0" /><br>（<MathFormula tex="|q| &lt; 1" />）。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2373">39:33</a></small>
      <template #solution>
        <p><MathFormula tex="q = 0" /> 时每项都是 0。若 <MathFormula tex="0 &lt; |q| &lt; 1" />，误差是 <MathFormula tex="|q|^{n}" />。取对数得到 <MathFormula tex="n \ln |q| &lt; \ln \varepsilon" />；因为 <MathFormula tex="\ln |q| &lt; 0" />，除法要反向，故取正整数 <MathFormula tex="N &gt; \frac{\ln \varepsilon}{\ln |q|}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2373">例 3 39:33</a></p>
        <figure class="example-plot"><img src="../assets/plots/geometric-sequences.svg" alt="2 的负 n 次方为正，负二分之一的 n 次方在正负之间交替；两者到零的距离相同。"><figcaption>圆点是 <MathFormula tex="2^{-n}" />，叉号是 <MathFormula tex="(-\frac{1}{2} )^{n}" />。偶数项重合，奇数项高度互为相反数；每向右一步，两列到 0 的距离都减半。</figcaption></figure>
      </template>
    </LessonExample>
    <p><MathFormula tex="\varepsilon" /> 由你任意指定；<MathFormula tex="N" /> 可以随 <MathFormula tex="\varepsilon" /> 改变，只要足够大。带外允许有有限多项。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2544">定义的几何意义 42:24</a></p>
  </section>

<section id="divergence" data-group="极限的定义与证明">
    <h2>例 5 · 交替数列的极限</h2>
    <LessonExample label="例 5">
      <p>数列 <MathFormula tex="a_n=(-1)^{n+1}" /> 收敛吗？用极限定义说明。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2595">43:15</a></small>
      <template #solution>
        <p>写出 <MathFormula tex="a_{n} = (-1)^{n+1}" /> 的各项：1，<MathFormula tex="-1" />，1，<MathFormula tex="-1" />，…。若把 1 当候选极限，任取多大的 <MathFormula tex="N" />，后面仍有 <MathFormula tex="-1" />；换成 <MathFormula tex="-1" />，也同样会遇到 1。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=2595">板书 43:15</a></p>
        <figure class="board"><img data-plot="alternate" src="../assets/plots/alternate.svg" alt="奇数项全在高度 1，偶数项全在高度负 1，二者距离始终为 2。"><figcaption>点始终分成上下两排，两排之间的距离一直是 2。</figcaption></figure>
        <p>能否靠近另一个 <MathFormula tex="A" />？取 <MathFormula tex="\varepsilon = \frac{1}{2}" />，误差带的全宽只有 1，而 1 与 <MathFormula tex="-1" /> 相距 2。无论带子放在哪里，总有一排点落在外面，且这排点会无穷多次出现。</p>
      </template>
    </LessonExample>
  </section>

<section id="properties" data-group="性质定理">
    <h2>收敛数列的性质：定理 1–4</h2>
    <PurposeCard ask="一个数列会不会同时趋于两个不同的数？">不会。所以无论用什么方法求出极限，得到的都是同一个答案。</PurposeCard>
    <div class="theorem">
    <h3>唯一性</h3>
    <p>若数列收敛，它的极限唯一。若 <MathFormula tex="a_{n} \to A" /> 且 <MathFormula tex="a_{n} \to B" />，则 <MathFormula tex="A = B" />。</p>
    </div>
    <LessonExample label="证明与说明">
      <p>若一个数列有两个不同的极限，怎样用误差带推出矛盾？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3046">50:46</a></small>
      <template #solution>
        <p>假设极限既是 <MathFormula tex="A" /> 又是 <MathFormula tex="B" />，且 <MathFormula tex="A &lt; B" />。取 <MathFormula tex="\varepsilon = \frac{B-A}{2}" />。<MathFormula tex="A" /> 的开邻域和 <MathFormula tex="B" /> 的开邻域在中点处都不含端点。越过两个门槛中较大的那个，同一项必须既小于又大于中点，矛盾。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3046">证明 50:46</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="收敛的数列会不会有些项大得没有边界？">不会。它常用来反过来排除，一个数列若无界，就不可能收敛。</PurposeCard>
    <div class="theorem">
    <h3>有界性</h3>
    <p>若 <MathFormula tex="a_{n}" /> 收敛到有限的 <MathFormula tex="A" />，则存在 <MathFormula tex="M &gt; 0" />，使每一项都满足 <MathFormula tex="|a_{n}| \le M" />。</p>
    </div>
    <LessonExample label="证明与说明">
      <p>如何用收敛条件找出对全部项都有效的上界？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3314">55:14</a></small>
      <template #solution>
        <p>取 <MathFormula tex="\varepsilon = 1" />，尾部满足 <MathFormula tex="|a_{n}| &lt; |A|+1" />。再把前 <MathFormula tex="N" /> 项的绝对值和 <MathFormula tex="|A|+1" /> 一起取最大值，就管住了整个数列。因此，发现数列无界就能判定它发散。反过来，<MathFormula tex="(-1)^{n}" /> 有界却发散。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3314">证明 55:14</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="只知道极限的正负，能判断数列各项的正负吗？">能判断足够靠后的各项。这样就可以从极限这一个数，推出后面无穷多项的符号。</PurposeCard>
    <div class="theorem">
    <h3>保号性</h3>
    <p>若 <MathFormula tex="a_{n} \to A" /> 且 <MathFormula tex="A &gt; 0" />，则从某一项起 <MathFormula tex="a_{n} &gt; 0" />；若 <MathFormula tex="A &lt; 0" />，则从某一项起 <MathFormula tex="a_{n} &lt; 0" />。</p>
    </div>
    <LessonExample label="证明与说明">
      <p>怎样保证尾部各项与非零极限同号？反过来，正项数列的极限一定为正吗？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3644">60:44</a></small>
      <template #solution>
        <p>若 <MathFormula tex="A &gt; 0" />，取 <MathFormula tex="\varepsilon = \frac{A}{2}" />，后面各项就都大于 <MathFormula tex="\frac{A}{2} &gt; 0" />。<MathFormula tex="A &lt; 0" /> 的情形类似。反过来，各项都为正，极限可能为 0，例如 <MathFormula tex="\frac{1}{n}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3644">板书 60:44</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="两个数列有大小关系，极限也有吗？">有，但严格的大于在取极限后可能变成相等。比较极限大小、估计极限范围时会用到它。</PurposeCard>
    <div class="theorem">
    <h3>保不等式性</h3>
    <p>若 <MathFormula tex="a_{n} \to A" />、<MathFormula tex="b_{n} \to B" />，且从某一项起 <MathFormula tex="a_{n} \le b_{n}" />，则 <MathFormula tex="A \le B" />。</p>
    </div>
    <LessonExample label="证明与说明">
      <p>逐项严格小于能否推出极限也严格小于？若两个极限严格有序，尾部各项怎样排列？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3827">63:47</a></small>
      <template #solution>
        <p>即使每项严格小于，极限也可能相等。若已知 <MathFormula tex="A &lt; B" />，则从某项起有 <MathFormula tex="a_{n} &lt; b_{n}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3827">推论 63:47</a></p>
      </template>
    </LessonExample>
  </section>

<section id="subsequence" data-group="性质定理">
    <h2>子列与原数列：定理 5–6</h2>
    <PurposeCard ask="从收敛数列里抽出一部分项，结果会变吗？">不会变。它最常见的用途是证明发散，只要两个子列趋于不同的数，原数列就没有极限。</PurposeCard>
    <div class="theorem">
    <h3>定理 · 收敛数列的子列</h3>
    <p>若 <MathFormula tex="a_{n} \to A" />，则按原顺序抽出的每一条无限子列也趋于 <MathFormula tex="A" />。</p>
    </div>
    <LessonExample label="板书题">
      <p>用子列判别 <MathFormula tex="(-1)^{n+1}" /> 的收敛性。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3918">65:18</a></small>
      <template #solution>
        <p>子列保持原顺序，抽取到足够后面，就都属于同一个误差带。回看例 5：奇数项全为 1，偶数项全为 <MathFormula tex="-1" />，两条子列的极限不同，于是原数列发散。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=3918">板书 65:18</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>数列 <MathFormula tex="\sin(\frac{n\pi}{2})" /> 是否收敛？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4055">67:35</a></small>
      <template #solution>
        <p>再看 <MathFormula tex="\sin (\frac{n\pi}{2} )" />：它循环取 1，0，<MathFormula tex="-1" />，0。分别取第 <MathFormula tex="4k+1" /> 项和第 <MathFormula tex="4k+2" /> 项（<MathFormula tex="k \ge 0" />），得到常数列 1 和 0，已经足够判定发散。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4055">板书 67:35</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="奇数项和偶数项写法不同，怎样求极限？">把两组分开求。两组都趋于同一个数，整个数列就趋于这个数。</PurposeCard>
    <div class="theorem">
    <h3>定理 · 奇偶子列判别</h3>
    <p><MathFormula tex="a_{n} \to A" />，当且仅当奇数项子列和偶数项子列都趋于 <MathFormula tex="A" />。两个子列合起来覆盖全部项号。</p>
    </div>
    <LessonExample label="板书题">
      <p>判断数列 <MathFormula tex="0,\frac12,0,\frac14,0,\frac18,\ldots" /> 的收敛性，并说明理由。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4198">69:58</a></small>
      <template #solution>
        <p>数列 0，<MathFormula tex="\frac{1}{2}" />，0，<MathFormula tex="\frac{1}{4}" />，0，<MathFormula tex="\frac{1}{8}" />，… 的两条子列都趋于 0。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4198">板书 69:58</a></p>
        <figure class="example-plot"><img src="../assets/plots/odd-even-sequences.svg" alt="奇数项全在高度零，偶数项依次为二分之一、四分之一、六分之一，逐渐靠近零。"><figcaption>把散点按项号拆开看。奇数项已经等于 0，偶数项从上方逼近 0。两组覆盖每一个项号，所以整列也趋于 0。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

<section id="review" data-group="练习">
    <h2>课末板书练习</h2>
    <LessonExample label="课末练习">
      <p>逐个判断下列数列的极限；若没有有限极限，说明原因。</p><ul><li><MathFormula tex="\frac{1}{n}" />，<MathFormula tex="3^{-n}" />，<MathFormula tex="e^{-n}" />，<MathFormula tex="(-\frac{1}{2} )^{n}" /></li><li>常数列 1，<MathFormula tex="\frac{n}{n+1}" /></li><li><MathFormula tex="n" />，<MathFormula tex="3^{n}" />，<MathFormula tex="e^{n}" /></li><li><MathFormula tex="(-3)^{n}" /></li></ul>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4500">75:00</a></small>
      <template #solution>
        <table><thead><tr><th>结果</th><th>数列</th><th>看哪里</th></tr></thead><tbody>
        <tr><th>趋于 0</th><td><MathFormula tex="\frac{1}{n}" />，<MathFormula tex="3^{-n}" />，<MathFormula tex="e^{-n}" />，<MathFormula tex="(-\frac{1}{2} )^{n}" /></td><td>看绝对值有没有缩小到 0。</td></tr>
        <tr><th>趋于 1</th><td>常数列 1，<MathFormula tex="\frac{n}{n+1}" /></td><td>一列始终在 1 上，另一列从下方靠近。</td></tr>
        <tr><th>趋于 <MathFormula tex="+\infty" /></th><td><MathFormula tex="n" />，<MathFormula tex="3^{n}" />，<MathFormula tex="e^{n}" /></td><td>最终超过任意指定的高度，没有有限极限。</td></tr>
        <tr><th>振荡发散</th><td><MathFormula tex="(-3)^{n}" /></td><td>绝对值越变越大，符号仍交替；奇、偶两列往相反方向走。</td></tr>
        </tbody></table>
        <p><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=3&amp;t=4500">课末板书 75:00</a></p>
      </template>
    </LessonExample>
  </section>

<section id="programming" data-group="程序应用">
    <h2>程序应用</h2>
    <LessonExample label="程序题">
      <p>第一次探活失败，此后每次都成功。至少再成功多少次，累计成功率才会严格超过 99%？</p>
      <template #solution>
        <p>第一次探活失败，之后每次都成功。再成功 <MathFormula tex="n" /> 次，累计成功率就是课堂上的 <b><MathFormula tex="\frac{n}{n+1}" /></b>。成功 99 次时是 <MathFormula tex="\frac{99}{100}" />，刚好 99%；成功 100 次时是 <MathFormula tex="\frac{100}{101}" />，约 99.01%，首次超过门槛。</p>
        <p class="formula">离 100% 的差距 <MathFormula tex="= \frac{1}{n+1}" />。取 <MathFormula tex="\varepsilon = 0.01" />、<MathFormula tex="N = 99" />，只要 <MathFormula tex="n &gt; N" />，差距就小于 1 个百分点。</p>
        <details><summary>看 Python 怎样精确判断告警门槛</summary>
        <pre class="example-code"><code>def above_99_percent(successes):
    total = successes + 1  # 累计一次失败
    return 100 * successes &gt; 99 * total

assert not above_99_percent(99)
assert above_99_percent(100)</code></pre>
        <p>代码用整数交叉相乘比较，省去百分比四舍五入。如果仪表盘只统计最近 100 次，第 101 次探活时失败记录已滑出窗口，此时窗口成功率就等于 100%。</p></details>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
h1,h2,h3{font-family:"STIX Two Text","SimSun",serif;line-height:1.3}h2{font-size:26px;margin:0 0 10px}h3{font-size:19px;margin:12px 0 5px}p,figure{margin:6px 0}a,summary{color:var(--accent)}a{text-underline-offset:3px}summary,label{cursor:pointer}
section{padding:23px 0;border-bottom:1px solid var(--line);scroll-margin-top:12px}
header p,footer,.source{font-size:14px;color:var(--muted)}.source{white-space:nowrap;color:var(--accent)}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:15px}.board{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:12px 16px}
img[hidden]{display:none}img{display:block;width:100%;height:auto}figcaption{font-size:15px}
.formula{font:1.15em/1.7 "Cambria Math","Microsoft YaHei",serif}.definition{border-left:3px solid var(--accent);padding:8px 14px;background:var(--panel);margin:10px 0}
fieldset{border:0;margin:0;padding:0}legend{font-weight:600}fieldset label{display:inline-block;padding:3px 12px 3px 0}input{accent-color:var(--accent)}output{display:block;color:var(--ink);font-weight:600}
table{width:100%;border-collapse:collapse;font-size:15px}th,td{text-align:left;vertical-align:top;border-bottom:1px solid var(--line);padding:9px 10px}thead th{background:var(--panel)}td:first-child,th:first-child{width:20%}
details{margin-top:10px}details p{padding-left:12px}ol{padding-left:1.6em;margin:8px 0}li{margin:6px 0}
@media(max-width:680px){.pair{grid-template-columns:1fr}.board{padding:9px}.formula{font-size:1.04em}table{font-size:14px}th,td{padding:7px 5px}}
.example-code{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:12px 14px;overflow-x:auto;font:14px/1.6 Consolas,monospace}
</style>
