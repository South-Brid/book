<script setup>
import PurposeCard from './PurposeCard.vue'
</script>

<template>
<article class="lesson-body">
<section id="definition" data-group="函数的概念">
    <h2>函数的定义与相等</h2>
    <p>给定非空数集 <MathFormula tex="D" />，每个 <MathFormula tex="x \in D" /> 必须恰好对应一个 <MathFormula tex="y" />。在坐标系里看，一条对应于允许输入的竖线，和函数图像恰好相交一次。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=136">板书 02:16</a></p>
    <p>从定义域 <MathFormula tex="D" /> 里取一个 <MathFormula tex="x" />，按规则 <MathFormula tex="f" /> 得到唯一的 <MathFormula tex="y" />。所有实际得到的 <MathFormula tex="y" /> 组成值域。判断两个函数是否相同，要看<strong>定义域和对应规则</strong>。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=678">板书 11:18</a></p>
    <LessonExample label="板书题">
      <p>逐组判断两个函数是否相同，说明定义域和对应规则。</p><ol><li><MathFormula tex="y = 2x" /> 和 <MathFormula tex="S = 2t" /></li><li>1 和 <MathFormula tex="x^{0}" /></li><li><MathFormula tex="\sqrt{x^{2}}" /> 和 <MathFormula tex="(\sqrt{x})^{2}" /></li></ol>
      <template #solution>
        <table><thead><tr><th>待比较的函数</th><th>怎么判断</th></tr></thead><tbody>
        <tr><td><MathFormula tex="y = 2x" /> 和 <MathFormula tex="S = 2t" /></td><td>输入都取实数时，换字母仍是同一个“乘 2”规则。</td></tr>
        <tr><td>1 和 <MathFormula tex="x^{0}" /></td><td>按课中约定，<MathFormula tex="x^{0}" /> 要求 <MathFormula tex="x \ne 0" />。即使都输出 1，定义域也不同。</td></tr>
        <tr><td><MathFormula tex="\sqrt{x^{2}}" /> 和 <MathFormula tex="(\sqrt{x})^{2}" /></td><td>前者是 <MathFormula tex="|x|" />，<MathFormula tex="x" /> 可取任意实数；后者是 <MathFormula tex="x" />，只在 <MathFormula tex="x \ge 0" /> 时有意义。取 <MathFormula tex="x = -2" /> 就能分清。</td></tr>
        </tbody></table>
        <figure class="example-plot"><img src="../assets/plots/root-domains.svg" alt="绝对值的 V 形覆盖整条实轴，另一函数只与右半支重合。"><figcaption>取 <MathFormula tex="x = -2" />，实线给出 2，虚线在这里没有定义。即使两图在右半边重合，两个函数的定义域仍然不同。</figcaption></figure>
      </template>
    </LessonExample>
    <details><summary>定义域从哪里来？函数怎样表示？</summary><p>实际问题先看情境允许哪些输入；只给算式时，取让算式在实数范围内有意义的所有输入。函数有三种常见的表示法：用公式描述规则，用表格列出对应值，用图像看变化。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=741">12:21</a></p></details>
  </section>

