<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=4&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="infinity" data-group="极限的定义">
    <h2>从数列到函数 · 无穷远处的极限</h2>
    <LessonExample label="板书题">
      <p>在同一坐标系观察 <MathFormula tex="a_n=\frac1n" /> 与 <MathFormula tex="f(x)=\frac1x" />。横坐标不断增大时，两者各自趋向什么高度？</p>
      <small><a class="tc" :href="replay(96)">01:36</a></small>
      <template #solution>
        <p>上一课在横轴上取 1、2、3、…，看数列 <MathFormula tex="\frac{1}{n}" /> 的高度趋近哪里。把 <MathFormula tex="n" /> 换成实变量 <MathFormula tex="x" />，就得到函数 <MathFormula tex="\frac{1}{x}" />。现在 10 和 11 之间的每一个实数也要算进去。只要 <MathFormula tex="x" /> 足够大，整段曲线都能贴近高度 0。<a class="tc" :href="replay(96)">板书 01:36</a></p>
        <figure class="example-plot"><img src="../assets/plots/reciprocal-samples.svg" alt="圆点只在正整数处，曲线经过这些点并填满它们之间的横坐标。"><figcaption>从左往右读，点和曲线都靠近横轴。比如 <MathFormula tex="x = 2.5" /> 时，函数还有高度 0.4，数列在这个横坐标上没有项。</figcaption></figure>
      </template>
    </LessonExample>
    <PurposeCard ask="自变量越来越大时，怎样证明函数值稳定到某个数？">它是数列极限的连续版本。任意给定允许误差，都能找到一个界限，自变量越过它以后，误差全部达标。</PurposeCard>
    <p class="definition"><b><MathFormula tex="\varepsilon \text{–}X" /> 定义</b>　写作 <MathFormula tex="\lim\limits_{x\to +\infty} f(x) = A" />。任给误差 <MathFormula tex="\varepsilon &gt; 0" />，都能找到 <MathFormula tex="X &gt; 0" />，使定义域内所有 <MathFormula tex="x &gt; X" /> 都满足 <MathFormula tex="|f(x) - A| &lt; \varepsilon" />。<a class="tc" :href="replay(450)">定义 07:30</a></p>
    <LessonExample label="板书题">
      <p>对 <MathFormula tex="f(x)=\frac1x" />，如何为误差 <MathFormula tex="0.01" /> 和一般的 <MathFormula tex="\varepsilon&gt;0" /> 选择右端阈值？</p>
      <template #solution>
        <p>拿 <MathFormula tex="\frac{1}{x}" /> 验算。要使它离 0 小于 0.01，取 <MathFormula tex="x &gt; 100" /> 就行。换成任意 <MathFormula tex="\varepsilon &gt; 0" />，取 <MathFormula tex="X = \frac{1}{\varepsilon}" />，同一个证明仍然成立。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>比较 <MathFormula tex="\frac1x" /> 在左右两端、<MathFormula tex="e^x" /> 在左端以及 <MathFormula tex="\arctan x" /> 在两端的极限。哪些函数在两端有共同极限？</p>
      <small><a class="tc" :href="replay(798)">13:18</a></small>
      <template #solution>
        <table>
              <thead><tr><th>横轴怎样走</th><th>定义检查哪些 <MathFormula tex="x" /></th><th>板书例子</th></tr></thead>
              <tbody>
                <tr><th><MathFormula tex="x \to +\infty" /></th><td><MathFormula tex="x &gt; X" /></td><td><MathFormula tex="\frac{1}{x} \to 0" /></td></tr>
                <tr><th><MathFormula tex="x \to -\infty" /></th><td><MathFormula tex="x &lt; -X" /></td><td><MathFormula tex="e^{x} \to 0" /></td></tr>
                <tr><th><MathFormula tex="x \to \infty" /></th><td><MathFormula tex="|x| &gt; X" />，两端都查</td><td><MathFormula tex="\frac{1}{x}" />、<MathFormula tex="\frac{1}{x^{2}}" /> 的两端都趋于 0</td></tr>
              </tbody>
            </table>
        <figure><img src="../assets/plots/limit-arctan.svg" alt="反正切曲线向右逼近 π/2，向左逼近负 π/2。">
              <figcaption>课堂图解 · <MathFormula tex="\arctan x" /> 在右端趋于 <MathFormula tex="\frac{\pi}{2}" />，在左端趋于 <MathFormula tex="-\frac{\pi}{2}" />。两端高度不同，所以 <MathFormula tex="x \to \infty" /> 时没有共同极限。<a class="tc" :href="replay(798)">板书 13:18</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="epsilon-delta" data-group="极限的定义">
    <h2>靠近一个点 · <MathFormula tex="\varepsilon \text{–}\delta" /> 定义</h2>
    <p>现在把横轴上的目标固定为 <MathFormula tex="x_{0}" />。先在纵轴指定容许误差 <MathFormula tex="\varepsilon" />，再在横轴找出半径 <MathFormula tex="\delta" />，使 <MathFormula tex="x" /> 从任意一侧靠近 <MathFormula tex="x_{0}" /> 时，函数值都落在指定的误差带内。</p>
    <PurposeCard ask="不看那一点本身，怎样说清函数在它附近趋于多少？">函数在该点可以没有定义。这个定义只要求，自变量离目标点足够近时，函数值就能达到你指定的任意精度。</PurposeCard>
    <p class="definition"><b><MathFormula tex="\lim\limits_{x\to x_0} f(x) = A" /></b>　任给 <MathFormula tex="\varepsilon &gt; 0" />，都存在 <MathFormula tex="\delta &gt; 0" />，使定义域内每个满足 <MathFormula tex="0 &lt; |x - x_{0}| &lt; \delta" /> 的 <MathFormula tex="x" />，都有 <MathFormula tex="|f(x) - A| &lt; \varepsilon" />。这里假定定义域中有点可以任意接近 <MathFormula tex="x_{0}" />。<a class="tc" :href="replay(1026)">定义 17:06</a></p>
    <p><b>横着读</b>　<MathFormula tex="x" /> 落在 <MathFormula tex="(x_{0} - \delta , x_{0} + \delta )" /> 里，挖掉正中间的 <MathFormula tex="x_{0}" />。<br><b>竖着读</b>　<MathFormula tex="|f(x) - A| &lt; \varepsilon" /> 等价于 <MathFormula tex="A - \varepsilon &lt; f(x) &lt; A + \varepsilon" />。<MathFormula tex="A" /> 是目标高度，绝对值量的是距离。<a class="tc" :href="replay(1237)">几何意义 20:37</a></p>
  </section>

  <section id="removable-hole" data-group="从定义与图像求极限">
    <h2>例 1 · 图上缺一个点，怎样证明极限？</h2>
    <LessonExample label="例 1">
      <p>求 <MathFormula tex="\lim\limits_{x\to 1}\frac{x^{2}-1}{x-1}" />，并用定义证明。</p>
      <small><a class="tc" :href="replay(1305)">21:45</a></small>
      <template #solution>
        <p>直接代入 1 会得到 <MathFormula tex="\frac{0}{0}" />。极限只检查 1 附近且 <MathFormula tex="x \ne 1" /> 的地方，那里可以约去 <MathFormula tex="x - 1" />。<a class="tc" :href="replay(1305)">原题 21:45</a></p>
        <figure><img src="../assets/plots/limit-hole.svg" alt="直线 y=x+1 在 (1,2) 处为空心点。两条竖线之间的曲线在水平误差带内。">
              <figcaption>课堂例题图解 · 取 <MathFormula tex="\varepsilon = 0.2" />。横坐标在 0.8 与 1.2 之间且 <MathFormula tex="x \ne 1" /> 时，高度一定在 1.8 与 2.2 之间。<a class="tc" :href="replay(1379)">约分与作图 22:59</a></figcaption></figure>
        <p><b>按定义证明</b>　任给 <MathFormula tex="\varepsilon &gt; 0" />，取 <MathFormula tex="\delta = \varepsilon" />。当 <MathFormula tex="0 &lt; |x - 1| &lt; \delta" /> 时，函数等于 <MathFormula tex="x + 1" />，故 <MathFormula tex="|f(x) - 2| = |x + 1 - 2| = |x - 1| &lt; \varepsilon" />。因此极限等于 2。<a class="tc" :href="replay(1590)">板书 26:30</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="trig-and-exponential" data-group="从定义与图像求极限">
    <h2>例 2、3 · 从曲线读极限</h2>
    <LessonExample label="例 2">
      <p>求 <MathFormula tex="x\to x_0" /> 时 <MathFormula tex="\sin x" /> 和 <MathFormula tex="\cos x" /> 的极限，再取 <MathFormula tex="x_0=\frac{\pi}{6}" /> 读出具体数值。</p>
      <small><a class="tc" :href="replay(1658)">27:38</a></small>
      <template #solution>
        <p><MathFormula tex="x \to x_{0}" /> 时，<MathFormula tex="\sin x \to \sin x_{0}" />，<MathFormula tex="\cos x \to \cos x_{0}" />。在横轴选定 <MathFormula tex="x_{0}" />，沿曲线从两侧靠近，读到同一个高度。<a class="tc" :href="replay(1658)">正弦图 27:38</a></p>
        <figure class="example-plot"><img src="../assets/plots/limits-trig.svg" alt="竖线 x=π/6 与正弦、余弦两条曲线相交，分别标出两种高度。"><figcaption>例 2 取 <MathFormula tex="x_{0} = \frac{\pi}{6}" />。沿正弦曲线从两侧走到竖线，读到 <MathFormula tex="\frac{1}{2}" />；沿余弦曲线走，读到 <MathFormula tex="\frac{\sqrt{3}}{2}" />。</figcaption></figure>
        <details><summary>例 2 怎样写成 <MathFormula tex="\varepsilon \text{–}\delta" /> 证明？</summary><p>以正弦为例，角用弧度表示。由和差化积与 <MathFormula tex="|\sin t| \le |t|" />，得到 <MathFormula tex="|\sin x - \sin x_{0}| = 2|\cos (\frac{x+x_{0}}{2} ) \sin (\frac{x-x_{0}}{2} )| \le |x-x_{0}|" />。取 <MathFormula tex="\delta = \varepsilon" /> 即可。余弦作差后，把前一个因子换成 <MathFormula tex="|\sin (\frac{x+x_{0}}{2} )|" />，同样至多为 1。</p></details>
      </template>
    </LessonExample>
    <LessonExample label="例 3">
      <p>已知 <MathFormula tex="a&gt;0" /> 且 <MathFormula tex="a\ne1" />，画出一条递增和一条递减的指数曲线，判断 <MathFormula tex="\lim_{x\to0}a^x" />。</p>
      <small><a class="tc" :href="replay(1750)">29:10</a></small>
      <template #solution>
        <p><MathFormula tex="x \to 0" /> 时，<MathFormula tex="a^{x} \to 1" />（<MathFormula tex="a &gt; 0" />，<MathFormula tex="a \ne 1" />）。观察 <MathFormula tex="e^{x}" /> 与 <MathFormula tex="e^{-x}" />，一条递增、一条递减，都经过 <MathFormula tex="(0, 1)" />。<a class="tc" :href="replay(1750)">两张图 29:10</a></p>
        <figure class="example-plot"><img src="../assets/plots/limits-exponential.svg" alt="递增和递减的两条指数曲线相交于 (0,1)。"><figcaption>例 3 沿实线 <MathFormula tex="e^{x}" /> 或虚线 <MathFormula tex="e^{-x}" /> 走向纵轴，两侧最终都靠近高度 1。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="point-value" data-group="从定义与图像求极限">
    <h2>改动一个点，会改变极限吗？</h2>
    <LessonExample label="板书题">
      <p>第一种情形中，<MathFormula tex="f(x)=x" />，但 <MathFormula tex="f(1)" /> 无定义。第二种情形中，<MathFormula tex="x\ne1" /> 时 <MathFormula tex="f(x)=x^2" />，且另给 <MathFormula tex="f(1)=2" />。画出两幅图，分别比较点值与 <MathFormula tex="\lim_{x\to1}f(x)" />。</p>
      <small><a class="tc" :href="replay(1886)">31:26</a></small>
      <template #solution>
        <p>在 <MathFormula tex="x = 1" /> 处读两个量。求 <MathFormula tex="f(1)" /> 时，看竖线 <MathFormula tex="x = 1" /> 上的实心点；求极限时，沿两侧的曲线靠近这条竖线，读趋近的高度。<a class="tc" :href="replay(1886)">板书 31:26</a></p>
        <p>图中用直线和抛物线分别举例，箭头表示从两侧靠近。</p>
        <div class="point-pair">
        <figure class="example-plot"><img src="../assets/plots/point-undefined.svg" alt="直线 y=x 在 (1,1) 处挖空，两边的箭头都指向这个空心点。"><figcaption>① <MathFormula tex="x \ne 1" /> 时 <MathFormula tex="f(x) = x" />，<MathFormula tex="x = 1" /> 时没有定义。空心圆表示这点没有取到；从左右沿直线靠近，极限仍是 1。</figcaption></figure>
        <figure class="example-plot"><img src="../assets/plots/point-redefined.svg" alt="抛物线 y=x² 在 (1,1) 处空心，同一竖线上 (1,2) 是实心点，两侧的曲线都趋向高度 1。"><figcaption>② <MathFormula tex="x \ne 1" /> 时 <MathFormula tex="f(x) = x^{2}" />，另规定 <MathFormula tex="f(1) = 2" />。沿抛物线走向空心圆，两侧都趋于 1；恰好取 <MathFormula tex="x = 1" /> 时，读上方实心点，函数值为 2。</figcaption></figure>
        </div>
        <p><b>用数字检查第二幅图。</b> 从左取 <MathFormula tex="x = 0.99" />，得 0.9801；从右取 <MathFormula tex="x = 1.01" />，得 1.0201。继续缩小距离时，<MathFormula tex="|x^{2} - 1| = |x - 1| \cdot |x + 1|" />，前一项趋于 0，后一项趋于 2，所以 <MathFormula tex="x^{2}" /> 趋于 1。定义中的 <MathFormula tex="0 &lt; |x - 1|" /> 排除了 <MathFormula tex="x = 1" />，所以单独规定的 <MathFormula tex="f(1) = 2" /> 不参与极限计算。</p>
      </template>
    </LessonExample>
  </section>

  <section id="one-sided" data-group="定理">
    <h2>左右极限判别定理与例 4</h2>
    <p>从 <MathFormula tex="x_{0}" /> 的右边靠近，记作 <MathFormula tex="x \to x_{0}^{+}" />，只查 <MathFormula tex="x_{0} &lt; x &lt; x_{0} + \delta" />。从左边靠近，记作 <MathFormula tex="x \to x_{0}^{-}" />，只查 <MathFormula tex="x_{0} - \delta &lt; x &lt; x_{0}" />。上标指横轴上的来向。<a class="tc" :href="replay(2166)">右极限 36:06</a> · <a class="tc" :href="replay(2240)">左极限 37:20</a></p>
    <PurposeCard ask="左右两边式子不同时，怎样判断极限存不存在？">分别从左边和右边靠近，各求一个极限，再比较是否相等。处理分段函数的分界点主要靠它。</PurposeCard>
    <div class="theorem">
    <h3>定理 · 左右极限判别</h3>
    <p>当点的两侧都有定义域中的点任意靠近它时，双侧极限等于 <MathFormula tex="A" />，当且仅当左极限和右极限都等于 <MathFormula tex="A" />。<a class="tc" :href="replay(2308)">判据 38:28</a></p>
    </div>
    <LessonExample label="例 4">
      <p>已知 <MathFormula tex="f(x)=\begin{cases}x^2 &amp; x&lt;0\\0 &amp; x=0\\2^x &amp; x&gt;0\end{cases}" />。求在原点的左极限、右极限，判断双侧极限是否存在。</p>
      <small><a class="tc" :href="replay(2377)">39:37</a></small>
      <template #solution>
        <table><caption>例 4　在 0 的两侧分别读哪一段？</caption>
              <thead><tr><th>输入</th><th><MathFormula tex="f(x)" /></th><th>读出的高度</th></tr></thead><tbody>
                <tr><th><MathFormula tex="x &lt; 0" /></th><td><MathFormula tex="x^{2}" /></td><td>从左靠近，趋于 0</td></tr>
                <tr><th><MathFormula tex="x = 0" /></th><td>0</td><td>点值 <MathFormula tex="f(0) = 0" /></td></tr>
                <tr><th><MathFormula tex="x &gt; 0" /></th><td><MathFormula tex="2^{x}" /></td><td>从右靠近，趋于 1</td></tr>
              </tbody></table>
        <figure><img src="../assets/plots/limit-sides.svg" alt="抛物线的左半支抵达原点，右侧指数曲线在 (0,1) 处空心。">
              <figcaption>课堂例题图解 · 左右两支各自有极限，却差了一个单位，所以 <MathFormula tex="\lim\limits_{x\to 0} f(x)" /> 不存在。<a class="tc" :href="replay(2377)">例 4 39:37</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="properties" data-group="定理">
    <h2>函数极限的性质定理</h2>
    <p>趋近方式共有六种：<MathFormula tex="+\infty" />、<MathFormula tex="-\infty" />、<MathFormula tex="\infty" />、<MathFormula tex="x_{0}^{+}" />、<MathFormula tex="x_{0}^{-}" />、<MathFormula tex="x_{0}" />。选定同一种趋近方式，以下性质都适用。“最终”在有限点附近指 <MathFormula tex="x" /> 足够靠近目标点，在无穷远处指 <MathFormula tex="x" /> 走得足够远。<a class="tc" :href="replay(2445)">板书 40:45</a></p>
    <PurposeCard ask="用不同方法求极限，会不会得到不同答案？">不会。只要极限存在，答案就只有一个，可以放心选最简便的方法。</PurposeCard>
    <div class="theorem">
    <h3>唯一性</h3>
    <p>在同一趋近方式下，若函数极限存在，则极限值唯一。</p>
    </div>
    <LessonExample label="板书题">
      <p><MathFormula tex="\arctan x" /> 两端的极限不同，与唯一性矛盾吗？</p>
      <template #solution>
        <p>例如 <MathFormula tex="\arctan x" /> 在 <MathFormula tex="+\infty" /> 与 <MathFormula tex="-\infty" /> 处的趋近方式不同，两端可以有不同的极限。</p>
      </template>
    </LessonExample>
    <PurposeCard ask="函数有极限，能保证它在附近不会冲到无穷大吗？">能，但只保证目标点附近。估计误差时，常用它给某个因子找一个固定的上界。</PurposeCard>
    <div class="theorem">
    <h3>局部有界性</h3>
    <p>若函数趋于有限的 <MathFormula tex="A" />，则在这一趋近过程中，函数值最终有界。</p>
    </div>
    <LessonExample label="板书题">
      <p>已知 <MathFormula tex="f(x)\to A" />，用极限定义找出函数值最终满足的上界。</p>
      <small><a class="tc" :href="replay(2519)">41:59</a></small>
      <template #solution>
        <p>若极限 <MathFormula tex="A" /> 有限，取 <MathFormula tex="\varepsilon = 1" />，最终就有 <MathFormula tex="|f(x)| &lt; |A| + 1" />。<a class="tc" :href="replay(2519)">板书 41:59</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="只知道极限是正数，能知道附近函数值的正负吗？">能。靠近目标点时，函数值和极限同号。后面判断极值、讨论符号时经常用到。</PurposeCard>
    <div class="theorem">
    <h3>局部保号性</h3>
    <p>若函数极限为正，则函数值最终为正；若极限为负，则函数值最终为负。</p>
    </div>
    <LessonExample label="板书题">
      <p>若 <MathFormula tex="A&gt;0" />，怎样选误差保证函数值最终为正？若只知道函数值最终为正，极限一定为正吗？</p>
      <small><a class="tc" :href="replay(2679)">44:39</a></small>
      <template #solution>
        <p>若 <MathFormula tex="A &gt; 0" />，取 <MathFormula tex="\varepsilon = \frac{A}{2}" />，最终 <MathFormula tex="f(x) &gt; \frac{A}{2} &gt; 0" />。反过来，若最终 <MathFormula tex="f(x) &gt; 0" /> 且极限存在，只能推出 <MathFormula tex="A \ge 0" />。<a class="tc" :href="replay(2679)">板书 44:39</a></p>
      </template>
    </LessonExample>
    <PurposeCard ask="函数值有大小关系，极限的大小关系怎样？">大小顺序会保留，但严格的大于可能变成相等。由函数值的范围可以推出极限的范围。</PurposeCard>
    <div class="theorem">
    <h3>保不等式性</h3>
    <p>在同一趋近方式下，若 <MathFormula tex="f(x) \to A" />、<MathFormula tex="g(x) \to B" /> 且最终 <MathFormula tex="f(x) \le g(x)" />，则 <MathFormula tex="A \le B" />。</p>
    </div>
    <LessonExample label="板书题">
      <p>对 <MathFormula tex="x&gt;0" />，比较 <MathFormula tex="\frac1{x^2+1}" /> 与 <MathFormula tex="\frac1{x^2}" />。当 <MathFormula tex="x\to+\infty" /> 时，两者的极限仍满足严格不等式吗？</p>
      <small><a class="tc" :href="replay(2816)">46:56</a></small>
      <template #solution>
        <p> <MathFormula tex="\frac{1}{x^{2}+1} &lt; \frac{1}{x^{2}}" />，但 <MathFormula tex="x \to +\infty" /> 时两者都趋于 0。<a class="tc" :href="replay(2816)">反例看严格小于号 46:56</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="heine" data-group="定理">
    <h2>海涅定理 · 用数列检验函数极限</h2>
    <PurposeCard ask="怎样证明一个函数没有极限？">把函数极限换成数列来检查。找到两列靠近目标点的数，若函数值趋于不同的结果，极限就不存在。</PurposeCard>
    <div class="theorem">
    <h3>海涅定理</h3>
    <p>设定义域中的点能任意接近 <MathFormula tex="x_{0}" />（且异于 <MathFormula tex="x_{0}" />）。<MathFormula tex="\lim\limits_{x\to x_0} f(x) = A" />，当且仅当对<b>每一列</b>趋于 <MathFormula tex="x_{0}" /> 的定义域内的点 <MathFormula tex="x_{n}" />（<MathFormula tex="x_{n} \ne x_{0}" />），都有 <MathFormula tex="f(x_{n}) \to A" />。<a class="tc" :href="replay(2958)">定理 49:18</a></p>
    </div>
    <p><b>用法</b>　已知函数极限，任选一列合格的输入都能得到相同的输出极限。反过来，要否定函数极限，找两列趋向同一点、输出却趋向不同值的输入就够了。</p>
    <LessonExample label="板书题">
      <p>用海涅定理判断 <MathFormula tex="\sin(\frac1x)" /> 在 <MathFormula tex="x\to0" /> 时是否有极限。</p>
      <small><a class="tc" :href="replay(3169)">52:49</a></small>
      <template #solution>
        <p><MathFormula tex="x \to 0" /> 时，<MathFormula tex="\sin (\frac{1}{x} )" /> 有没有极限？挑两列都从右边趋于 0 的输入，让正弦里的角分别落在零点和波峰上。<a class="tc" :href="replay(3169)">课堂图 52:49</a></p>
        <table><thead><tr><th>输入怎样选（<MathFormula tex="n \ge 1" />）</th><th>函数值怎样走</th></tr></thead><tbody>
              <tr><th><MathFormula tex="x_{n} = \frac{1}{n\pi}" /></th><td><MathFormula tex="\sin (n\pi ) = 0" />，恒在零点。</td></tr>
              <tr><th><MathFormula tex="x_{n} = \frac{1}{2n\pi +\frac{\pi}{2}}" /></th><td><MathFormula tex="\sin (2n\pi + \frac{\pi}{2} ) = 1" />，恒在波峰。</td></tr>
            </tbody></table>
        <figure><img src="../assets/plots/limit-oscillation.svg" alt="在 sin(1/x) 靠近 0 的一段曲线上，圆点在高度 0，三角标记在高度 1。">
              <figcaption>课堂例题图解 · 沿横轴向左读，两列标记都逼近 0，高度却始终不同。两列反例就足以否定同一个极限。<a class="tc" :href="replay(3306)">板书 55:06</a></figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>用同一判据判断 <MathFormula tex="\sin x" /> 在 <MathFormula tex="x\to+\infty" /> 时是否有极限。</p>
      <small><a class="tc" :href="replay(3415)">56:55</a></small>
      <template #solution>
        <p>同一方法也能检验 <MathFormula tex="\sin x" /> 在无穷远处的极限。让输入取 <MathFormula tex="n\pi" /> 和 <MathFormula tex="2n\pi + \frac{\pi}{2}" />，两列都趋于 <MathFormula tex="+\infty" />，输出仍分别等于 0 和 1，所以 <MathFormula tex="\sin x" /> 在 <MathFormula tex="+\infty" /> 处也没有极限。<a class="tc" :href="replay(3415)">板书 56:55</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="programming" data-group="程序应用">
    <h2>程序应用 · 动画切换时位置会跳变吗？</h2>
    <LessonExample label="程序题">
      <p>做一段两秒的位移动画。前一秒以每秒 100 像素向右走，后一秒减速到每秒 40 像素。第二段该从哪儿画起，才能让物体在切换时保持位置连续？</p>
      <template #solution>
        <p>第一段 <MathFormula tex="p(t) = 100t" />，靠近第 1 秒时位置趋于 100。第二段从 100 像素接着走，写成 <MathFormula tex="p(t) = 100 + 40(t - 1)" />，它的右极限也是 100，切换时的实际位置 <MathFormula tex="p(1)" /> 同样为 100。如果漏掉开头的 100，右极限就变成 0，画面会突然跳回起点。</p>
        <figure class="example-plot"><img src="../assets/plots/keyframe-position.svg" alt="连续方案的两段在第 1 秒的 100 像素处接上。虚线方案却从 0 像素重新出发。"><figcaption>读 <MathFormula tex="t = 1" /> 两侧。实线的斜率改变，但位置在 100 像素处接上。若第二段采用虚线，右侧位置会从 0 像素开始。</figcaption></figure>
        <details><summary>运行 Python，查看切换前后三帧</summary>
              <pre><code>def position(t):
    if t &lt; 1:
        return 100 * t
    return 100 + 40 * (t - 1)

