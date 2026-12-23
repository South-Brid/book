<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=7&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="squeeze-sequences" data-group="夹逼准则">
    <h2>准则 I · 数列的夹逼准则</h2>
    <PurposeCard ask="式子很难直接算，能不能绕过去求极限？">找两个容易算的式子，从上下两边夹住它。两边趋于同一个数，中间也只能趋于这个数。</PurposeCard>
    <div class="theorem">
      <h3>夹在同一极限之间</h3>
      <p>只要从某一项起一直有 <MathFormula tex="a_n\le c_n\le b_n" />，并且 <MathFormula tex="\lim_{n\to\infty}a_n=\lim_{n\to\infty}b_n=a" />，就有 <MathFormula tex="\lim_{n\to\infty}c_n=a" />。前面有限项的大小关系不影响结论。 <a class="tc" :href="replay(51)">00:51</a></p>
    </div>
    <p>给定任意 <MathFormula tex="\varepsilon>0" />，两侧数列最终都会进入区间 <MathFormula tex="(a-\varepsilon,a+\varepsilon)" /> 并留在里面。夹在两者之间的 <MathFormula tex="c_n" /> 也只能落在这个区间内。</p>
    <LessonExample label="例 1 · 项数也在增加的和">
      <p>对每个正整数 <MathFormula tex="n" />，把下面的 <MathFormula tex="n" /> 项相加，求 <MathFormula tex="\lim_{n\to\infty}S_n" />。</p>
      <MathFormula display tex="S_n=\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}." />
      <a class="tc" :href="replay(188)">03:08</a>
      <template #solution>
        <p>先固定 <MathFormula tex="n" /> 看这一行。项的分母从左到右增大，因此末项最小、首项最大。把每一项都换成末项得到下界，都换成首项得到上界。</p>
        <MathFormula display tex="\underbrace{\frac{n}{\sqrt{n^2+n}}}_{L_n}\le S_n\le\underbrace{\frac{n}{\sqrt{n^2+1}}}_{U_n}." />
        <p>用 <MathFormula tex="n" /> 同除分子分母，得 <MathFormula tex="L_n=\frac{1}{\sqrt{1+\frac{1}{n}}}\to1" />，<MathFormula tex="U_n=\frac{1}{\sqrt{1+\frac{1}{n^2}}}\to1" />。由准则 I，<MathFormula tex="\lim_{n\to\infty}S_n=1" />。逐项趋于零还不足以决定和的极限，因为项数也随 <MathFormula tex="n" /> 增长。</p>
        <figure class="example-plot"><img src="../assets/plots/squeezed-sum.svg" alt="每个正整数位置上的和都夹在上下两个三角标记之间，三列点共同靠近高度一"><figcaption>在同一个横坐标处从下往上读，圆点是和，上下三角标记是界。向右看，两界同时靠近虚线。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="squeeze-functions" data-group="夹逼准则">
    <h2>准则 I′ · 函数的夹逼准则</h2>
    <PurposeCard ask="自变量连续变化时，夹逼的办法还能用吗？">能用，只要在目标点附近始终夹得住。处理带有正弦、取整等难以化简的函数时很有用。</PurposeCard>
    <div class="theorem"><h3>同一趋近过程中的两个界</h3>
      <p>若在 <MathFormula tex="x_0" /> 的某个去心邻域内有 <MathFormula tex="f(x)\le h(x)\le g(x)" />，且 <MathFormula tex="x\to x_0" /> 时两侧函数都趋于同一个有限值 <MathFormula tex="A" />，则 <MathFormula tex="\lim_{x\to x_0}h(x)=A" />。只考察单侧极限时，大小关系在相应一侧成立即可。 <a class="tc" :href="replay(421)">07:01</a></p>
    </div>
    <p>数列版要求“从某一项起”，函数版要求“离目标点足够近”。两条准则都要求两端的极限相等。后面证明第一重要极限时，会用到函数版。</p>
  </section>

  <section id="monotone" data-group="单调有界准则">
    <h2>准则 II · 单调有界数列必有极限</h2>
    <PurposeCard ask="连极限是多少都猜不到，怎样知道它存在？">只看两件事，数列是否一直朝一个方向走，是否有界。先确认极限存在，再从递推式解出它的值。</PurposeCard>
    <div class="theorem"><h3>单调有界定理</h3>
      <p>单调递增且有上界的数列收敛。单调递减且有下界的数列也收敛。这一步保证有限极限存在。具体的极限值要结合数列本身求出。 <a class="tc" :href="replay(473)">07:53</a></p>
    </div>
    <LessonExample label="例 2 · 嵌套根式">
      <p>数列首项 <MathFormula tex="a_1=\sqrt{2}" />，以后每一项满足 <MathFormula tex="a_{n+1}=\sqrt{2+a_n}" />。第二项为 <MathFormula tex="\sqrt{2+\sqrt{2}}" />，第三项再向外套一层根号。证明这个数列收敛，并求其极限。</p>
      <a class="tc" :href="replay(530)">08:50</a>
      <template #solution>
        <p><b>第一步，证明递增。</b> 起点是 <MathFormula tex="a_1=\sqrt2<\sqrt{2+\sqrt2}=a_2" />。对任意 <MathFormula tex="k\ge1" />，作归纳假设 <MathFormula tex="a_k<a_{k+1}" />。两边加二再开平方，大小关系保持，因此</p>
        <MathFormula display tex="a_{k+1}=\sqrt{2+a_k}<\sqrt{2+a_{k+1}}=a_{k+2}." />
        <p>这就从一对相邻项推到了下一对。由数学归纳法，整个数列严格递增。 <a class="tc" :href="replay(650)">10:50</a></p>
        <p><b>第二步，证明有上界。</b> 另作一次归纳。起点是 <MathFormula tex="a_1=\sqrt2<2" />。若 <MathFormula tex="a_k<2" />，则 <MathFormula tex="a_{k+1}=\sqrt{2+a_k}<\sqrt{2+2}=2" />。因此每一项都小于二。现在才能用准则 II 得到收敛。 <a class="tc" :href="replay(798)">13:18</a></p>
        <figure class="example-plot"><img src="../assets/plots/nested-radicals.svg" alt="前八项从根号二逐项上升，全部位于高度二的水平线下方"><figcaption>从左到右比较相邻圆点，读出递增。把各圆点与同一条虚线比较，读出上界。两次归纳分别证明这两个观察对所有项成立。</figcaption></figure>
        <p><b>第三步，求极限。</b> 设极限为 <MathFormula tex="A" />。去掉第一项不会改变极限，所以递推式两边取极限得到 <MathFormula tex="A=\sqrt{2+A}" />。平方、移项并因式分解：</p>
        <MathFormula display tex="A^2-A-2=0,\qquad (A-2)(A+1)=0." />
        <p>原方程的右边非负，舍去 <MathFormula tex="-1" />，得到 <MathFormula tex="\lim_{n\to\infty}a_n=2" />。单凭递推式列方程，只能筛选可能的极限值。 <a class="tc" :href="replay(872)">14:32</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="sine-limit" data-group="第一重要极限">
    <h2>第一重要极限 · 弧度趋于零</h2>
    <PurposeCard ask="正弦和多项式放在一起，零比零时怎样算？">代数方法无法约掉正弦。这个极限告诉我们，角很小时正弦值和弧度几乎相同，含三角函数的零比零型常靠它化简。</PurposeCard>
    <div class="theorem"><h3>第一重要极限</h3><p>角用弧度表示。当 <MathFormula tex="x" /> 从两侧趋于零时，<MathFormula tex="\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1" />。求极限时取 <MathFormula tex="x\ne0" />。 <a class="tc" :href="replay(906)">15:06</a></p></div>
    <figure class="example-plot"><img src="../assets/plots/sine-and-line.svg" alt="正弦曲线与直线在坐标原点相遇，原点附近两者的纵坐标很接近"><figcaption>沿同一个横坐标比较曲线和直线的高度。第一重要极限说明，在原点附近，两者的高度之比趋于一。</figcaption></figure>
    <LessonExample label="板书辨析 · 趋近点改变">
      <p>求 <MathFormula tex="\lim_{x\to2}\frac{\sin x}{x}" />。 <a class="tc" :href="replay(1174)">19:34</a></p>
      <template #solution><p>分母趋于二，直接代入得 <MathFormula tex="\frac{\sin 2}{2}" />。使用第一重要极限的条件是正弦的自变量趋于零。</p></template>
    </LessonExample>
    <p><b>为什么能用夹逼？</b> 在单位圆取弧度角 <MathFormula tex="0<x<\frac{\pi}{2}" />，比较内三角形、扇形和外三角形的面积。 <a class="tc" :href="replay(1248)">20:48</a></p>
    <figure class="example-plot"><img src="../assets/plots/unit-circle-squeeze.svg" alt="单位圆圆心 O，半径 OA、OP 夹角为 x，射线 OP 与过 A 的切线相交于 T"><figcaption>由内向外看，三角形 <MathFormula tex="OAP" /> 包含在扇形 <MathFormula tex="OAP" /> 中，扇形又包含在三角形 <MathFormula tex="OAT" /> 中。半径 <MathFormula tex="OA=1" />，外三角形的高为 <MathFormula tex="\tan x" />。</figcaption></figure>
    <p>面积比较给出 <MathFormula tex="\frac12\sin x<\frac12 x<\frac12\tan x" />，整理得 <MathFormula tex="\cos x<\frac{\sin x}{x}<1" />。当 <MathFormula tex="x\to0^+" /> 时，两界都趋于一。由准则 I′ 得到右极限为一。又因 <MathFormula tex="\frac{\sin(-x)}{-x}=\frac{\sin x}{x}" />，左极限也为一。</p>
  </section>

  <section id="sine-examples" data-group="第一重要极限">
    <h2>例 3–5 · 给正弦配上同一个角</h2>
    <LessonExample label="例 3 · 正切">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\tan x}{x}" />。 <a class="tc" :href="replay(1328)">22:08</a></p>
      <template #solution><p>把正切展开，分离出第一重要极限。由于 <MathFormula tex="\cos x\to1" />，另一个因子也有有限极限。</p>
        <MathFormula display tex="\lim_{x\to0}\frac{\tan x}{x}=\lim_{x\to0}\left(\frac{\sin x}{x}\cdot\frac{1}{\cos x}\right)=1." />
      </template>
    </LessonExample>
    <LessonExample label="例 4 · 分子、分母的角不同">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\sin(2x)}{\sin(3x)}" />。 <a class="tc" :href="replay(1436)">23:56</a></p>
      <template #solution>
        <p>例如 <MathFormula tex="x\to1" /> 时，<MathFormula tex="x-1\to0" />，所以 <MathFormula tex="\frac{\sin(x-1)}{x-1}\to1" />。本题正弦里的角分别是 <MathFormula tex="2x" /> 和 <MathFormula tex="3x" />。两个角都趋于零，给每个正弦配上自己的角：</p>
        <MathFormula display tex="\frac{\sin(2x)}{\sin(3x)}=\frac{\sin(2x)}{2x}\cdot\frac{3x}{\sin(3x)}\cdot\frac{2x}{3x}." />
        <p>前两个因子都趋于一。最后的 <MathFormula tex="\frac{2x}{3x}" /> 抵消配角时引入的因子，约掉 <MathFormula tex="x" /> 后等于 <MathFormula tex="\frac23" />，所以原极限为 <MathFormula tex="\frac23" />。 <a class="tc" :href="replay(1579)">26:19</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 5 · 余弦差与半角">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{1-\cos x}{x^2}" />。 <a class="tc" :href="replay(1607)">26:47</a></p>
      <template #solution><p>半角公式来自余弦和角公式。令 <MathFormula tex="u=\frac{x}{2}" />，则 <MathFormula tex="\cos x=\cos^2u-\sin^2u=1-2\sin^2u" />，因此 <MathFormula tex="1-\cos x=2\sin^2\frac{x}{2}" />。</p>
        <MathFormula display tex="\frac{1-\cos x}{x^2}=\frac12\left(\frac{\sin\frac{x}{2}}{\frac{x}{2}}\right)^2." />
        <p>因为 <MathFormula tex="\frac{x}{2}\to0" />，括号内的比值趋于一，原极限等于 <MathFormula tex="\frac12" />。</p>
      </template>
    </LessonExample>
  </section>

  <section id="sine-substitution" data-group="第一重要极限">
    <h2>例 6–7 · 找到真正趋于零的量</h2>
    <LessonExample label="例 6 · 数列中的小角">
      <p>求 <MathFormula tex="\lim_{n\to\infty}n\sin\frac{2}{n}" />。 <a class="tc" :href="replay(1721)">28:41</a></p>
      <template #solution><p>趋于零的是角 <MathFormula tex="\frac2n" />。配出同一个分母，就得到</p>
        <MathFormula display tex="n\sin\frac2n=2\cdot\frac{\sin\frac2n}{\frac2n}\longrightarrow 2." />
      </template>
    </LessonExample>
    <LessonExample label="板书对照 · 正弦的角趋于无穷">
      <p>求 <MathFormula tex="\lim_{n\to\infty}\frac{\sin n}{n}" />。 <a class="tc" :href="replay(1852)">30:52</a></p>
      <template #solution><p>这里角 <MathFormula tex="n" /> 趋于正无穷。由于 <MathFormula tex="|\sin n|\le1" />，有 <MathFormula tex="\left|\frac{\sin n}{n}\right|\le\frac1n\to0" />。由夹逼准则，极限为零。也可用第五课的结论“有界量乘无穷小仍是无穷小”。</p></template>
    </LessonExample>
    <LessonExample label="例 7 · 反正弦换元">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\arcsin x}{x}" />。 <a class="tc" :href="replay(1892)">31:32</a></p>
      <template #solution><p>令 <MathFormula tex="t=\arcsin x" />，就有 <MathFormula tex="x=\sin t" />。当 <MathFormula tex="x\to0" /> 时，反正弦的主值 <MathFormula tex="t\to0" />。倒过来用第一重要极限：</p>
        <MathFormula display tex="\lim_{x\to0}\frac{\arcsin x}{x}=\lim_{t\to0}\frac{t}{\sin t}=1." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 自变量趋于一">
      <p>求 <MathFormula tex="\lim_{x\to1}\frac{\sin(x^2-1)}{x-1}" />。 <a class="tc" :href="replay(2046)">34:06</a></p>
      <template #solution><p>当 <MathFormula tex="x\to1" /> 时，角 <MathFormula tex="x^2-1\to0" />。把它配到分母上，再利用平方差约分。</p>
        <MathFormula display tex="\frac{\sin(x^2-1)}{x-1}=\frac{\sin(x^2-1)}{x^2-1}(x+1)\longrightarrow1\cdot2=2." />
      </template>
    </LessonExample>
  </section>

  <section id="exponential-limit" data-group="第二重要极限">
    <h2>第二重要极限 · 底数与指数的配合</h2>
    <PurposeCard ask="底数趋于一、指数趋于无穷，结果是一还是无穷？">两种趋势互相拉扯，单看哪一边都不对。这个极限给出基准答案 <MathFormula tex="e" />，连续复利、增长模型和许多幂指式都要用到它。</PurposeCard>
    <div class="theorem"><h3>第二重要极限及其等价形式</h3>
      <p>自然常数 <MathFormula tex="e\approx2.71828" />。以下极限描述同一个规律。 <a class="tc" :href="replay(2149)">35:49</a></p>
      <MathFormula display tex="\lim_{x\to\infty}\left(1+\frac1x\right)^x=e,\qquad \lim_{u\to0}(1+u)^{\frac1u}=e." />
      <p>第一式对 <MathFormula tex="x\to+\infty" /> 和 <MathFormula tex="x\to-\infty" /> 都成立。取 <MathFormula tex="u=\frac1x" /> 即得第二式，两侧分别对应 <MathFormula tex="u\to0^+" /> 和 <MathFormula tex="u\to0^-" />。取正整数 <MathFormula tex="n" />，还有 <MathFormula tex="\lim_{n\to\infty}\left(1+\frac1n\right)^n=e" />。</p>
    </div>
    <p>这里的无穷小是增量 <MathFormula tex="u" />，它趋于零。当它从负侧趋于零时，倒数 <MathFormula tex="\frac1u" /> 趋于负无穷，绝对值越来越大。两者在公式中分别出现在底数和指数的位置。</p>
    <LessonExample label="板书辨析 · 底数趋于一">
      <p>当 <MathFormula tex="x\to+\infty" /> 时，分别求 <MathFormula tex="1^x" />、<MathFormula tex="\left(1+\frac1x\right)^x" /> 和 <MathFormula tex="\left(1-\frac1x\right)^x" /> 的极限。 <a class="tc" :href="replay(2485)">41:25</a></p>
      <template #solution><p>第一式恒等于一。第二式直接由第二重要极限得 <MathFormula tex="e" />。第三式把增量写为 <MathFormula tex="u=-\frac1x" />，此时 <MathFormula tex="\frac1u=-x" />，而原指数为 <MathFormula tex="x" />，于是</p>
        <MathFormula display tex="\left(1-\frac1x\right)^x=\left[\left(1-\frac1x\right)^{-x}\right]^{-1}\longrightarrow e^{-1}." />
        <p>底数趋于一、指数趋于无穷这一形式称为 <MathFormula tex="1^\infty" /> 型。具体的极限取决于底数趋近一的速度怎样与指数配合。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书辨析 · 改为趋于零">
      <p>若令 <MathFormula tex="x\to0^+" />，<MathFormula tex="\left(1+\frac1x\right)^x" /> 属于哪种未定式？ <a class="tc" :href="replay(2519)">41:59</a></p>
      <template #solution><p>底数趋于 <MathFormula tex="+\infty" />，指数趋于零，属于 <MathFormula tex="\infty^0" /> 型。第二重要极限中这一个写法要求 <MathFormula tex="x" /> 趋于无穷。这里取右极限，使底数在实数幂的定义域内保持为正。</p></template>
    </LessonExample>
  </section>

  <section id="exponential-examples" data-group="第二重要极限">
    <h2>例 8–12 · 把指数配成增量的倒数</h2>
    <LessonExample label="例 8 · 增量的分子为二">
      <p>求 <MathFormula tex="\lim_{x\to\infty}\left(1+\frac2x\right)^x" />。 <a class="tc" :href="replay(2599)">43:19</a></p>
      <template #solution><p>增量为 <MathFormula tex="\frac2x" />，所需指数为 <MathFormula tex="\frac{x}{2}" />。把外层的二次方保留下来：</p>
        <MathFormula display tex="\left(1+\frac2x\right)^x=\left[\left(1+\frac2x\right)^{\frac{x}{2}}\right]^2\longrightarrow e^2." />
      </template>
    </LessonExample>
    <LessonExample label="例 9 · 常数参数">
      <p>已知 <MathFormula tex="\alpha" /> 是非零实常数，求 <MathFormula tex="\lim_{x\to\infty}\left(1+\frac{\alpha}{x}\right)^x" />。 <a class="tc" :href="replay(2656)">44:16</a></p>
      <template #solution><p>增量为 <MathFormula tex="\frac{\alpha}{x}\to0" />，其倒数为 <MathFormula tex="\frac{x}{\alpha}" />。底数最终为正，故可将原式写为</p>
        <MathFormula display tex="\left[\left(1+\frac{\alpha}{x}\right)^{\frac{x}{\alpha}}\right]^\alpha\longrightarrow e^\alpha." />
      </template>
    </LessonExample>
    <LessonExample label="例 10 · 先从分式中提出一">
      <p>求 <MathFormula tex="\lim_{x\to\infty}\left(\frac{x+2}{x-1}\right)^x" />。 <a class="tc" :href="replay(2742)">45:42</a></p>
      <template #solution><p>分子比分母多三，故底数为 <MathFormula tex="1+\frac{3}{x-1}" />。括号内配出指数 <MathFormula tex="\frac{x-1}{3}" />，外层指数就必须是 <MathFormula tex="\frac{3x}{x-1}" />。</p>
        <MathFormula display tex="\left(\frac{x+2}{x-1}\right)^x=\left[\left(1+\frac{3}{x-1}\right)^{\frac{x-1}{3}}\right]^{\frac{3x}{x-1}}\longrightarrow e^3." />
        <p><b>另一种拆法。</b> 分子、分母都除以 <MathFormula tex="x" />，把幂写成商。分子 <MathFormula tex="\left(1+\frac2x\right)^x\to e^2" />，分母 <MathFormula tex="\left(1-\frac1x\right)^x\to e^{-1}" />。相除仍得 <MathFormula tex="e^3" />。 <a class="tc" :href="replay(2913)">48:33</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 11 · 指数带有常数项">
      <p>求 <MathFormula tex="\lim_{x\to\infty}\left(1+\frac{1}{2x}\right)^{x+2}" />。 <a class="tc" :href="replay(2975)">49:35</a></p>
      <template #solution><p>增量的倒数是 <MathFormula tex="2x" />。把它配在内层，外层指数就是 <MathFormula tex="\frac{x+2}{2x}\to\frac12" />。</p>
        <MathFormula display tex="\left[\left(1+\frac{1}{2x}\right)^{2x}\right]^{\frac{x+2}{2x}}\longrightarrow e^{\frac12}." />
        <p>也可以把原幂拆成指数为 <MathFormula tex="x" /> 和指数为二的两个因子。第一个趋于 <MathFormula tex="\sqrt e" />，第二个趋于一。 <a class="tc" :href="replay(3141)">52:21</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 12 · 自变量趋于零">
      <p>已知 <MathFormula tex="\alpha" /> 是非零实常数，求 <MathFormula tex="\lim_{x\to0}(1+\alpha x)^{\frac1x}" />。 <a class="tc" :href="replay(3158)">52:38</a></p>
      <template #solution><p>取增量 <MathFormula tex="u=\alpha x\to0" />。原指数是 <MathFormula tex="\frac1x=\frac{\alpha}{u}" />，因此</p>
        <MathFormula display tex="(1+\alpha x)^{\frac1x}=\left[(1+u)^{\frac1u}\right]^\alpha\longrightarrow e^\alpha." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 负指数">
      <p>求 <MathFormula tex="\lim_{n\to\infty}\left(1+\frac3n\right)^{-n}" />。 <a class="tc" :href="replay(3277)">54:37</a></p>
      <template #solution><p>括号内配成指数 <MathFormula tex="\frac n3" /> 后，外层应取 <MathFormula tex="-3" /> 次方才能恢复 <MathFormula tex="-n" />。所以</p>
        <MathFormula display tex="\left(1+\frac3n\right)^{-n}=\left[\left(1+\frac3n\right)^{\frac n3}\right]^{-3}\longrightarrow e^{-3}." />
      </template>
    </LessonExample>
  </section>

  <section id="simulation" data-group="程序应用">
    <h2>程序应用 · 检查分步增长模拟</h2>
    <LessonExample label="程序题 · 把一秒分得更细">
      <p>模拟器从数量一开始，把一秒均分为 <MathFormula tex="n" /> 步，每步增加当前数量的 <MathFormula tex="\frac1n" />。写一个短程序比较不同步数下的最终数量，用本课的极限给出核对程序结果的参考值。</p>
      <template #solution><p>一步后数量乘以 <MathFormula tex="1+\frac1n" />，连续执行 <MathFormula tex="n" /> 步就得到 <MathFormula tex="\left(1+\frac1n\right)^n" />。由第二重要极限，步长越接近零，最终数量越接近 <MathFormula tex="e" />。这个理论值可用来检查更新公式和步数。</p>
        <pre><code>from math import e

for steps in (1, 10, 100, 1000):
    amount = 1.0
    for _ in range(steps):
        amount += amount / steps
    print(steps, round(amount, 6), round(e - amount, 6))</code></pre>
        <p>输出三列依次是步数、最终数量和误差。十步时数量约为 <MathFormula tex="2.593742" />，一千步时约为 <MathFormula tex="2.716924" />，后者更接近 <MathFormula tex="e" />。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.lesson-body figure.example-plot { width: min(100%, 280px); margin: 1em 0; }
pre { max-width: 100%; overflow-x: auto; }
</style>