<section id="pieces" data-group="函数的概念">
    <h2>函数的表示法与例 1–3</h2>
    <p>公式、表格、图像都能表示对应规则。下面三个课堂例子都要按输入所在的区间读图。</p>
    <p>先在横轴上定位 <MathFormula tex="x" />，再看这一段怎样算。三者的定义域都是 <MathFormula tex="\mathbb{R}" />，值域各不相同。</p>
    <LessonExample label="例 1">
      <p>画出符号函数 <MathFormula tex="\operatorname{sgn}(x)" /> 的图像，并写出值域。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=769">12:49</a></small>
      <template #solution>
        <figure><img data-plot="sign" src="../assets/plots/sign.svg" alt="符号函数在负半轴取负一，原点取零，正半轴取一。"><figcaption><b>例 1　符号函数</b>　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=769">12:49</a><br>只问正负。<MathFormula tex="x &lt; 0" />、<MathFormula tex="x = 0" />、<MathFormula tex="x &gt; 0" /> 依次输出 <MathFormula tex="-1" />、0、1。值域 <MathFormula tex="\{-1, 0, 1\}" />。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 2">
      <p>画出 <MathFormula tex="y=|x|" /> 的图像，并写出值域。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=860">14:20</a></small>
      <template #solution>
        <figure><img data-plot="absolute" src="../assets/plots/absolute.svg" alt="绝对值函数是顶点在原点的 V 形。"><figcaption><b>例 2　绝对值</b>　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=860">14:20</a><br>读作到 0 的距离。负数取相反数，非负数取自身。值域 <MathFormula tex="[0, +\infty )" />。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 3">
      <p>画出取整函数 <MathFormula tex="y=\lfloor x\rfloor" /> 的图像，计算 <MathFormula tex="\lfloor3.2\rfloor" /> 和 <MathFormula tex="\lfloor-2.3\rfloor" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1128">18:48</a></small>
      <template #solution>
        <figure><img data-plot="floor" src="../assets/plots/floor.svg" alt="取整函数每级台阶左闭右开，负二点三在负三这一级。"><figcaption><b>例 3　取整函数</b>　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1128">18:48</a><br>课中记作 <MathFormula tex="[x]" />，即 <MathFormula tex="\lfloor x\rfloor" />。取不超过 <MathFormula tex="x" /> 的最大整数，<MathFormula tex="\lfloor 3.2\rfloor = 3" />，<MathFormula tex="\lfloor -2.3\rfloor = -3" />。值域 <MathFormula tex="\mathbb{Z}" />。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>当 <MathFormula tex="x=-0.5" /> 时，这三个函数分别取什么值？</p>
      <template #solution>
        <p><b>读图练习</b>　代入 <MathFormula tex="-0.5" />：符号函数取 <MathFormula tex="-1" />，绝对值取 0.5，向下取整取 <MathFormula tex="-1" />。最后一个答案来自 <MathFormula tex="-1 \le -0.5 &lt; 0" />。</p>
      </template>
    </LessonExample>
  </section>

<section id="combine" data-group="运算、复合与反函数">
    <h2>四则运算与复合函数</h2>
    <p>加、减、乘都取两个函数定义域的交集。做除法，还要删去使分母等于 0 的输入。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1225">板书 20:25</a></p>
    <p>复合函数 <MathFormula tex="y = f(g(x))" /> 要过两道关：先能算出 <MathFormula tex="g(x)" />，再确认这个输出属于 <MathFormula tex="f" /> 的定义域。例如，<MathFormula tex="\sin u" /> 接受任意实数 <MathFormula tex="u" />，而 <MathFormula tex="\sqrt{u}" /> 要求 <MathFormula tex="u \ge 0" />。</p>
    <LessonExample label="板书题">
      <p>写出 <MathFormula tex="\sin (\frac{x^{2}+1}{2} )" /> 从内到外的运算顺序，并说明输入条件。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1339">22:19</a></small>
      <template #solution>
        <p><MathFormula tex="x \to \frac{x^{2}+1}{2} \to \sin" />　<MathFormula tex="x \in \mathbb{R}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1339">22:19</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>写出 <MathFormula tex="\sqrt{-1-x^{2}}" /> 从内到外的运算顺序，并说明输入条件。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1516">25:16</a></small>
      <template #solution>
        <p>先算 <MathFormula tex="-1-x^{2}" />，再试着开平方。　内层总是负数，没有实数输入可用。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1516">25:16</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 4">
      <p>已知 <MathFormula tex="0\le x\le\frac{\pi}{2}" />，写出 <MathFormula tex="\sqrt{\sin x}" /> 的复合过程，求内层函数的取值范围。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1562">26:02</a></small>
      <template #solution>
        <p><MathFormula tex="x \to \sin x \to" /> 开平方　题设 <MathFormula tex="x \in [0, \frac{\pi}{2} ]" />，内层输出在 <MathFormula tex="[0, 1]" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1562">26:02</a></p>
        <figure class="example-plot"><img src="../assets/plots/compose-sine.svg" alt="从 0 到 π/2 的两条曲线分别表示正弦值和对它开平方后的值。"><figcaption>例 4 取 <MathFormula tex="x = \frac{\pi}{6}" />。沿竖线先读出 <MathFormula tex="\sin x = \frac{1}{2}" />，再读出 <MathFormula tex="\sqrt{\sin x} = \sqrt{\frac{1}{2} }" />。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>写出 <MathFormula tex="\ln (\sin (\sqrt{x}))" /> 从内到外的运算顺序，并说明输入条件。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1647">27:27</a></small>
      <template #solution>
        <p><MathFormula tex="x \to \sqrt{x} \to \sin \to \ln" />　<MathFormula tex="x \ge 0" /> 且 <MathFormula tex="\sin (\sqrt{x}) &gt; 0" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=1647">27:27</a></p>
      </template>
    </LessonExample>
  </section>

