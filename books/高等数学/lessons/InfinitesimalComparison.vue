<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=8&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="order" data-group="无穷小的阶">
    <h2>定义 1 · 用比值比较无穷小</h2>
    <p>两个量都趋于零，它们靠近零的速度仍可能不同。先写明趋近过程，再选一个量作比较的基准。 <a class="tc" :href="replay(34)">00:34</a></p>
    <PurposeCard ask="都趋于零，怎样知道谁更快？">用除法比较。比值趋于零，说明分子快得多，和分母相比可以忽略。泰勒公式里的误差也是用这种方式描述的。</PurposeCard>
    <div class="theorem">
      <h3>高阶与低阶</h3>
      <p>在<b>同一趋近过程</b>中，设 <MathFormula tex="\alpha\to0" />、<MathFormula tex="\beta\to0" />，并且在所考察的去心邻域内 <MathFormula tex="\alpha\ne0" />。把要比较的量 <MathFormula tex="\beta" /> 放在分子，把基准量 <MathFormula tex="\alpha" /> 放在分母。</p>
      <p>若 <MathFormula tex="\frac{\beta}{\alpha}\to0" />，称 <MathFormula tex="\beta" /> 是比 <MathFormula tex="\alpha" /> <b>高阶</b>的无穷小，记作 <MathFormula tex="\beta=o(\alpha)" />。若 <MathFormula tex="\left|\frac{\beta}{\alpha}\right|\to+\infty" />，称 <MathFormula tex="\beta" /> 是比 <MathFormula tex="\alpha" /> <b>低阶</b>的无穷小。 <a class="tc" :href="replay(91)">01:31</a></p>
    </div>
    <LessonExample label="板书比较 · 换一个趋近点">
      <p>当 <MathFormula tex="x\to0" /> 时，比较 <MathFormula tex="x^3" /> 与 <MathFormula tex="x" /> 的阶。把趋近过程改成 <MathFormula tex="x\to1" />，还能称它们为这个过程中的无穷小吗？ <a class="tc" :href="replay(153)">02:33</a> · <a class="tc" :href="replay(210)">03:30</a></p>
      <template #solution>
        <p>当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="\frac{x^3}{x}=x^2\to0" />，所以 <MathFormula tex="x^3=o(x)" />。即使从负侧趋近，两个量的绝对值之比仍趋于零。</p>
        <figure class="example-plot"><img src="../assets/plots/order-cubic.svg" alt="在原点附近，三次函数比直线更贴近横轴"><figcaption>在同一个横坐标上比较两条曲线到横轴的距离。越靠近原点，三次函数的距离占直线距离的比例越小。</figcaption></figure>
        <p>当 <MathFormula tex="x\to1" /> 时，<MathFormula tex="x^3" /> 与 <MathFormula tex="x" /> 都趋于一。虽然商也有极限，但此处没有两个无穷小可供比较。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书比较 · 分子比分母趋零慢">
      <p>当 <MathFormula tex="x\to0" /> 时，以 <MathFormula tex="x^4" /> 为基准，判断 <MathFormula tex="x^2" /> 的阶。 <a class="tc" :href="replay(296)">04:56</a></p>
      <template #solution><p><MathFormula tex="\frac{x^2}{x^4}=\frac{1}{x^2}\to+\infty" />，所以 <MathFormula tex="x^2" /> 比 <MathFormula tex="x^4" /> 低阶。趋于无穷的是它们的比值。分子、分母本身仍都趋于零。</p></template>
    </LessonExample>
  </section>

  <section id="same-order" data-group="无穷小的阶">
    <h2>同阶、指定阶数与等价</h2>
    <PurposeCard ask="两个量趋于零的快慢差不多，怎样表示？">比值稳定在一个非零常数，说明两者一直保持大致固定的倍数，谁也不能忽略。</PurposeCard>
    <div class="theorem"><h3>同阶无穷小</h3>
      <p>沿用定义 1 的前提。若 <MathFormula tex="\frac{\beta}{\alpha}\to c" />，其中 <MathFormula tex="c" /> 是有限且非零的常数，则 <MathFormula tex="\beta" /> 与 <MathFormula tex="\alpha" /> 同阶。常数可以为负。 <a class="tc" :href="replay(330)">05:30</a></p>
    </div>
    <LessonExample label="板书比较 · 常数倍">
      <p>当 <MathFormula tex="x\to0" /> 时，分别比较 <MathFormula tex="2x" /> 与 <MathFormula tex="3x" />、<MathFormula tex="2x" /> 与 <MathFormula tex="x" /> 的阶。 <a class="tc" :href="replay(393)">06:33</a></p>
      <template #solution><p>两个比值分别趋于 <MathFormula tex="\frac23" /> 和 <MathFormula tex="2" />。两组都是同阶无穷小，两组的比值也都没有趋于一。</p></template>
    </LessonExample>
    <PurposeCard ask="怎样给趋于零的速度分等级？">拿一个基准量的若干次方来比，次数就是等级。等级越高，趋于零越快。</PurposeCard>
    <div class="theorem"><h3>关于基准量的阶数</h3>
      <p>设 <MathFormula tex="k>0" />，且 <MathFormula tex="\alpha^k" /> 在所考察的范围内有定义。如果 <MathFormula tex="\frac{\beta}{\alpha^k}\to c" />，其中 <MathFormula tex="0<|c|<+\infty" />，称 <MathFormula tex="\beta" /> 是关于 <MathFormula tex="\alpha" /> 的 <MathFormula tex="k" /> 阶无穷小。当 <MathFormula tex="c=1" /> 时还能直接写出等价关系 <MathFormula tex="\beta\sim\alpha^k" />。 <a class="tc" :href="replay(465)">07:45</a></p>
    </div>
    <PurposeCard ask="能不能用简单的式子代替复杂的式子？">当两者的比值趋于一时，在乘除运算中可以。这为求极限时的替换做好准备。</PurposeCard>
    <div class="theorem"><h3>等价无穷小</h3>
      <p>若 <MathFormula tex="\frac{\beta}{\alpha}\to1" />，则称 <MathFormula tex="\beta" /> 与 <MathFormula tex="\alpha" /> 等价，记作 <MathFormula tex="\beta\sim\alpha" />。它是同阶的特殊情形。符号中的近似是<b>相对</b>的，因为 <MathFormula tex="\frac{\beta-\alpha}{\alpha}=\frac{\beta}{\alpha}-1\to0" />。 <a class="tc" :href="replay(478)">07:58</a></p>
    </div>
    <LessonExample label="板书比较 · 把第一重要极限写成等价式">
      <p>当 <MathFormula tex="x\to0" /> 且角以弧度计时，<MathFormula tex="\sin x" /> 与 <MathFormula tex="x" /> 有什么关系？ <a class="tc" :href="replay(513)">08:33</a></p>
      <template #solution><p>第七课的第一重要极限给出 <MathFormula tex="\lim_{x\to0}\frac{\sin x}{x}=1" />，所以 <MathFormula tex="\sin x\sim x" />。这说明用 <MathFormula tex="x" /> 近似 <MathFormula tex="\sin x" /> 时，相对于 <MathFormula tex="x" /> 的误差趋于零。</p></template>
    </LessonExample>
  </section>

  <section id="proofs" data-group="等价无穷小">
    <h2>例 1 · 三个基本等价式从哪里来</h2>
    <LessonExample label="例 1（1）· 对数">
      <p>证明当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="\ln(1+x)\sim x" />。 <a class="tc" :href="replay(575)">09:35</a></p>
      <template #solution><p>在零附近有 <MathFormula tex="1+x>0" />。用对数的幂运算把分母移入指数，出现第二重要极限，再用对数在 <MathFormula tex="e" /> 处的连续性：</p>
        <MathFormula display tex="\lim_{x\to0}\frac{\ln(1+x)}{x}=\lim_{x\to0}\ln\left((1+x)^{\frac1x}\right)=\ln e=1." />
        <figure class="example-plot"><img src="../assets/plots/order-log.svg" alt="对数曲线与直线在原点附近贴近"><figcaption>比较原点两侧同一横坐标的两个纵坐标。两者都趋于零，上面的计算进一步说明它们的比值趋于一。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 1（2）· 指数">
      <p>证明当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="e^x-1\sim x" />。 <a class="tc" :href="replay(752)">12:32</a></p>
      <template #solution><p>令 <MathFormula tex="u=e^x-1" />，则 <MathFormula tex="u\to0" />，且 <MathFormula tex="x=\ln(1+u)" />。取上一问比值的倒数，得到</p>
        <MathFormula display tex="\lim_{x\to0}\frac{e^x-1}{x}=\lim_{u\to0}\frac{u}{\ln(1+u)}=1." />
        <figure class="example-plot"><img src="../assets/plots/order-exp.svg" alt="指数函数减一所得曲线经过原点，在原点附近贴近直线"><figcaption>指数曲线向下平移一单位后经过原点。在同一个很小的横坐标处，曲线的高度可以用直线的高度近似。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 1（3）· 固定次数的根式">
      <p>设 <MathFormula tex="n" /> 是固定的正整数。证明当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="\sqrt[n]{1+x}-1\sim\frac{x}{n}" />。 <a class="tc" :href="replay(872)">14:32</a></p>
      <template #solution><p>设 <MathFormula tex="a=\sqrt[n]{1+x}" />，则 <MathFormula tex="a\to1" /> 且 <MathFormula tex="a^n-1=x" />。把幂差展开为 <MathFormula tex="a^n-1=(a-1)\sum_{j=0}^{n-1}a^j" />，得到</p>
        <MathFormula display tex="\frac{\sqrt[n]{1+x}-1}{\frac{x}{n}}=\frac{n}{\sum_{j=0}^{n-1}a^j}\longrightarrow\frac{n}{n}=1." />
        <p>分母有固定的 <MathFormula tex="n" /> 项，每一项都趋于一。这里取极限的是 <MathFormula tex="x" />，根的次数保持不变。 <a class="tc" :href="replay(1054)">17:34</a></p>
      </template>
    </LessonExample>
    <p>推广到固定的实常数 <MathFormula tex="r\ne0" />，有 <MathFormula tex="(1+x)^r-1\sim rx" />。令 <MathFormula tex="v=r\ln(1+x)" />，则 <MathFormula tex="v\to0" />，且 <MathFormula tex="e^v-1\sim v" />、<MathFormula tex="v\sim rx" />。这也解释了根式情形为什么会出现系数 <MathFormula tex="\frac1n" />。 <a class="tc" :href="replay(1195)">19:55</a></p>
  </section>

  <section id="formulas" data-group="等价无穷小">
    <h2>常用等价式 · 先检查内层量</h2>
    <PurposeCard ask="求极限时，哪些复杂函数可以换成简单的幂？">这几个式子把正弦、对数、指数和根式换成幂函数，换完以后往往可以直接约分。</PurposeCard>
    <p>以下各行都要求 <MathFormula tex="u\to0" />，三角函数的角以弧度计。在表达式有定义的范围内使用这些公式。</p>
    <ul>
      <li><b>三角与反三角。</b> <MathFormula tex="\sin u\sim u" />，<MathFormula tex="\tan u\sim u" />，<MathFormula tex="\arcsin u\sim u" />，<MathFormula tex="\arctan u\sim u" />。余弦要留意二次项和符号：<MathFormula tex="1-\cos u\sim\frac{u^2}{2}" />，<MathFormula tex="\cos u-1\sim-\frac{u^2}{2}" />。 <a class="tc" :href="replay(1351)">22:31</a></li>
      <li><b>指数与对数。</b> <MathFormula tex="e^u-1\sim u" />，<MathFormula tex="1-e^u\sim-u" />，<MathFormula tex="\ln(1+u)\sim u" />。固定 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" /> 时，<MathFormula tex="a^u-1\sim u\ln a" />，因为 <MathFormula tex="a^u=e^{u\ln a}" />。例如 <MathFormula tex="2^u-1\sim u\ln2" />。 <a class="tc" :href="replay(1413)">23:33</a></li>
      <li><b>幂与根式。</b> 固定 <MathFormula tex="r\ne0" /> 时，<MathFormula tex="(1+u)^r-1\sim ru" />。取 <MathFormula tex="r=\frac12" /> 或 <MathFormula tex="\frac13" />，分别得到 <MathFormula tex="\sqrt{1+u}-1\sim\frac u2" /> 和 <MathFormula tex="\sqrt[3]{1+u}-1\sim\frac u3" />。交换相减顺序，等价式右边也要变号。 <a class="tc" :href="replay(1533)">25:33</a></li>
    </ul>
    <LessonExample label="板书补例 · 两个不同阶的幂相加">
      <p>设 <MathFormula tex="n>m>0" />。当 <MathFormula tex="x\to0" /> 时，在各幂有实数意义的范围内，比较 <MathFormula tex="x^m+x^n" /> 与 <MathFormula tex="x^m" />。再判断 <MathFormula tex="x^3+x^2" /> 与哪一项等价。 <a class="tc" :href="replay(1590)">26:30</a></p>
      <template #solution><p>提取 <MathFormula tex="x^m" />，比值为 <MathFormula tex="1+x^{n-m}\to1" />，所以 <MathFormula tex="x^m+x^n\sim x^m" />。特别地，<MathFormula tex="\frac{x^3+x^2}{x^2}=1+x\to1" />。指数较低的一项决定这个和的主要大小。</p></template>
    </LessonExample>
    <LessonExample label="板书补例 · 两个根式相减">
      <p>当 <MathFormula tex="x\to0" /> 时，证明 <MathFormula tex="\sqrt{1+x}-\sqrt{1-x}\sim x" />。 <a class="tc" :href="replay(1653)">27:33</a></p>
      <template #solution><p>先用共轭式有理化，两个接近一的根式之差就变成含有因子 <MathFormula tex="x" /> 的商：</p>
        <MathFormula display tex="\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}\longrightarrow1." />
      </template>
    </LessonExample>
    <LessonExample label="板书换元 · 整个括号趋于零">
      <p>当 <MathFormula tex="x\to0" /> 时，为 <MathFormula tex="\sin(x^3)" />、<MathFormula tex="\ln(1-x)" />、<MathFormula tex="\ln\left(1+\frac{x}{2}\right)" />、<MathFormula tex="\sqrt{1-\frac{x}{2}}-1" /> 各找一个简单的等价无穷小。当 <MathFormula tex="x\to1" /> 时，再求 <MathFormula tex="\tan(1-x)" /> 的等价无穷小。 <a class="tc" :href="replay(1773)">29:33</a> · <a class="tc" :href="replay(1892)">31:32</a> · <a class="tc" :href="replay(1922)">32:02</a></p>
      <template #solution><p>前四式的内层量依次为 <MathFormula tex="x^3" />、<MathFormula tex="-x" />、<MathFormula tex="\frac{x}{2}" />、<MathFormula tex="-\frac{x}{2}" />，都趋于零。代入对应公式，依次得到 <MathFormula tex="x^3" />、<MathFormula tex="-x" />、<MathFormula tex="\frac{x}{2}" />、<MathFormula tex="-\frac{x}{4}" />。最后一题虽然 <MathFormula tex="x\to1" />，但 <MathFormula tex="1-x\to0" />，故 <MathFormula tex="\tan(1-x)\sim1-x" />。</p></template>
    </LessonExample>
  </section>

  <section id="replacement" data-group="等价替换">
    <h2>定理 1 · 商的极限中替换等价因子</h2>
    <PurposeCard ask="求商的极限，怎样避开繁琐的变形？">把分子、分母中的因式换成更简单的等价量，极限不变。只能替换乘除因式，加减中的某一项不能随意替换。</PurposeCard>
    <div class="theorem"><h3>等价无穷小替换定理</h3>
      <p>在同一趋近过程中，设 <MathFormula tex="\alpha\sim\widetilde{\alpha}" />、<MathFormula tex="\beta\sim\widetilde{\beta}" />，有关商在去心邻域内有定义。若替换后的商 <MathFormula tex="\frac{\widetilde{\beta}}{\widetilde{\alpha}}" /> 的极限存在，则原商的极限也存在，且二者相等。 <a class="tc" :href="replay(1940)">32:20</a></p>
      <MathFormula display tex="\lim\frac{\beta}{\alpha}=\lim\frac{\widetilde{\beta}}{\widetilde{\alpha}}." />
    </div>
    <p><b>证明。</b> 将原商写成三个因子的乘积：</p>
    <MathFormula display tex="\frac{\beta}{\alpha}=\frac{\beta}{\widetilde{\beta}}\cdot\frac{\widetilde{\beta}}{\widetilde{\alpha}}\cdot\frac{\widetilde{\alpha}}{\alpha}." />
    <p>由等价的定义，第一个和最后一个因子都趋于一。中间因子的极限已知存在，取乘积的极限即得结论。这个证明也说明，分子或分母若是乘积，可以只替换其中一个因子。 <a class="tc" :href="replay(2075)">34:35</a></p>
    <LessonExample label="板书示范 · 只换分子">
      <p>用定理 1 求 <MathFormula tex="\lim_{x\to0}\frac{\sin(2x)}{x}" />。 <a class="tc" :href="replay(2012)">33:32</a></p>
      <template #solution><p>当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="2x\to0" />，故 <MathFormula tex="\sin(2x)\sim2x" />。用定理替换分子，原极限等于 <MathFormula tex="\lim_{x\to0}\frac{2x}{x}=2" />。在取极限以前，两个分式的函数值通常不同。</p></template>
    </LessonExample>
    <LessonExample label="例 2 · 正切与正弦的商">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\tan(2x)}{\sin(3x)}" />。 <a class="tc" :href="replay(2103)">35:03</a></p>
      <template #solution><p>两个角都趋于零。分子 <MathFormula tex="\tan(2x)\sim2x" />，分母 <MathFormula tex="\sin(3x)\sim3x" />。由定理 1，所求为 <MathFormula tex="\lim_{x\to0}\frac{2x}{3x}=\frac23" />。</p>
        <p>也可以沿用第七课的配角方法核对。用 <MathFormula tex="\tan(2x)=\frac{\sin(2x)}{\cos(2x)}" />，便有</p>
        <MathFormula display tex="\frac{\tan(2x)}{\sin(3x)}=\frac23\cdot\frac{\sin(2x)}{2x}\cdot\frac{1}{\cos(2x)}\cdot\frac{3x}{\sin(3x)}." />
        <p>常数后面的三个因子都趋于一。 <a class="tc" :href="replay(2194)">36:34</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 分母先提取公因子">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\sin(3x)}{x^2+2x}" />。 <a class="tc" :href="replay(2251)">37:31</a></p>
      <template #solution><p>分子 <MathFormula tex="\sin(3x)\sim3x" />。分母按原式提取公因子，在 <MathFormula tex="x\ne0" /> 时可以约分：</p>
        <MathFormula display tex="\lim_{x\to0}\frac{3x}{x(x+2)}=\lim_{x\to0}\frac{3}{x+2}=\frac32." />
        <p>保留第一重要极限也能看出同样的结果：原式等于 <MathFormula tex="3\cdot\frac{\sin(3x)}{3x}\cdot\frac{1}{x+2}" />。 <a class="tc" :href="replay(2314)">38:34</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 4 · 四次根与余弦差">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\sqrt[4]{1+x^2}-1}{1-\cos x}" />。 <a class="tc" :href="replay(2361)">39:21</a></p>
      <template #solution><p>把分子看作一个整体。令 <MathFormula tex="u=x^2\to0" />，用 <MathFormula tex="(1+u)^{\frac14}-1\sim\frac{u}{4}" />，得分子等价于 <MathFormula tex="\frac{x^2}{4}" />。分母整体等价于 <MathFormula tex="\frac{x^2}{2}" />。由定理 1，所求为 <MathFormula tex="\lim_{x\to0}\frac{\frac{x^2}{4}}{\frac{x^2}{2}}=\frac12" />。</p></template>
    </LessonExample>
  </section>

  <section id="practice" data-group="等价替换">
    <h2>板书练习 · 找出可以替换的因子</h2>
    <LessonExample label="练习（1）· 自变量趋于一">
      <p>求 <MathFormula tex="\lim_{x\to1}\frac{\sin^2(x-1)}{x^2-1}" />。 <a class="tc" :href="replay(2491)">41:31</a></p>
      <template #solution><p><MathFormula tex="x-1\to0" />，故 <MathFormula tex="\sin(x-1)\sim x-1" />。平方后的比值也趋于一。把分母分解成 <MathFormula tex="(x-1)(x+1)" />，于是</p>
        <MathFormula display tex="\lim_{x\to1}\frac{(x-1)^2}{(x-1)(x+1)}=\lim_{x\to1}\frac{x-1}{x+1}=0." />
      </template>
    </LessonExample>
    <LessonExample label="练习（2）· 两个不同的内层量">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{e^{x^2}-1}{x\sin(2x)}" />。 <a class="tc" :href="replay(2554)">42:34</a></p>
      <template #solution><p>在分子取 <MathFormula tex="u=x^2" />，得 <MathFormula tex="e^{x^2}-1\sim x^2" />。分母保留因子 <MathFormula tex="x" />，把 <MathFormula tex="\sin(2x)" /> 换成 <MathFormula tex="2x" />。两个内层量都趋于零，因此定理 1 给出 <MathFormula tex="\lim_{x\to0}\frac{x^2}{2x^2}=\frac12" />。</p></template>
    </LessonExample>
    <LessonExample label="练习（3）· 正割与对数">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\sec x-1}{x\ln(1+x)}" />，其中 <MathFormula tex="\sec x=\frac{1}{\cos x}" />。 <a class="tc" :href="replay(2673)">44:33</a></p>
      <template #solution><p>分母中 <MathFormula tex="\ln(1+x)\sim x" />。分子先通分，得 <MathFormula tex="\sec x-1=\frac{1-\cos x}{\cos x}" />。这样就能把整个余弦差作为因子处理：</p>
        <MathFormula display tex="\lim_{x\to0}\frac{1-\cos x}{x^2}\cdot\frac{1}{\cos x}=\frac12\cdot1=\frac12." />
      </template>
    </LessonExample>
  </section>

  <section id="cancellation" data-group="等价替换">
    <h2>例 5 · 相减时首项抵消</h2>
    <LessonExample label="例 5 · 正切与正弦的差">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\tan x-\sin x}{x^3}" />。能否把分子中的两项分别换成 <MathFormula tex="x" />？ <a class="tc" :href="replay(2793)">46:33</a></p>
      <template #solution><p>两项都与 <MathFormula tex="x" /> 等价。若逐项替换，分子变成 <MathFormula tex="x-x=0" />，而两项各自被忽略的误差在相减后决定了差值。定理 1 只保证替换乘除中的因子保持商的极限。</p>
        <p>用恒等式 <MathFormula tex="\sin x=\tan x\cos x" />，把差改写成乘积 <MathFormula tex="\tan x(1-\cos x)" />。现在两个完整因子分别等价于 <MathFormula tex="x" /> 和 <MathFormula tex="\frac{x^2}{2}" />：</p>
        <MathFormula display tex="\lim_{x\to0}\frac{\tan x-\sin x}{x^3}=\lim_{x\to0}\frac{\tan x}{x}\cdot\frac{1-\cos x}{x^2}=1\cdot\frac12=\frac12." />
        <p>例 4 可以替换整个 <MathFormula tex="\sqrt[4]{1+x^2}-1" />，因为已知这个差的等价式。这里也一样，若想替换整个差，要先弄清相减后留下的量。 <a class="tc" :href="replay(2913)">48:33</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="numerical-change" data-group="程序应用">
    <h2>程序应用 · 算出很小的长度变化</h2>
    <LessonExample label="程序题 · 两个接近的数相减">
      <p>几何程序把一个长度的平方从 <MathFormula tex="1" /> 调整为 <MathFormula tex="1+x" />，其中 <MathFormula tex="x=10^{-12}" />。求长度的增量 <MathFormula tex="\sqrt{1+x}-1" />。怎样减少浮点数相减带来的精度损失？又能用本课哪个等价式核对结果？</p>
      <template #solution><p>直接开根再减一，两个接近一的数在相减时会损失有效数字。乘以共轭式得到恒等式 <MathFormula tex="\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1}" />。这给出稳定的计算方法。例 1 的等价式则给出一个核对值 <MathFormula tex="\frac{x}{2}" />。</p>
        <pre><code>from math import sqrt

x = 1e-12
direct = sqrt(1 + x) - 1
stable = x / (sqrt(1 + x) + 1)
estimate = x / 2

print(f"直接相减  {direct:.12e}")
print(f"有理化    {stable:.12e}")
print(f"一阶近似  {estimate:.12e}")</code></pre>
        <p>有理化得到的增量约为 <MathFormula tex="5.0\times10^{-13}" />。直接相减得到约 <MathFormula tex="5.00044\times10^{-13}" />。有理化前后在数学上严格相等，而 <MathFormula tex="\frac{x}{2}" /> 是 <MathFormula tex="x\to0" /> 时相对误差趋于零的近似。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.lesson-body figure.example-plot { width: min(100%, 280px); margin: 1em 0; }
pre { max-width: 100%; overflow-x: auto; }
</style>