for t in (0.99, 1.00, 1.01):
    print(f"{t:.2f}s  {position(t):.1f}px")</code></pre>
              <p>三帧依次是 99.0、100.0、100.4 像素。采样能帮你观察效果，两段公式的左右极限和点值相等才说明接缝处连续。</p>
            </details>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.point-pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); max-width: 590px; gap: 12px; }
.point-pair figure { margin: 0; }
section { padding: 23px 0; border-bottom: 1px solid var(--line); }
h2 { margin: 0 0 10px; font-size: 25px; line-height: 1.4; }
p { margin: 8px 0; }
a { font-size: .88em; }
.definition, figure, pre { background: var(--panel); }
.definition { padding: 12px 16px; border-left: 3px solid var(--accent); }
figure { max-width: 570px; margin: 14px 0; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
figure img { display: block; width: 100%; height: auto; }
figcaption { padding: 4px 12px 10px; font-size: .9em; color: var(--muted); }
table { width: 100%; border-collapse: collapse; margin: 12px 0; }
caption { text-align: left; font-weight: 600; margin-bottom: 5px; }
td, th { padding: 8px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); }
thead { background: var(--panel); }
details { margin: 10px 0; }
summary { cursor: pointer; color: var(--accent); }
pre { padding: 14px; overflow-x: auto; font-size: .92em; }
</style>