<section id="inverse" data-group="运算、复合与反函数">
    <h2>反函数：从 <MathFormula tex="y" /> 倒推 <MathFormula tex="x" /></h2>
    <PurposeCard ask="已知结果，怎样倒推出原来的输入？">函数由输入算输出，反函数由输出找回输入。只有每个输出对应唯一的输入，才倒推得回去。</PurposeCard>
    <p>若原函数值域中的每个 <MathFormula tex="y" /> 都恰好来自一个 <MathFormula tex="x" />，则定义 <MathFormula tex="f^{-1}(y) = x" />。它把值域映回定义域。交换图上各点的两个坐标，原图就关于 <MathFormula tex="y = x" /> 映成反函数图像。</p>
    <LessonExample label="板书题">
      <p>求 <MathFormula tex="y=2x" /> 的反函数。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2239">37:19</a></small>
      <template #solution>
        <p>从 <MathFormula tex="y = 2x" /> 解出 <MathFormula tex="x = \frac{y}{2}" />，再交换字母写成 <MathFormula tex="y = \frac{x}{2}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2239">板书 37:19</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>在实数范围上，<MathFormula tex="y=x^2" /> 有反函数吗？怎样限制定义域才可以取反函数？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2450">40:50</a></small>
      <template #solution>
        <p>在 <MathFormula tex="\mathbb{R}" /> 上，<MathFormula tex="(-1)^{2}" /> 和 <MathFormula tex="1^{2}" /> 都等于 1。倒推会得到两个输入。把平方函数限制到 <MathFormula tex="[0, +\infty )" /> 就能唯一倒推。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2450">40:50</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>求 <MathFormula tex="y = 2x - 1" /> 的反函数，并写出反函数的定义域。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2626">43:46</a></small>
      <template #solution>
        <p><MathFormula tex="2x = y + 1" />，所以 <MathFormula tex="f^{-1}(x) = \frac{x+1}{2}" />。　反函数的定义域为 <MathFormula tex="\mathbb{R}" />　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2626">43:46</a>。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>求 <MathFormula tex="y = \sqrt{x}" /> 的反函数，并写出反函数的定义域。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2718">45:18</a></small>
      <template #solution>
        <p><MathFormula tex="x = y^{2}" />，所以 <MathFormula tex="f^{-1}(x) = x^{2}" />，只取右半支。　反函数的定义域为 <MathFormula tex="[0, +\infty )" />　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2718">45:18</a>。</p>
        <figure><img data-plot="root" src="../assets/plots/root.svg" alt="平方根及其反函数右半支平方曲线关于 y 等于 x 对称。"><figcaption><MathFormula tex="(4, 2)" /> 在 <MathFormula tex="y = \sqrt{x}" /> 上，<MathFormula tex="(2, 4)" /> 就在反函数上。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 5">
      <p>求 　<MathFormula tex="y = 2x^{3} + 1" /> 的反函数，并写出反函数的定义域。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2896">48:16</a></small>
      <template #solution>
        <p><MathFormula tex="x^{3} = \frac{y-1}{2}" />，所以 <MathFormula tex="f^{-1}(x) = \sqrt[3]{\frac{x-1}{2} }" />。　反函数的定义域为 <MathFormula tex="\mathbb{R}" />　<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=2896">48:16</a>。</p>
        <p>例 5 的关键一步是开立方：<MathFormula tex="2x^{3} = y-1" />，因此每一个实数 <MathFormula tex="y" /> 都恰好对应一个实数 <MathFormula tex="x" />。交换记号后，反函数的输入仍可取遍 <MathFormula tex="\mathbb{R}" />。</p>
        <figure class="example-plot"><img src="../assets/plots/inverse-cubic.svg" alt="三次函数与它的反函数关于虚线 y=x 互为镜像，标出互换的 (0,1) 和 (1,0)。"><figcaption>例 5　原函数把 0 送到 1，反函数把 1 送回 0。将 <MathFormula tex="(0, 1)" /> 关于虚线 <MathFormula tex="y = x" /> 翻过去，恰好落在 <MathFormula tex="(1, 0)" />。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

