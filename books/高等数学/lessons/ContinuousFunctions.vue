<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=10&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="arithmetic" data-group="初等函数的连续性">
    <h2>定理 1 · 连续函数的四则运算</h2>
    <PurposeCard ask="每遇到一个新函数，都要用定义检查连续吗？">不用。连续函数加减乘除后仍然连续，只需留意分母为零的点。</PurposeCard>
    <div class="theorem"><h3>同一点处的和、差、积与商</h3>
      <p>若 <MathFormula tex="f,g" /> 都在 <MathFormula tex="x_0" /> 连续，则 <MathFormula tex="f+g,f-g,fg" /> 在该点连续。若还有 <MathFormula tex="g(x_0)\ne0" />，则商 <MathFormula tex="\frac{f}{g}" /> 也在该点连续。 <a class="tc" :href="replay(15)">00:15</a></p>
    </div>
    <LessonExample label="板书例 · 正切与正割的连续区间">
      <p>已知正弦与余弦在实数轴上连续。正切与正割在哪些点连续？ <a class="tc" :href="replay(165)">02:45</a></p>
      <template #solution><p>写成 <MathFormula tex="\tan x=\frac{\sin x}{\cos x}" /> 和 <MathFormula tex="\sec x=\frac{1}{\cos x}" />。定理 1 要求分母非零，故两者都在各自定义域的每个点连续，即排除 <MathFormula tex="x=\frac{\pi}{2}+k\pi,\ k\in\mathbb Z" />。</p>

      <figure class="example-plot"><img src="../assets/plots/continuous-tangent.svg" alt="正切曲线在相邻两条竖直渐近线间连续"><figcaption>沿横轴看相邻两条虚线之间的曲线。虚线处余弦为零，正切的各支在这些位置断开。</figcaption></figure>
      </template>
    </LessonExample>
  </section>
  <section id="inverse" data-group="初等函数的连续性">
    <h2>定理 2 · 反函数的连续性</h2>
    <PurposeCard ask="原来的曲线没有断开，反函数的曲线会断开吗？">不会，前提是原函数严格单调。反三角函数、对数函数的连续性可以这样得到。</PurposeCard>
    <div class="theorem"><h3>严格单调的连续函数可反解</h3><p>若 <MathFormula tex="f" /> 在区间 <MathFormula tex="I" /> 上严格单调且连续，则反函数 <MathFormula tex="f^{-1}" /> 在对应的值域 <MathFormula tex="f(I)" /> 上连续，单调方向与原函数相同。 <a class="tc" :href="replay(240)">04:00</a></p></div>
    <LessonExample label="板书例 · 从正弦到反正弦">
      <p>正弦函数限制在哪个常用区间就能反解？说明反正弦的定义域、单调性和连续性。 <a class="tc" :href="replay(315)">05:15</a></p>
      <template #solution><p>在 <MathFormula tex="\left[-\frac{\pi}{2},\frac{\pi}{2}\right]" /> 上，正弦连续且严格递增，恰好取遍 <MathFormula tex="[-1,1]" />。由定理 2，<MathFormula tex="\arcsin x" /> 在 <MathFormula tex="[-1,1]" /> 上连续且严格递增，端点处取相应的单侧极限。</p>

      <figure class="example-plot"><img src="../assets/plots/continuous-inverse.svg" alt="正弦的单调分支和反正弦曲线关于直线 y 等于 x 对称"><figcaption>交换原曲线端点的横纵坐标，就得到反函数的端点。沿两条曲线从左向右读，函数值都递增。</figcaption></figure>
      </template>
    </LessonExample>
    <p>同理，反余弦在 <MathFormula tex="[-1,1]" /> 上连续且递减。反正切、反余切在 <MathFormula tex="\mathbb R" /> 上连续，前者递增，后者按值域 <MathFormula tex="(0,\pi)" /> 的约定递减。 <a class="tc" :href="replay(355)">05:55</a></p>
  </section>
  <section id="composition" data-group="初等函数的连续性">
    <h2>定理 3 · 复合函数的连续性</h2>
    <PurposeCard ask="函数套函数，整体还连续吗？">里层连续，外层在对应的位置也连续，整体就连续，不必重新用定义证明。</PurposeCard>
    <div class="theorem"><h3>先确定内层趋向哪里</h3><p>设复合函数在所考察的邻域内有定义。若 <MathFormula tex="g" /> 在 <MathFormula tex="x_0" /> 连续，且 <MathFormula tex="f" /> 在 <MathFormula tex="u_0=g(x_0)" /> 连续，则 <MathFormula tex="f\circ g" /> 在 <MathFormula tex="x_0" /> 连续。 <a class="tc" :href="replay(390)">06:30</a></p>
      <MathFormula display tex="\lim_{x\to x_0} f(g(x))=f\!\left(\lim_{x\to x_0}g(x)\right)=f(g(x_0))." />
    </div>
    <LessonExample label="板书例 · 正弦的三次方"><p>求 <MathFormula tex="\lim_{x\to0}(\sin x)^3" />。 <a class="tc" :href="replay(465)">07:45</a></p>
      <template #solution><p>内层正弦连续，<MathFormula tex="\sin x\to\sin0=0" />。外层立方函数在零点连续，定理 3 给出极限为 <MathFormula tex="(\sin0)^3=0" />。</p></template>
    </LessonExample>
    <PurposeCard ask="求极限时，能不能先算函数里面的极限？">外层函数连续就可以。许多含对数、根号、指数的极限，都靠这一步把计算移到里面。</PurposeCard>
    <div class="theorem"><h3>推论 1 · 将极限移入连续的外层函数</h3><p>若复合式在去心邻域内有定义，<MathFormula tex="g(x)\to u_0" />，且 <MathFormula tex="f" /> 在 <MathFormula tex="u_0" /> 连续，则 <MathFormula tex="f(g(x))\to f(u_0)" />。这里仅需内层有极限，内层在该点可以没有定义。 <a class="tc" :href="replay(565)">09:25</a></p></div>
    <LessonExample label="例 1 · 两个根式的极限"><p>分别求 <MathFormula tex="\lim_{x\to3}\sqrt{\frac{x-3}{x^2-9}}" /> 与 <MathFormula tex="\lim_{x\to\infty}\sqrt{2-\frac{\sin x}{x}}" />。 <a class="tc" :href="replay(615)">10:15</a></p>
      <template #solution><p>第一式在 <MathFormula tex="3" /> 的去心邻域内可约去 <MathFormula tex="x-3" />，根号内成为 <MathFormula tex="\frac{1}{x+3}\to\frac16" />。平方根在这个正数处连续，由推论 1 得 <MathFormula tex="\sqrt{\frac16}=\frac{\sqrt6}{6}" />。</p>
        <p>第二式中 <MathFormula tex="|\sin x|\le1" />，而 <MathFormula tex="\frac{1}{|x|}\to0" />，故 <MathFormula tex="\frac{\sin x}{x}\to0" />。根号内趋于 <MathFormula tex="2" />，再用推论 1 得 <MathFormula tex="\sqrt2" />。 <a class="tc" :href="replay(735)">12:15</a></p></template>
    </LessonExample>
  </section>
  <section id="elementary" data-group="初等函数的连续性">
    <h2>定理 4、5 · 初等函数在定义域内连续</h2>
    <PurposeCard ask="最常用的那些函数，在哪里可以直接代入？">在定义域内都连续，所以求极限时代入数值即可。</PurposeCard>
    <div class="theorem"><h3>定理 4 · 基本初等函数</h3><p>常函数、幂函数、指数函数、对数函数、三角函数和反三角函数都在各自定义域内连续。对数 <MathFormula tex="\log_a x" /> 要求 <MathFormula tex="a>0,\ a\ne1,\ x>0" />。平方根在 <MathFormula tex="[0,+\infty)" /> 上连续，在零点从右侧考察。 <a class="tc" :href="replay(765)">12:45</a></p></div>
    <PurposeCard ask="由基本函数拼成的复杂式子，能直接代入求极限吗？">只要目标点在它的定义区间内就可以。这就是平时“先代入试试”的依据。</PurposeCard>
    <div class="theorem"><h3>定理 5 · 初等函数</h3><p>由基本初等函数经过有限次四则运算和复合得到的初等函数，在其定义域内连续。因此在定义域内的聚点 <MathFormula tex="x_0" />，沿定义域取极限有 <MathFormula tex="\lim_{x\to x_0}f(x)=f(x_0)" />。 <a class="tc" :href="replay(945)">15:45</a></p></div>
    <p>代入前先检查定义域。例如 <MathFormula tex="\frac{\sin x}{x}" /> 和 <MathFormula tex="(1+x)^{\frac1x}" /> 在零点都没有定义，求它们在零点的极限要用其他依据。 <a class="tc" :href="replay(1085)">18:05</a></p>
    <LessonExample label="例 2 · 对数与余弦的商"><p>求 <MathFormula tex="\lim_{x\to0}\frac{\ln(1+x^2)}{\cos x}" />。 <a class="tc" :href="replay(1140)">19:00</a></p>
      <template #solution><p>对数的真数为正，分母在零点取值 <MathFormula tex="\cos0=1" />。整个商在零点连续，代入得 <MathFormula tex="\frac{\ln1}{1}=0" />。</p></template></LessonExample>
    <LessonExample label="板书变式 · 改变趋近点"><p>同一函数在 <MathFormula tex="x\to\frac{\pi}{2}" /> 时，左右分别趋向哪里？ <a class="tc" :href="replay(1160)">19:20</a></p>
      <template #solution><p>分子趋于 <MathFormula tex="\ln\!\left(1+\frac{\pi^2}{4}\right)>0" />，分母从左侧趋于 <MathFormula tex="0^+" />，从右侧趋于 <MathFormula tex="0^-" />。因此左极限为 <MathFormula tex="+\infty" />，右极限为 <MathFormula tex="-\infty" />。按绝对值考察，商的大小趋于无穷。</p>
        <figure class="example-plot"><img src="../assets/plots/continuous-cosine.svg" alt="余弦曲线在二分之π处从横轴上方穿到下方"><figcaption>从左向右看余弦曲线穿过横轴的位置。分子保持为正，商的符号由这条曲线在横轴的哪一侧决定。</figcaption></figure>
      </template></LessonExample>
    <LessonExample label="例 3 · 换底与对数的连续性"><p>设 <MathFormula tex="a>0,\ a\ne1" />。求 <MathFormula tex="\lim_{x\to0}\frac{\log_a(1+x)}{x}" />。 <a class="tc" :href="replay(1215)">20:15</a></p>
      <template #solution><p>第一种算法用换底公式和 <MathFormula tex="\ln(1+x)\sim x" />，得到 <MathFormula tex="\frac{\ln(1+x)}{x\ln a}\to\frac1{\ln a}" />。</p>
        <p>第二种算法先把分母移入真数的指数，再利用对数在 <MathFormula tex="e" /> 处连续。 <a class="tc" :href="replay(1365)">22:45</a></p>
        <MathFormula display tex="\lim_{x\to0}\log_a\!\left((1+x)^{\frac1x}\right)=\log_a e=\frac1{\ln a}." />
      </template></LessonExample>
    <LessonExample label="例 4 · 余弦的变指数幂"><p>求 <MathFormula tex="\lim_{x\to0}(\cos x)^{\frac1{x^2}}" />。 <a class="tc" :href="replay(1440)">24:00</a></p>
      <template #solution><p>令 <MathFormula tex="t=\cos x-1" />。在零点附近底数为正，且 <MathFormula tex="t\to0" />。把原式写成 <MathFormula tex="\left[(1+t)^{\frac1t}\right]^{\frac{t}{x^2}}" />。括号内趋于 <MathFormula tex="e" />，指数满足</p>
        <MathFormula display tex="\frac{t}{x^2}=-\frac{2\sin^2(\frac x2)}{x^2}\longrightarrow-\frac12." />
        <p>因此原式趋于 <MathFormula tex="e^{-\frac12}" />。 <a class="tc" :href="replay(1550)">25:50</a></p></template></LessonExample>
  </section>
  <section id="variable-power" data-group="初等函数的连续性">
    <h2>幂指函数 · 底数和指数同时变化</h2>
    <PurposeCard ask="底数和指数都在变，极限怎样求？">把它改写成指数函数，指数从肩膀上移下来变成乘积，就能用已有的法则。</PurposeCard>
    <div class="theorem"><h3>正底数的幂可以转化为指数函数</h3><p>在同一极限过程中，若 <MathFormula tex="u(x)>0" />，<MathFormula tex="u(x)\to a>0" /> 且 <MathFormula tex="v(x)\to b\in\mathbb R" />，则 <MathFormula tex="u(x)^{v(x)}\to a^b" />。 <a class="tc" :href="replay(1590)">26:30</a></p></div>
    <p>由对数连续，<MathFormula tex="\ln u(x)\to\ln a" />，再由乘积极限得到 <MathFormula tex="v(x)\ln u(x)\to b\ln a" />。最后利用指数函数连续，<MathFormula tex="e^{v(x)\ln u(x)}\to e^{b\ln a}=a^b" />。</p>
    <LessonExample label="重看例 4 · 哪一步可以分别取极限"><p>在例 4 的改写中，哪一层幂满足上述条件？ <a class="tc" :href="replay(1785)">29:45</a></p>
      <template #solution><p>原指数 <MathFormula tex="\frac1{x^2}" /> 发散。改写后选 <MathFormula tex="u(x)=(1+t)^{\frac1t}" />、<MathFormula tex="v(x)=\frac{t}{x^2}" />，此时底数趋于正数 <MathFormula tex="e" />，指数趋于有限值 <MathFormula tex="-\frac12" />，恰好能应用上述结论。</p></template></LessonExample>
  </section>
  <section id="extrema" data-group="闭区间上连续函数的性质">
    <h2>定理 6、7 · 有界性与最值</h2>
    <PurposeCard ask="怎样保证函数值不会冲到无穷大？">有限闭区间加上连续，就能保证。不必画图，也不必算出具体范围。</PurposeCard>
    <div class="theorem"><h3>定理 6 · 有界性定理</h3><p>若 <MathFormula tex="f" /> 在有限闭区间 <MathFormula tex="[a,b]" /> 上连续，则存在常数 <MathFormula tex="K" />，使每个 <MathFormula tex="x\in[a,b]" /> 都满足 <MathFormula tex="|f(x)|\le K" />。同一个界要管住整个区间。 <a class="tc" :href="replay(1890)">31:30</a></p></div>
    <PurposeCard ask="怎样确定最大值和最小值真的取得到？">求最值前要先知道它存在。这条定理给出保证，后面证明罗尔定理也从这里开始。</PurposeCard>
    <div class="theorem"><h3>定理 7 · 最大值与最小值定理</h3><p>在同样条件下，存在 <MathFormula tex="x_m,x_M\in[a,b]" />，使 <MathFormula tex="f(x_m)\le f(x)\le f(x_M)" /> 对全区间成立。上下界可以选为函数实际取到的两个值。 <a class="tc" :href="replay(1965)">32:45</a></p></div>

      <figure class="example-plot"><img src="../assets/plots/continuous-extrema.svg" alt="闭区间上的曲线，标出最大值、最小值和两个端点"><figcaption>从最高和最低的实心点向纵轴读数。两个最值都可能在区间内部取得，单比较端点会漏掉它们。</figcaption></figure>
    <LessonExample label="板书反例 · 去掉两个端点"><p>一条严格递增的线段只保留内部，左右端的高度分别为 <MathFormula tex="1" /> 与 <MathFormula tex="4" />。它有界吗？能否取到最大值或最小值？ <a class="tc" :href="replay(2085)">34:45</a></p>
      <template #solution><p>值域为 <MathFormula tex="(1,4)" />，因而有界。任取内部一点，都能向左或向右再走一点，分别得到更小或更大的值。两端被排除，两个最值都取不到。</p>

      <figure class="example-plot"><img src="../assets/plots/continuous-open.svg" alt="递增线段的两个端点均为空心"><figcaption>空心点的高度给出上下界，但这两个高度都不属于值域。</figcaption></figure>
      </template></LessonExample>
  </section>
  <section id="intermediate" data-group="闭区间上连续函数的性质">
    <h2>定理 8 · 介值定理</h2>
    <PurposeCard ask="连续变化时，会不会跳过某个中间值？">不会。温度从十度连续升到二十度，途中必然经过十五度。它用来证明某个值一定能取到。</PurposeCard>
    <div class="theorem"><h3>端点函数值之间的每个值都能取到</h3><p>设 <MathFormula tex="f" /> 在 <MathFormula tex="[a,b]" /> 上连续，且 <MathFormula tex="f(a)\ne f(b)" />。对严格介于两端函数值之间的任意数 <MathFormula tex="\mu" />，至少存在一个 <MathFormula tex="\xi\in(a,b)" />，使 <MathFormula tex="f(\xi)=\mu" />。 <a class="tc" :href="replay(2115)">35:15</a></p></div>

      <figure class="example-plot"><img src="../assets/plots/continuous-intermediate.svg" alt="连续曲线与同一水平线相交三次，标有端点和交点"><figcaption>先在两端高度之间选一条水平线，再从交点向横轴读位置。图中三个位置都取到同一个值。</figcaption></figure>
    <p><b>用最值表述。</b> 若 <MathFormula tex="m,M" /> 是最小值和最大值，任取 <MathFormula tex="m<C<M" />，在取得这两个最值的点之间应用定理 8，就有 <MathFormula tex="f(\xi)=C" />。连同已取到的两个最值，整个值域就是 <MathFormula tex="[m,M]" />。 <a class="tc" :href="replay(2340)">39:00</a></p>
  </section>
  <section id="zeros" data-group="闭区间上连续函数的性质">
    <h2>推论 2 · 零点定理</h2>
    <PurposeCard ask="方程解不出来，怎样知道它有没有根？">找两个点，使函数值一正一负，中间就至少有一个根。二分法求近似根也依靠它。</PurposeCard>
    <div class="theorem"><h3>连续且端点异号，内部至少有一个零点</h3><p>使 <MathFormula tex="f(\xi)=0" /> 的自变量 <MathFormula tex="\xi" /> 称为零点。若 <MathFormula tex="f" /> 在 <MathFormula tex="[a,b]" /> 上连续且 <MathFormula tex="f(a)f(b)<0" />，在介值定理中取 <MathFormula tex="\mu=0" />，就得到某个 <MathFormula tex="\xi\in(a,b)" /> 满足 <MathFormula tex="f(\xi)=0" />。 <a class="tc" :href="replay(2490)">41:30</a></p></div>
    <p>把介值图中的水平线看作零高度，同一条曲线可以多次穿过它。零点定理保证存在性，证明唯一性还需要严格单调等条件。 <a class="tc" :href="replay(2565)">42:45</a></p>
    <LessonExample label="例 5 · 指数方程的实根"><p>证明方程 <MathFormula tex="e^{3x}-x=2" /> 在 <MathFormula tex="(0,1)" /> 内至少有一个实根。 <a class="tc" :href="replay(2690)">44:50</a></p>
      <template #solution><p>取 <MathFormula tex="f(x)=e^{3x}-x-2" />。它在 <MathFormula tex="[0,1]" /> 连续，且 <MathFormula tex="f(0)=-1<0" />、<MathFormula tex="f(1)=e^3-3>0" />。由零点定理，存在 <MathFormula tex="\xi\in(0,1)" /> 使 <MathFormula tex="f(\xi)=0" />，即 <MathFormula tex="e^{3\xi}-\xi=2" />。</p></template></LessonExample>
    <LessonExample label="例 6 · 正根的上界"><p>设 <MathFormula tex="a>0,\ b>0" />。证明方程 <MathFormula tex="x=a\sin x+b" /> 至少有一个正根，且这个根不超过 <MathFormula tex="a+b" />。 <a class="tc" :href="replay(2880)">48:00</a></p>
      <template #solution><p>令 <MathFormula tex="F(x)=x-a\sin x-b" />。题目允许根恰在右端，选区间 <MathFormula tex="[0,a+b]" />。函数在该区间连续，<MathFormula tex="F(0)=-b<0" />，而</p>
        <MathFormula display tex="F(a+b)=a\bigl(1-\sin(a+b)\bigr)\ge0." />
        <p>若等于零，<MathFormula tex="a+b" /> 本身就是正根。若大于零，两端严格异号，由零点定理得到内部正根。两种情形合起来，都有 <MathFormula tex="0<\xi\le a+b" />。 <a class="tc" :href="replay(3240)">54:00</a></p></template></LessonExample>
  </section>
  <section id="bisection" data-group="程序应用">
    <h2>程序应用 · 用二分法定位方程的根</h2>
    <LessonExample label="程序题 · 求例 5 的近似解"><p>在例 5 的区间 <MathFormula tex="[0,1]" /> 内，用 Python 找到一个近似根，使绝对误差小于 <MathFormula tex="10^{-6}" />。怎样保证每次缩小区间之后里面仍有根？</p>
      <template #solution><p>起初左负右正。计算中点的函数值，若恰为零就结束，否则用中点替换同号端点。新闭区间仍满足零点定理。二分二十次后，区间长度为 <MathFormula tex="2^{-20}" />，取中点的误差至多为 <MathFormula tex="2^{-21}<10^{-6}" />。</p>
        <pre><code>from math import exp

left, right = 0.0, 1.0
for _ in range(20):
    mid = (left + right) / 2
    value = exp(3 * mid) - mid - 2
    if value == 0:
        left = right = mid
        break
    if value &lt; 0:
        left = mid
    else:
        right = mid

print(f"{(left + right) / 2:.8f}")</code></pre>
      </template></LessonExample>
  </section>
</article>
</template>

<style scoped>
.lesson-body figure.example-plot { width: min(100%, 280px); margin: 1em 0; }
pre { max-width: 100%; overflow-x: auto; }
</style>