<section id="properties" data-group="函数的性质">
    <h2>有界性、单调性与反函数的单调性</h2>
    <LessonExample label="板书题">
      <p>比较 <MathFormula tex="\sin x" /> 和 <MathFormula tex="e^x" /> 在实轴上的有界性。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3170">52:50</a></small>
      <template #solution>
        <p>先用两条水平线夹住 <MathFormula tex="\sin x" />：<MathFormula tex="-1 \le \sin x \le 1" />。改看 <MathFormula tex="e^{x}" />，沿横轴向右总能超过给定的上界。有界性也取决于所选的区间。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3170">板书 52:50</a></p>
      </template>
    </LessonExample>
    <h3>有界</h3>
    <p>在指定范围内，找一个固定的 <MathFormula tex="M &gt; 0" />，使所有 <MathFormula tex="|f(x)| \le M" />。上下界都要有。</p>
    <LessonExample label="板书题">
      <p><MathFormula tex="\frac1x" /> 在 <MathFormula tex="(1,2)" /> 和 <MathFormula tex="0&lt;x\le1" /> 上分别有界吗？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3483">58:03</a></small>
      <template #solution>
        <p><b>板书</b>　<MathFormula tex="\frac{1}{x}" /> 在 <MathFormula tex="(1, 2)" /> 上介于 <MathFormula tex="\frac{1}{2}" /> 和 1 之间；在 <MathFormula tex="(0, 1]" /> 上，<MathFormula tex="x" /> 越靠近 0，函数值能越大。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3483">58:03</a></p>
        <figure class="example-plot"><img src="../assets/plots/bounded-reciprocal.svg" alt="1/x 靠近 0 时急剧升高，而在 1 和 2 之间保持在高度 1/2 与 1 之间。"><figcaption>沿曲线从 2 往左读。在 <MathFormula tex="(1, 2)" /> 内，<MathFormula tex="\frac{1}{2} &lt; \frac{1}{x} &lt; 1" />；进入 <MathFormula tex="(0, 1]" /> 后，<MathFormula tex="x" /> 取 <MathFormula tex="\frac{1}{10}" />、<MathFormula tex="\frac{1}{100}" />，函数值就达到 10、100，并能继续增大。</figcaption></figure>
      </template>
    </LessonExample>
    <h3>单调</h3>
    <p>同一区间任取 <MathFormula tex="x_{1} &lt; x_{2}" />，比 <MathFormula tex="f(x_{1})" /> 和 <MathFormula tex="f(x_{2})" />。</p>
    <PurposeCard ask="怎样快速判断一个函数有没有反函数？">不必逐个检查输出是否重复。只要函数一路上升或一路下降，就一定能倒推，反函数的升降方向也随之确定。</PurposeCard>
    <div class="theorem">
    <h3>定理 · 严格单调函数的反函数</h3>
    <p>若 <MathFormula tex="f" /> 在区间 <MathFormula tex="I" /> 上严格单调，则它在值域 <MathFormula tex="f(I)" /> 上有反函数。<MathFormula tex="f" /> 严格递增时，反函数也严格递增；严格递减时，反函数也严格递减。</p>
    </div>
    <LessonExample label="板书题">
      <p>由 <MathFormula tex="x^3" /> 的单调性判断 <MathFormula tex="\sqrt[3]{x}" /> 的单调性。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3615">60:15</a></small>
      <template #solution>
        <p>在 <MathFormula tex="\mathbb{R}" /> 上，<MathFormula tex="x^{3}" /> 严格递增，因此每个输出都能唯一倒推，反函数 <MathFormula tex="\sqrt[3]{x}" /> 也严格递增。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3615">60:15</a></p>
      </template>
    </LessonExample>
  </section>

<section id="trig" data-group="函数的性质">
    <h2>例 6 · 在单调区间上取反函数</h2>
    <LessonExample label="例 6">
      <p>写出反正弦、反余弦、反正切和反余切的定义域、主值范围和单调性，求 <MathFormula tex="\arcsin(\frac12)" />、<MathFormula tex="\arccos 0" />、<MathFormula tex="\arctan 1" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3826">63:46</a></small>
      <template #solution>
        <p><MathFormula tex="\sin x" /> 在整条实轴上会反复取到同一个值。截取 <MathFormula tex="[-\frac{\pi}{2} , \frac{\pi}{2} ]" /> 这一段，把每个正弦值对应到唯一的角；余弦则选 <MathFormula tex="[0, \pi ]" /> 上递减的那一段。</p>
        <p><b><MathFormula tex="\arcsin x" /></b>　输入 <MathFormula tex="[-1, 1]" />，角度落在 <MathFormula tex="[-\frac{\pi}{2} , \frac{\pi}{2} ]" />，函数递增。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3826">63:46</a></p>
        <p><b><MathFormula tex="\arccos x" /></b>　输入 <MathFormula tex="[-1, 1]" />，角度落在 <MathFormula tex="[0, \pi ]" />，函数递减。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=3917">65:17</a></p>
        <details><summary>怎样计算 <MathFormula tex="\arcsin (\frac{1}{2} )" />？</summary><p><MathFormula tex="\sin (\frac{\pi}{6} ) = \frac{1}{2}" />，且 <MathFormula tex="\frac{\pi}{6}" /> 在 <MathFormula tex="[-\frac{\pi}{2} , \frac{\pi}{2} ]" /> 里，所以答案是 <MathFormula tex="\frac{\pi}{6}" />。<MathFormula tex="\frac{5\pi}{6}" /> 的正弦也等于 <MathFormula tex="\frac{1}{2}" />，但它超出主值范围。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4008">66:48</a></p></details>
        <p><MathFormula tex="\arccos 0 = \frac{\pi}{2}" />，<MathFormula tex="\arccos 1 = 0" />。把所得角度代回 <MathFormula tex="\cos" />，就能检验。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4116">板书 68:36</a></p>
        <p><b><MathFormula tex="\arctan x" /></b>　输入 <MathFormula tex="\mathbb{R}" />，角度落在 <MathFormula tex="(-\frac{\pi}{2} , \frac{\pi}{2} )" />，函数递增。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4367">72:47</a></p>
        <p><MathFormula tex="\arctan 1 = \frac{\pi}{4}" />，<MathFormula tex="\arctan (\frac{\sqrt{3}}{3} ) = \frac{\pi}{6}" />。<MathFormula tex="x" /> 向正无穷增大时，<MathFormula tex="\arctan x" /> 接近 <MathFormula tex="\frac{\pi}{2}" />，但取不到它。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4384">板书 73:04</a></p>
        <p><b><MathFormula tex="\operatorname{arccot} x" /></b>　输入 <MathFormula tex="\mathbb{R}" />，角度落在 <MathFormula tex="(0, \pi )" />，按本课约定，函数递减。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4515">75:15</a></p>
        <figure style="max-width:620px"><img data-plot="trig" src="../assets/plots/trig.svg" alt="反正弦递增、反余弦递减，均含两端点。反正切递增、反余切递减，曲线两端趋向水平渐近线。"><figcaption>实心点表示能取到的端点。下排虚线是水平渐近线，对应主值区间的开端点。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

<section id="parity" data-group="函数的性质">
    <h2>奇偶性与周期性</h2>
    <h3>奇偶</h3>
    <p>先看定义域是否关于 0 对称。奇函数满足 <MathFormula tex="f(-x) = -f(x)" />，图像关于原点对称；偶函数满足 <MathFormula tex="f(-x) = f(x)" />，关于纵轴对称。</p>
    <LessonExample label="板书题">
      <p>判断 <MathFormula tex="\sin x" /> 与 <MathFormula tex="\frac1{1+x^2}" /> 的奇偶性。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4726">78:46</a></small>
      <template #solution>
        <p><b>板书</b>　<MathFormula tex="\sin x" /> 是奇函数，<MathFormula tex="\frac{1}{1+x^{2}}" /> 是偶函数。若奇函数在 0 有定义，则 <MathFormula tex="f(0) = 0" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4726">78:46</a></p>
      </template>
    </LessonExample>
    <details><summary>奇偶运算速记</summary><p>在共同的对称定义域上，奇 <MathFormula tex="+" /> 奇仍为奇，偶 <MathFormula tex="+" /> 偶仍为偶。奇 <MathFormula tex="\times" /> 奇为偶，奇 <MathFormula tex="\times" /> 偶为奇，偶 <MathFormula tex="\times" /> 偶为偶。复合时从内向外代入 <MathFormula tex="-x" />，例如奇函数套奇函数仍为奇。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=4846">80:46</a></p></details>
    <LessonExample label="板书题">
      <p>若奇函数在 <MathFormula tex="0" /> 处有定义，求 <MathFormula tex="f(0)" />。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5028">83:48</a></small>
      <template #solution>
        <p>若奇函数在 0 有定义，令 <MathFormula tex="x = 0" /> 得 <MathFormula tex="f(0) = -f(0)" />，于是 <MathFormula tex="f(0) = 0" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5028">板书 83:48</a></p>
      </template>
    </LessonExample>
    <h3>周期</h3>
    <p>平移 <MathFormula tex="T &gt; 0" /> 后定义域和函数值都重复。若存在最小的正周期，通常把它称作周期。</p>
    <LessonExample label="板书题">
      <p>求 <MathFormula tex="\sin x" /> 与 <MathFormula tex="\tan x" /> 的最小正周期。常数函数是否有最小正周期？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5206">86:46</a></small>
      <template #solution>
        <p><b>板书</b>　<MathFormula tex="\sin x" /> 的最小正周期为 <MathFormula tex="2\pi" />，<MathFormula tex="\tan x" /> 的为 <MathFormula tex="\pi" />；常数函数的任意正数都是周期。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5206">86:46</a></p>
        <figure class="example-plot"><img src="../assets/plots/symmetry-period.svg" alt="正弦绕原点对称，两个相邻波峰相隔 2π；虚线 1/(1+x²) 关于纵轴对称。"><figcaption>实线绕原点转半圈后重合，相邻波峰的横坐标相差 <MathFormula tex="2\pi" />。虚线在 <MathFormula tex="x" /> 和 <MathFormula tex="-x" /> 处等高，左右两半关于纵轴对称。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书题">
      <p>函数在有理数处取 1，在无理数处取 0。它有没有周期？有没有最小正周期？</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5388">89:48</a></small>
      <template #solution>
        <p>狄利克雷函数在有理数处取 1，在无理数处取 0。加上任意正有理数 <MathFormula tex="T" />，都不改变有理性，因此 <MathFormula tex="T" /> 是周期。<MathFormula tex="\frac{T}{2}" /> 仍是正有理数，还能更小。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5388">89:48</a></p>
      </template>
    </LessonExample>
  </section>

<section id="elementary" data-group="初等函数">
    <h2>基本初等函数与初等函数</h2>
    <LessonExample label="板书题">
      <p>将 <MathFormula tex="x^2" />、<MathFormula tex="e^x" />、<MathFormula tex="\ln x" /> 和 <MathFormula tex="\sin x" /> 归入基本初等函数的相应类别，并说明指数与对数的关系。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5536">92:16</a></small>
      <template #solution>
        <table><thead><tr><th>基本类型</th><th>课堂例子与读图要点</th></tr></thead><tbody>
        <tr><th>常数、幂</th><td><MathFormula tex="y = c" /> 是水平线。<MathFormula tex="x" />、<MathFormula tex="x^{2}" />、<MathFormula tex="x^{3}" />、<MathFormula tex="\sqrt{x}" />、<MathFormula tex="\sqrt[3]{x}" /> 都是幂函数；定义域取决于指数。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5536">92:16</a></td></tr>
        <tr><th>指数、对数</th><td><MathFormula tex="a^{x}" /> 与 <MathFormula tex="\log _{a} x" /> 互逆，<MathFormula tex="a &gt; 0" /> 且 <MathFormula tex="a \ne 1" />。<MathFormula tex="a &gt; 1" /> 时两者递增，<MathFormula tex="0 &lt; a &lt; 1" /> 时两者递减。<MathFormula tex="\ln x" /> 就是以 <MathFormula tex="e" /> 为底的对数。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5747">95:47</a></td></tr>
        <tr><th>三角、反三角</th><td><MathFormula tex="\sin" />、<MathFormula tex="\cos" />、<MathFormula tex="\tan" /> 等给定角度求值；<MathFormula tex="\arcsin" />、<MathFormula tex="\arccos" />、<MathFormula tex="\arctan" /> 等在选定分支上倒推角度。<a href="#trig">回看例 6 的主值范围</a></td></tr>
        </tbody></table>
        <figure><img data-plot="log" src="../assets/plots/log.svg" alt="指数与自然对数关于对角线对称，点零一与一零互换。"><figcaption>同样的读法：<MathFormula tex="e^{0} = 1" />，所以 <MathFormula tex="\ln 1 = 0" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5747">指数与对数板书 95:47</a></figcaption></figure>
      </template>
    </LessonExample>
    <p>由基本初等函数经过有限次四则运算和复合，在所讨论的区间上用一个式子表示的函数，称为初等函数。</p>
    <p><strong>怎么组合？</strong> 本课用有限次四则运算和复合来构造初等函数。例如 <MathFormula tex="\sin (x^{2}) + 2x + e^{x}" />。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=5929">98:49</a></p>
    <LessonExample label="板书题">
      <p>分段定义的函数一定不是初等函数吗？用 <MathFormula tex="y=|x|" /> 说明。</p>
      <small><a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=6037">100:37</a></small>
      <template #solution>
        <p>仍要看能否化成一个初等表达式。例如 <MathFormula tex="|x|" /> 可以分段写，也可以统一写成 <MathFormula tex="\sqrt{x^{2}}" />，因此是初等函数。<a class="tc" href="https://www.bilibili.com/video/BV193JS62EPF/?p=2&amp;t=6037">100:37</a></p>
      </template>
    </LessonExample>
  </section>

<section id="programming" data-group="程序应用">
    <h2>程序应用</h2>
    <LessonExample label="程序题">
      <p>画布把原图放大 2 倍，再向右平移 40 像素。点击画布的横坐标 240，对应原图的哪个横坐标？写出通用的换算式。</p>
      <template #solution>
        <p>图片编辑器把原图放大 2 倍，再向右平移 40 像素。绘制时，原图横坐标 100 显示在画布的 240；点击 240 时，选区工具要找回原图的 100。这两个方向恰好是一对反函数。</p>
        <p class="math">绘制：<MathFormula tex="x \mapsto 2x + 40" />　　点击：<MathFormula tex="u \mapsto \frac{u-40}{2}" /></p>
        <details><summary>看 Python 怎样把坐标还原</summary>
        <pre class="example-code"><code>def to_canvas(x):
    return 2 * x + 40

def to_image(u):
    return (u - 40) / 2

assert to_canvas(100) == 240
assert to_image(240) == 100</code></pre>
        <p>撤销时顺序倒过来：先减平移量，再除以缩放倍数。若原图横坐标取 <MathFormula tex="[0, 800)" />，它在画布上覆盖 <MathFormula tex="[40, 1640)" />；点击这个区间以外，就落在图外。</p></details>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
h1,h2,h3{font-family:"STIX Two Text","SimSun",serif;line-height:1.3}
h2{font-size:26px;margin:0 0 12px}h3{font-size:19px;margin:16px 0 6px}p,figure{margin:6px 0}
section{padding:23px 0;border-bottom:1px solid var(--line);scroll-margin-top:12px}
a,summary{color:var(--accent)}a{text-underline-offset:3px}
.scroll{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:15px}th,td{padding:9px 12px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
thead th{background:var(--panel)}tbody th{font-weight:600}td a,.time{white-space:nowrap;font-size:14px}
.plots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}.pair{grid-template-columns:repeat(2,minmax(0,1fr))}
figure{padding:10px;background:var(--panel);border:1px solid var(--line);border-radius:8px}figure img{width:100%;height:auto;display:block}figcaption{font-size:14px;padding:4px 5px}
.math{font:1.1em/1.5 "Cambria Math","Microsoft YaHei",serif}
details{margin-top:10px}summary{cursor:pointer}details p{padding-left:14px;color:var(--muted)}
@media(max-width:680px){.plots{grid-template-columns:1fr}figure{max-width:440px}th,td{padding:7px 5px}table{font-size:14px}.wide{min-width:510px}.time,td a{font-size:13px}}
.example-code{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:12px 14px;overflow-x:auto;font:14px/1.6 Consolas,monospace}
</style>
