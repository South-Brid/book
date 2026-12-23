<script setup>
import PurposeCard from './PurposeCard.vue'
import RollePlots from './RollePlots.vue'
import LagrangePlot from './LagrangePlot.vue'
import MeanValueFigure from './MeanValueFigure.vue'
import FrameSteps from './FrameSteps.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=16&t=' + seconds
</script>

<template>
<article class="lesson-body mean-value">
  <section id="rolle" data-group="罗尔定理">
    <h2>定理 1 · 罗尔定理</h2>
    <p>两个端点一样高，曲线中间一定有水平切线吗？先看整段曲线是否连续，再看内部有没有不可导的点。 <a class="tc" :href="replay(3)">00:03</a></p>
    <PurposeCard ask="怎样证明导数在某处等于零，却不必把那一点求出来？">曲线从一个高度出发又回到同样的高度，途中必有一处切线水平。证明方程有根时常用它。</PurposeCard>
    <div class="theorem">
      <h3>罗尔定理 · 三个条件与一个结论</h3>
      <p>设 <MathFormula tex="a<b" />，函数 <MathFormula tex="f" /> 满足以下三个条件。 <a class="tc" :href="replay(33)">00:33</a> <a class="tc" :href="replay(57)">00:57</a></p>
      <ol>
        <li>在闭区间 <MathFormula tex="[a,b]" /> 上连续，包括两个端点处的单侧连续。</li>
        <li>在开区间 <MathFormula tex="(a,b)" /> 内处处可导。</li>
        <li>两个端点的函数值相等，即 <MathFormula tex="f(a)=f(b)" />。</li>
      </ol>
      <p>那么开区间内至少存在一点 <MathFormula tex="\xi" />，使得</p>
      <MathFormula display tex="\xi\in(a,b),\qquad f'(\xi)=0." />
    </div>
    <p>在图上，导数为零表示切线平行于横轴。先看一条拱形曲线，再看先上升、后下降、又上升的曲线。数一数有几处水平切线。 <a class="tc" :href="replay(111)">01:51</a> <a class="tc" :href="replay(135)">02:15</a> <a class="tc" :href="replay(165)">02:45</a></p>
    <RollePlots />
    <p><strong>“至少一点”允许有多个点。</strong>符号 <MathFormula tex="\xi" /> 表示满足条件的某个横坐标。它可以偏向任何一端，也不必等于区间中点 <MathFormula tex="\frac{a+b}{2}" />。</p>
  </section>

  <section id="rolle-proof" data-group="罗尔定理">
    <h2>证明 · 水平切线为什么会出现</h2>
    <p><strong>第一步，连续性保证能取到最值。</strong>由闭区间上连续函数的最值定理，<MathFormula tex="f" /> 在 <MathFormula tex="[a,b]" /> 上取得最大值 <MathFormula tex="M" /> 和最小值 <MathFormula tex="m" />。分两种情形讨论。 <a class="tc" :href="replay(183)">03:03</a></p>
    <MathFormula display tex="m\le f(x)\le M,\qquad x\in[a,b]." />
    <p>当 <MathFormula tex="M=m" /> 时，夹在两者之间的所有函数值都相同，因而 <MathFormula tex="f(x)\equiv M" />。常函数在每个内点的导数都是零，任选一个内点即可。 <a class="tc" :href="replay(255)">04:15</a></p>
    <p><strong>第二步，端点等高保证至少有一个最值在内部取得。</strong>当 <MathFormula tex="M>m" /> 时，公共端点值 <MathFormula tex="f(a)=f(b)" /> 不可能同时等于这两个不同的数。 <a class="tc" :href="replay(279)">04:39</a> <a class="tc" :href="replay(339)">05:39</a></p>
    <ul>
      <li>若 <MathFormula tex="f(a)\ne M" />，两个端点都取不到最大值，存在内点 <MathFormula tex="\xi" /> 使 <MathFormula tex="f(\xi)=M" />。 <a class="tc" :href="replay(381)">06:21</a></li>
      <li>若 <MathFormula tex="f(a)=M" />，则 <MathFormula tex="f(a)=f(b)>m" />，最小值必在内部取得。</li>
    </ul>
    <p><strong>第三步，内点可导使左右导数相等。</strong>先看取到最大值的情形。只要 <MathFormula tex="\Delta x" /> 足够小，左右两边都有 <MathFormula tex="f(\xi+\Delta x)-f(\xi)\le0" />。分子保持非正，分母的符号决定差商的方向。</p>
    <p>从右边靠近时，<MathFormula tex="\Delta x>0" />，所以右导数非正。 <a class="tc" :href="replay(447)">07:27</a> <a class="tc" :href="replay(483)">08:03</a></p>
    <MathFormula display tex="f'_+(\xi)=\lim_{\Delta x\to0^+}\frac{f(\xi+\Delta x)-f(\xi)}{\Delta x}\le0." />
    <p>从左边靠近时，<MathFormula tex="\Delta x<0" />，所以左导数非负。 <a class="tc" :href="replay(513)">08:33</a></p>
    <MathFormula display tex="f'_-(\xi)=\lim_{\Delta x\to0^-}\frac{f(\xi+\Delta x)-f(\xi)}{\Delta x}\ge0." />
    <p>由于 <MathFormula tex="\xi" /> 是可导的内点，这两个单侧导数必须是同一个数。它既不小于零也不大于零，只能为零。 <a class="tc" :href="replay(555)">09:15</a></p>
    <MathFormula display tex="0\le f'_-(\xi)=f'(\xi)=f'_+(\xi)\le0." />
    <p>若内部取得的是最小值，差商的分子非负，上面两个不等号同时反向，同样得到 <MathFormula tex="f'(\xi)=0" />。至此两种情形都已证明。</p>
  </section>

  <section id="rolle-cases" data-group="罗尔定理">
    <h2>图 3-2 · 少一个条件会怎样</h2>
    <p>有条件不满足时，罗尔定理就不能保证结论。下面四幅图里，每一条曲线在区间内部都找不到水平切线。先看中间和右端有没有断开，再看尖角和端点高度。 <a class="tc" :href="replay(561)">09:21</a> <a class="tc" :href="replay(597)">09:57</a> <a class="tc" :href="replay(609)">10:09</a> <a class="tc" :href="replay(633)">10:33</a> <a class="tc" :href="replay(651)">10:51</a></p>
    <RollePlots cases />
    <p><strong>不能用定理，能否断定结论一定不成立？</strong>也不能。例如 <MathFormula tex="f(x)=x^2" /> 在 <MathFormula tex="[-1,2]" /> 上的端点值分别为 <MathFormula tex="1" /> 和 <MathFormula tex="4" />，内部却有 <MathFormula tex="f'(0)=0" />。三个条件合起来足以推出结论，从结论却不能倒推出全部条件。</p>
  </section>

  <section id="rolle-examples" data-group="罗尔定理">
    <h2>例 1–2 · 验证条件与构造辅助函数</h2>
    <LessonExample label="例 1 · 求出罗尔定理中的点">
      <p>验证函数 <MathFormula tex="f(x)=x\sqrt{3-x}" /> 在 <MathFormula tex="[0,3]" /> 上满足罗尔定理的条件，并求出定理中的 <MathFormula tex="\xi" />。 <a class="tc" :href="replay(657)">10:57</a></p>
      <template #solution>
        <p><strong>先核对三个条件。</strong>当 <MathFormula tex="0\le x\le3" /> 时，<MathFormula tex="3-x\ge0" />，根式有意义。两个连续函数相乘，所得函数在整个闭区间上连续。 <a class="tc" :href="replay(675)">11:15</a> <a class="tc" :href="replay(753)">12:33</a></p>
        <p>当 <MathFormula tex="0<x<3" /> 时，<MathFormula tex="3-x>0" />，用乘积和复合函数求导法则得到 <a class="tc" :href="replay(807)">13:27</a></p>
        <MathFormula display tex="\begin{aligned}f'(x)&=\sqrt{3-x}+x\cdot\frac{-1}{2\sqrt{3-x}}\\[4pt]&=\sqrt{3-x}-\frac{x}{2\sqrt{3-x}}.\end{aligned}" />
        <p>区间内部的分母处处不为零。虽然上式不能代入右端点 <MathFormula tex="3" />，定理只要求开区间内可导。最后分别代入两个端点。 <a class="tc" :href="replay(837)">13:57</a></p>
        <MathFormula display tex="\begin{aligned}f(0)&=0\cdot\sqrt3=0,\\f(3)&=3\cdot\sqrt0=0.\end{aligned}" />
        <p><strong>再用定理并解方程。</strong>罗尔定理保证至少有一个 <MathFormula tex="\xi\in(0,3)" /> 使 <MathFormula tex="f'(\xi)=0" />。把第二项移到右边，两边乘以正数 <MathFormula tex="2\sqrt{3-\xi}" />。 <a class="tc" :href="replay(849)">14:09</a> <a class="tc" :href="replay(873)">14:33</a> <a class="tc" :href="replay(891)">14:51</a></p>
        <MathFormula display tex="\begin{aligned}\sqrt{3-\xi}&=\frac{\xi}{2\sqrt{3-\xi}},\\[4pt]3-\xi&=\frac{\xi}{2},\\[3pt]\xi&=2\in(0,3).\end{aligned}" />
        <RollePlots example />
        <p>本题只有这一个解，这是由方程算出来的。罗尔定理本身只保证存在。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 让两个端点自动相等">
      <p>设 <MathFormula tex="a>0" />，函数 <MathFormula tex="f" /> 在 <MathFormula tex="[0,a]" /> 上连续，在 <MathFormula tex="(0,a)" /> 内可导，且 <MathFormula tex="f(a)=0" />。证明存在一点 <MathFormula tex="\xi\in(0,a)" />，使得 <a class="tc" :href="replay(897)">14:57</a></p>
      <MathFormula display tex="f(\xi)+\xi f'(\xi)=0." />
      <template #solution>
        <p><strong>检查还缺什么。</strong>题设给了连续和可导，只告诉我们右端点值为零，并未给出 <MathFormula tex="f(0)" />。因此无法直接对 <MathFormula tex="f" /> 用罗尔定理。 <a class="tc" :href="replay(921)">15:21</a></p>
        <p><strong>从结论倒推。</strong>暂时把 <MathFormula tex="\xi" /> 换成变量 <MathFormula tex="x" />。目标式的左端恰好是乘积求导后得到的两项。 <a class="tc" :href="replay(969)">16:09</a> <a class="tc" :href="replay(993)">16:33</a> <a class="tc" :href="replay(1005)">16:45</a></p>
        <MathFormula display tex="\bigl(xf(x)\bigr)'=f(x)+xf'(x)." />
        <p>令 <MathFormula tex="F(x)=xf(x)" />。由乘积的连续性和可导性，<MathFormula tex="F" /> 在 <MathFormula tex="[0,a]" /> 上连续，在 <MathFormula tex="(0,a)" /> 内可导。 <a class="tc" :href="replay(1023)">17:03</a> <a class="tc" :href="replay(1041)">17:21</a></p>
        <MathFormula display tex="\begin{aligned}F(0)&=0\cdot f(0)=0,\\F(a)&=a f(a)=0.\end{aligned}" />
        <p>左端由因子 <MathFormula tex="x" /> 保证为零，右端由题设 <MathFormula tex="f(a)=0" /> 保证为零。这样就补齐了第三个条件。 <a class="tc" :href="replay(1059)">17:39</a> <a class="tc" :href="replay(1089)">18:09</a></p>
        <p><strong>对辅助函数用罗尔定理。</strong>存在 <MathFormula tex="\xi\in(0,a)" />，使 <MathFormula tex="F'(\xi)=0" />。把刚才的乘积求导公式代回，得到所求。 <a class="tc" :href="replay(1101)">18:21</a> <a class="tc" :href="replay(1119)">18:39</a></p>
        <MathFormula display tex="0=F'(\xi)=f(\xi)+\xi f'(\xi)." />
      </template>
    </LessonExample>
  </section>

  <section id="lagrange" data-group="拉格朗日中值定理">
    <h2>定理 2 · 拉格朗日中值定理</h2>
    <p>去掉端点等高的条件，连接两个端点的弦就可能倾斜。此时要找的是一条与这条弦平行的切线。 <a class="tc" :href="replay(1131)">18:51</a></p>
    <PurposeCard ask="知道整段的平均变化率，能推出某一瞬间的变化率吗？">能。一小时走了六十公里，途中必有一刻速度恰好是每小时六十公里。它把函数值的差和导数联系起来，用导数研究函数大多从这里出发。</PurposeCard>
    <div class="theorem">
      <h3>平均变化率等于某个内点的瞬时变化率</h3>
      <p>设 <MathFormula tex="a<b" />。若 <MathFormula tex="f" /> 在闭区间 <MathFormula tex="[a,b]" /> 上连续，在开区间 <MathFormula tex="(a,b)" /> 内可导，则至少存在一点 <MathFormula tex="\xi\in(a,b)" />，使得 <a class="tc" :href="replay(1143)">19:03</a> <a class="tc" :href="replay(1161)">19:21</a></p>
      <MathFormula display tex="f'(\xi)=\frac{f(b)-f(a)}{b-a}." />
    </div>
    <p>连接 <MathFormula tex="A(a,f(a))" /> 和 <MathFormula tex="B(b,f(b))" />。从 <MathFormula tex="A" /> 到 <MathFormula tex="B" />，横坐标增加 <MathFormula tex="b-a" />，纵坐标改变 <MathFormula tex="f(b)-f(a)" />。若割线的倾角为 <MathFormula tex="\theta" />，则它的斜率为 <a class="tc" :href="replay(1185)">19:45</a> <a class="tc" :href="replay(1221)">20:21</a> <a class="tc" :href="replay(1263)">21:03</a></p>
    <MathFormula display tex="k=\tan\theta=\frac{f(b)-f(a)}{b-a}." />
    <p>在曲线上寻找切线斜率也等于 <MathFormula tex="k" /> 的点。切点的横坐标就是定理中的 <MathFormula tex="\xi" />。同一条弦可能对应两条不同的平行切线。 <a class="tc" :href="replay(1275)">21:15</a> <a class="tc" :href="replay(1329)">22:09</a> <a class="tc" :href="replay(1347)">22:27</a> <a class="tc" :href="replay(1383)">23:03</a></p>
    <LagrangePlot />
    <p><strong>回看罗尔定理。</strong>如果 <MathFormula tex="f(a)=f(b)" />，割线斜率为零，拉格朗日中值定理的结论就变成 <MathFormula tex="f'(\xi)=0" />。这说明罗尔定理是其中的特殊情形。 <a class="tc" :href="replay(1395)">23:15</a> <a class="tc" :href="replay(1413)">23:33</a></p>
  </section>

  <section id="lagrange-proof" data-group="拉格朗日中值定理">
    <h2>证明 · 减去割线，得到两个零点</h2>
    <p>已经知道怎样处理两端等高的函数。若原函数的端点不等高，可以从每个函数值中减去同一横坐标处的割线高度。记割线方程为 <MathFormula tex="y=\ell(x)" />，构造辅助函数 <a class="tc" :href="replay(1431)">23:51</a> <a class="tc" :href="replay(1449)">24:09</a></p>
    <MathFormula display tex="\begin{aligned}k&=\frac{f(b)-f(a)}{b-a},\\[4pt]\ell(x)&=f(a)+k(x-a),\\\varphi(x)&=f(x)-\ell(x)\\&=f(x)-f(a)-k(x-a).\end{aligned}" />
    <p>减去一次函数后，闭区间上的连续性和开区间内的可导性都保留了。再看两个端点，割线与原曲线在这两处高度相同。 <a class="tc" :href="replay(1467)">24:27</a> <a class="tc" :href="replay(1485)">24:45</a></p>
    <MathFormula display tex="\begin{aligned}\varphi(a)&=f(a)-f(a)-k\cdot0=0,\\\varphi(b)&=f(b)-f(a)-k(b-a)=0.\end{aligned}" />
    <p><strong>此处用定理 1。</strong>对 <MathFormula tex="\varphi" /> 用罗尔定理，得到一个内点 <MathFormula tex="\xi" /> 使 <MathFormula tex="\varphi'(\xi)=0" />。把辅助函数的导数展开。 <a class="tc" :href="replay(1503)">25:03</a></p>
    <MathFormula display tex="\begin{aligned}0&=\varphi'(\xi)=f'(\xi)-k,\\[3pt]f'(\xi)&=k=\frac{f(b)-f(a)}{b-a}.\end{aligned}" />
    <p><strong>增量形式。</strong>把区间长度乘回去，便得到一个精确等式。 <a class="tc" :href="replay(1509)">25:09</a> <a class="tc" :href="replay(1527)">25:27</a></p>
    <MathFormula display tex="f(b)-f(a)=(b-a)f'(\xi)." />
    <p>上一课用起点的导数估计一小步的变化。这一式描述整个区间的实际增量，代价是一般只知道 <MathFormula tex="a<\xi<b" />，没有预先指定取哪一点。证明不等式时，知道它的范围往往已经够用。</p>
  </section>

  <section id="corollaries" data-group="拉格朗日中值定理">
    <h2>推论 1–2 · 从导数判断函数</h2>
    <PurposeCard ask="怎样证明一个式子始终是同一个数？">只要证明它在区间上的导数处处为零，再代入一个方便的点求出这个数。</PurposeCard>
    <div class="theorem">
      <h3>推论 1 · 导数恒为零的函数是常数</h3>
      <p>若 <MathFormula tex="f" /> 在区间 <MathFormula tex="I" /> 上连续，在其内部可导，且内部每一点都有 <MathFormula tex="f'(x)=0" />，那么存在常数 <MathFormula tex="C" />，使得 <MathFormula tex="f(x)=C" /> 对所有 <MathFormula tex="x\in I" /> 成立。 <a class="tc" :href="replay(1539)">25:39</a></p>
    </div>
    <p>常数的导数是零。要证明反过来也成立，只要证明区间内任意两点的函数值相同。任取 <MathFormula tex="x_1,x_2\in I" /> 且 <MathFormula tex="x_1<x_2" />，则连接它们的整段 <MathFormula tex="[x_1,x_2]" /> 都在 <MathFormula tex="I" /> 内。 <a class="tc" :href="replay(1563)">26:03</a> <a class="tc" :href="replay(1623)">27:03</a></p>
    <p>在这段闭区间上用定理 2，存在 <MathFormula tex="\xi\in(x_1,x_2)" />，使得 <a class="tc" :href="replay(1641)">27:21</a> <a class="tc" :href="replay(1665)">27:45</a></p>
    <MathFormula display tex="\frac{f(x_2)-f(x_1)}{x_2-x_1}=f'(\xi)=0." />
    <p>由于 <MathFormula tex="x_2-x_1>0" />，分子必为零，即 <MathFormula tex="f(x_2)=f(x_1)" />。这两点可以任取，所以函数在整个区间上是常数。 <a class="tc" :href="replay(1689)">28:09</a></p>
    <PurposeCard ask="两个函数变化得一样快，它们有什么关系？">只相差一个常数，图像上下平移就能重合。求不定积分要加常数，原因就在这里。</PurposeCard>
    <div class="theorem">
      <h3>推论 2 · 导数相同的两个函数只差一个常数</h3>
      <p>若 <MathFormula tex="f,g" /> 在同一区间 <MathFormula tex="I" /> 上连续，在其内部可导，且内部处处有 <MathFormula tex="f'(x)=g'(x)" />，则存在常数 <MathFormula tex="C" />，使得 <a class="tc" :href="replay(1701)">28:21</a></p>
      <MathFormula display tex="f(x)=g(x)+C,\qquad x\in I." />
    </div>
    <p>令 <MathFormula tex="F(x)=f(x)-g(x)" />。它在 <MathFormula tex="I" /> 上连续，并且在区间内部满足 <a class="tc" :href="replay(1725)">28:45</a> <a class="tc" :href="replay(1737)">28:57</a></p>
    <MathFormula display tex="F'(x)=f'(x)-g'(x)=0." />
    <p><strong>此处用推论 1。</strong>差函数 <MathFormula tex="F" /> 恒为常数，移项即得结论。若已知两函数在某一点的值，就可以用 <MathFormula tex="C=f(x_0)-g(x_0)" /> 确定这个常数。 <a class="tc" :href="replay(1773)">29:33</a></p>
  </section>

  <section id="conditions" data-group="拉格朗日中值定理的应用">
    <h2>例 3 · 如何检查适用条件</h2>
    <LessonExample label="例 3 · 判断哪一个函数符合条件">
      <p>下列函数在 <MathFormula tex="[-1,1]" /> 上满足拉格朗日中值定理条件的是哪一个？ <a class="tc" :href="replay(1779)">29:39</a></p>
      <div class="choices">
        <MathFormula display tex="\mathrm{A}.\quad f(x)=\cos\frac1x" />
        <MathFormula display tex="\mathrm{B}.\quad f(x)=|x|" />
        <MathFormula display tex="\mathrm{C}.\quad f(x)=\ln(1+x^2)" />
        <MathFormula display tex="\mathrm{D}.\quad f(x)=\frac1{\sqrt{1-x}}" />
      </div>
      <template #solution>
        <p><strong>A　先查区间内部是否都有定义。</strong>在 <MathFormula tex="x=0" /> 处分式没有意义，函数没有定义。即使补上一个点值，振荡也使极限不存在，不能在这里连续。 <a class="tc" :href="replay(1803)">30:03</a> <a class="tc" :href="replay(1815)">30:15</a></p>
        <p><strong>B　再看连续的曲线是否处处可导。</strong>绝对值函数在整个闭区间连续，但原点是尖角，左右导数不同。 <a class="tc" :href="replay(1827)">30:27</a> <a class="tc" :href="replay(1839)">30:39</a></p>
        <MeanValueFigure kind="corner" />
        <MathFormula display tex="f'_-(0)=-1,\qquad f'_+(0)=1." />
        <p><strong>D　检查端点。</strong>在 <MathFormula tex="x=1" /> 时分母为零，函数在右端点没有定义。端点可以不可导，却仍然需要有函数值并满足单侧连续。 <a class="tc" :href="replay(1857)">30:57</a> <a class="tc" :href="replay(1875)">31:15</a></p>
        <p><strong>C　两条都成立。</strong>对所有实数都有 <MathFormula tex="1+x^2>0" />，对数的真数始终为正，函数连续且可导，导数为 <a class="tc" :href="replay(1881)">31:21</a></p>
        <MathFormula display tex="f'(x)=\frac{2x}{1+x^2}." />
        <p>因此应选 <strong>C</strong>。题目只要求判断适用条件，核对到这里已经足够。</p>
      </template>
    </LessonExample>
  </section>

  <section id="powers" data-group="拉格朗日中值定理的应用">
    <h2>例 4 · 用导数估计幂的差</h2>
    <LessonExample label="例 4 · 证明幂差不等式">
      <p>设 <MathFormula tex="b>a>0" />，且 <MathFormula tex="n>1" />。证明下列不等式。 <a class="tc" :href="replay(1887)">31:27</a></p>
      <MathFormula display tex="\begin{aligned}na^{n-1}(b-a)&<b^n-a^n\\&<nb^{n-1}(b-a).\end{aligned}" />
      <template #solution>
        <p><strong>先辨认差商。</strong>左右两端都有正因子 <MathFormula tex="b-a" />。将三边同除以它，不等号方向不变，目标等价于 <a class="tc" :href="replay(1905)">31:45</a> <a class="tc" :href="replay(1929)">32:09</a></p>
        <MathFormula display tex="na^{n-1}<\frac{b^n-a^n}{b-a}<nb^{n-1}." />
        <p>中间的分子正是幂函数在两个端点的函数值之差。取 <MathFormula tex="f(x)=x^n" />，由于 <MathFormula tex="a>0" />，函数在 <MathFormula tex="[a,b]" /> 上连续，在 <MathFormula tex="(a,b)" /> 内可导。 <a class="tc" :href="replay(1953)">32:33</a> <a class="tc" :href="replay(1965)">32:45</a></p>
        <p><strong>用定理 2 把差商换成导数。</strong>存在 <MathFormula tex="\xi\in(a,b)" />，使得 <a class="tc" :href="replay(1983)">33:03</a> <a class="tc" :href="replay(2013)">33:33</a> <a class="tc" :href="replay(2061)">34:21</a></p>
        <MathFormula display tex="\begin{aligned}\frac{b^n-a^n}{b-a}&=\frac{f(b)-f(a)}{b-a}\\[4pt]&=f'(\xi)=n\xi^{n-1}.\end{aligned}" />
        <p><strong>利用中值点的位置。</strong>由 <MathFormula tex="0<a<\xi<b" /> 和 <MathFormula tex="n-1>0" />，在正半轴上取这个幂次保持严格大小关系。再乘以正数 <MathFormula tex="n" />。 <a class="tc" :href="replay(2073)">34:33</a> <a class="tc" :href="replay(2127)">35:27</a> <a class="tc" :href="replay(2175)">36:15</a></p>
        <MathFormula display tex="\begin{aligned}a^{n-1}&<\xi^{n-1}<b^{n-1},\\na^{n-1}&<n\xi^{n-1}<nb^{n-1}.\end{aligned}" />
        <p>代回差商，三边同乘 <MathFormula tex="b-a>0" />，就得到题设的两个界。 <a class="tc" :href="replay(2199)">36:39</a> <a class="tc" :href="replay(2205)">36:45</a></p>
        <MathFormula display tex="\begin{aligned}na^{n-1}(b-a)&<b^n-a^n\\&<nb^{n-1}(b-a).\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="logarithm" data-group="拉格朗日中值定理的应用">
    <h2>例 5 · 怎样从对数式选出区间</h2>
    <LessonExample label="例 5 · 证明对数不等式">
      <p>证明对任意 <MathFormula tex="x>0" />，都有 <a class="tc" :href="replay(2217)">36:57</a></p>
      <MathFormula display tex="\frac{x}{1+x}<\ln(1+x)<x." />
      <template #solution>
        <p><strong>先找两个端点。</strong>把目标的三边都除以正数 <MathFormula tex="x" />。中间出现的分式可以写成差商，因为 <MathFormula tex="\ln(1+0)=0" />。 <a class="tc" :href="replay(2235)">37:15</a> <a class="tc" :href="replay(2259)">37:39</a> <a class="tc" :href="replay(2271)">37:51</a></p>
        <MathFormula display tex="\frac{\ln(1+x)}x=\frac{\ln(1+x)-\ln(1+0)}{x-0}." />
        <p>把给定的 <MathFormula tex="x" /> 固定为右端点，另用 <MathFormula tex="t" /> 表示区间内的变量。令 <MathFormula tex="f(t)=\ln(1+t)" />。当 <MathFormula tex="0\le t\le x" /> 时，<MathFormula tex="1+t\ge1" />，故 <MathFormula tex="f" /> 在 <MathFormula tex="[0,x]" /> 上连续，在 <MathFormula tex="(0,x)" /> 内可导。 <a class="tc" :href="replay(2307)">38:27</a> <a class="tc" :href="replay(2331)">38:51</a></p>
        <MeanValueFigure kind="interval" />
        <p><strong>套用定理 2。</strong>导数为 <MathFormula tex="f'(t)=\frac1{1+t}" />。存在某个 <MathFormula tex="\xi\in(0,x)" />，使得 <a class="tc" :href="replay(2367)">39:27</a> <a class="tc" :href="replay(2379)">39:39</a> <a class="tc" :href="replay(2403)">40:03</a></p>
        <MathFormula display tex="\begin{aligned}\frac{\ln(1+x)}x&=\frac{f(x)-f(0)}{x-0}\\[5pt]&=f'(\xi)=\frac1{1+\xi}.\end{aligned}" />
        <p>由中值点落在两个端点之间，先同时加 <MathFormula tex="1" />，再对三个正数取倒数。因此大小顺序反过来。 <a class="tc" :href="replay(2439)">40:39</a> <a class="tc" :href="replay(2475)">41:15</a></p>
        <MathFormula display tex="\begin{aligned}0&<\xi<x,\\1&<1+\xi<1+x,\\[4pt]1&>\frac1{1+\xi}>\frac1{1+x}.\end{aligned}" />
        <p>中间换回差商，按从小到大的顺序写，再乘以 <MathFormula tex="x>0" />。 <a class="tc" :href="replay(2505)">41:45</a> <a class="tc" :href="replay(2523)">42:03</a></p>
        <MathFormula display tex="\begin{aligned}\frac1{1+x}&<\frac{\ln(1+x)}x<1,\\[5pt]\frac{x}{1+x}&<\ln(1+x)<x.\end{aligned}" />
        <p><strong>板书勘误。</strong>末行左端的分子漏写了因子 <MathFormula tex="x" />。三边同乘 <MathFormula tex="x" /> 时，左端也应从 <MathFormula tex="\frac1{1+x}" /> 变成 <MathFormula tex="\frac{x}{1+x}" />，与题干一致。 <a class="tc" :href="replay(2529)">42:09</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="inverse-trig" data-group="拉格朗日中值定理的应用">
    <h2>例 6 · 如何证明一个和恒为常数</h2>
    <LessonExample label="例 6 · 反正弦与反余弦的和">
      <p>证明对所有 <MathFormula tex="-1\le x\le1" />，都有 <a class="tc" :href="replay(2547)">42:27</a></p>
      <MathFormula display tex="\arcsin x+\arccos x=\frac{\pi}{2}." />
      <template #solution>
        <p>把两条反三角函数曲线画在同一坐标系内。在相同的横坐标处，一条曲线的高度在增加，另一条在减小。用导数检查两者的变化能否恰好抵消。 <a class="tc" :href="replay(2571)">42:51</a> <a class="tc" :href="replay(2607)">43:27</a></p>
        <MeanValueFigure kind="inverse" />
        <p><strong>先证开区间内为常数。</strong>记 <MathFormula tex="f(x)=\arcsin x+\arccos x" />。在 <MathFormula tex="-1<x<1" /> 时，两个根式分母都不为零，可以逐项求导。 <a class="tc" :href="replay(2655)">44:15</a> <a class="tc" :href="replay(2679)">44:39</a></p>
        <MathFormula display tex="\begin{aligned}f'(x)&=\frac1{\sqrt{1-x^2}}-\frac1{\sqrt{1-x^2}}\\[3pt]&=0.\end{aligned}" />
        <p>由推论 1，函数在 <MathFormula tex="(-1,1)" /> 上等于某个常数。代入容易计算的点 <MathFormula tex="x=0" />，确定这个常数。 <a class="tc" :href="replay(2715)">45:15</a> <a class="tc" :href="replay(2739)">45:39</a></p>
        <MathFormula display tex="C=f(0)=0+\frac{\pi}{2}=\frac{\pi}{2}." />
        <p><strong>再单独核对两个端点。</strong>在 <MathFormula tex="x=\pm1" /> 处，上面的导数公式不能使用。回到原函数，按反三角函数的主值分别代入。 <a class="tc" :href="replay(2769)">46:09</a> <a class="tc" :href="replay(2793)">46:33</a></p>
        <MathFormula display tex="\begin{aligned}f(1)&=\frac{\pi}{2}+0=\frac{\pi}{2},\\[4pt]f(-1)&=-\frac{\pi}{2}+\pi=\frac{\pi}{2}.\end{aligned}" />
        <p>因此等式在整个闭区间 <MathFormula tex="[-1,1]" /> 上成立。 <a class="tc" :href="replay(2817)">46:57</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="cauchy" data-group="柯西中值定理">
    <h2>定理 3 · 柯西中值定理</h2>
    <p>拉格朗日中值定理把函数的改变量与自变量的改变量相比。如果分母也换成一个函数的改变量，还能把这个比值写成某个内点的导数之比吗？ <a class="tc" :href="replay(2823)">47:03</a></p>
    <PurposeCard ask="怎样比较两个函数在同一段上的变化？">它把两个函数增量的比，换成同一个点处导数的比。洛必达法则就由它证明。</PurposeCard>
    <div class="theorem">
      <h3>两个函数在同一个内点的导数之比</h3>
      <p>设 <MathFormula tex="a<b" />，函数 <MathFormula tex="f,F" /> 同时满足以下条件。 <a class="tc" :href="replay(2847)">47:27</a> <a class="tc" :href="replay(2865)">47:45</a></p>
      <ol>
        <li>都在闭区间 <MathFormula tex="[a,b]" /> 上连续。</li>
        <li>都在开区间 <MathFormula tex="(a,b)" /> 内可导。</li>
        <li><strong>比值形式补充条件</strong>　在整个开区间内 <MathFormula tex="F'(x)\ne0" />。</li>
      </ol>
      <p>则至少存在一点 <MathFormula tex="\xi\in(a,b)" />，使得 <a class="tc" :href="replay(2889)">48:09</a></p>
      <MathFormula display tex="\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)}{F'(\xi)}." />
    </div>
    <p><strong>两个分母为什么都能除？</strong>第三条直接保证右边的分母非零。若左边的分母为零，则 <MathFormula tex="F(a)=F(b)" />，由罗尔定理，必有内点 <MathFormula tex="c" /> 使 <MathFormula tex="F'(c)=0" />，与第三条矛盾。</p>
    <p><strong>补充说明。</strong>原课定理框只列出了前两条。若只知道这两条，仍可保证下列不含除法的形式。记 <MathFormula tex="\Delta f=f(b)-f(a)" />、<MathFormula tex="\Delta F=F(b)-F(a)" />，则存在 <MathFormula tex="\xi\in(a,b)" /> 使</p>
    <MathFormula display tex="\Delta f\,F'(\xi)=\Delta F\,f'(\xi)." />
    <p>若取 <MathFormula tex="F(x)=x" />，则 <MathFormula tex="F'(\xi)=1" /> 且 <MathFormula tex="\Delta F=b-a" />，比值形式就化为拉格朗日中值定理。</p>
  </section>

  <section id="cauchy-proof" data-group="柯西中值定理">
    <h2>证明 · 两个导数怎样取在同一点</h2>
    <h3>为什么不能分别求出两个中值点再相除</h3>
    <p>分别对 <MathFormula tex="f" /> 和 <MathFormula tex="F" /> 用定理 2，得到两条等式。每次只保证存在一个点，先把它们分别记为 <MathFormula tex="\xi_1" /> 和 <MathFormula tex="\xi_2" />。 <a class="tc" :href="replay(2901)">48:21</a> <a class="tc" :href="replay(2937)">48:57</a></p>
    <MathFormula display tex="\begin{aligned}f'(\xi_1)&=\frac{f(b)-f(a)}{b-a},\\[5pt]F'(\xi_2)&=\frac{F(b)-F(a)}{b-a}.\end{aligned}" />
    <p>即使分母都不为零，相除得到的也是 <MathFormula tex="\frac{f'(\xi_1)}{F'(\xi_2)}" />。两个点都在 <MathFormula tex="(a,b)" /> 内，却没有理由断定 <MathFormula tex="\xi_1=\xi_2" />。柯西定理要求分子和分母的导数取在<strong>同一个点</strong>。 <a class="tc" :href="replay(2961)">49:21</a> <a class="tc" :href="replay(2997)">49:57</a> <a class="tc" :href="replay(3015)">50:15</a></p>
    <h3>构造一个同时含有两个函数的辅助函数</h3>
    <p>把两个端点增量的比记为常数 <MathFormula tex="k" />。仿照拉格朗日中值定理的证明，构造 <a class="tc" :href="replay(3027)">50:27</a> <a class="tc" :href="replay(3033)">50:33</a></p>
    <MathFormula display tex="\begin{aligned}k&=\frac{f(b)-f(a)}{F(b)-F(a)},\\[4pt]\varphi(x)&=f(x)-f(a)\\&\quad-k\bigl[F(x)-F(a)\bigr].\end{aligned}" />
    <p><strong>补全证明。</strong>由两个函数的连续性和可导性，<MathFormula tex="\varphi" /> 在 <MathFormula tex="[a,b]" /> 上连续，在 <MathFormula tex="(a,b)" /> 内可导。取这个 <MathFormula tex="k" /> 正好能让两端的值都为零。</p>
    <MathFormula display tex="\begin{aligned}\varphi(a)&=0-k\cdot0=0,\\\varphi(b)&=\Delta f-k\Delta F=0.\end{aligned}" />
    <p>对 <MathFormula tex="\varphi" /> 用一次罗尔定理，存在内点 <MathFormula tex="\xi" /> 使 <MathFormula tex="\varphi'(\xi)=0" />。这次求导同时出现了两个函数在该点的导数。</p>
    <MathFormula display tex="0=f'(\xi)-kF'(\xi)." />
    <p>因为 <MathFormula tex="F'(\xi)\ne0" />，可以除过去，得到</p>
    <MathFormula display tex="\frac{f'(\xi)}{F'(\xi)}=k=\frac{f(b)-f(a)}{F(b)-F(a)}." />
    <p><strong>若不保证分母非零。</strong>直接构造下面的函数。代入两端都得零，连续、可导的条件也保留，所以同样可以用罗尔定理。</p>
    <MathFormula display tex="\begin{aligned}\psi(x)={}&\Delta F\bigl[f(x)-f(a)\bigr]\\&-\Delta f\bigl[F(x)-F(a)\bigr].\end{aligned}" />
    <MathFormula display tex="0=\psi'(\xi)=\Delta F\,f'(\xi)-\Delta f\,F'(\xi)." />
    <p>移项就是定理的无除法形式，整个推导不需要约去任何因子。</p>
  </section>

  <section id="cauchy-examples" data-group="柯西中值定理">
    <h2>例 7–8 · 验证比值与反推第二个函数</h2>
    <LessonExample label="例 7 · 在三角函数中求出中值点">
      <p>已知 <MathFormula tex="f(x)=\sin x" />、<MathFormula tex="F(x)=1+\cos x" />，在区间 <MathFormula tex="\left[0,\frac{\pi}{2}\right]" /> 上验证柯西中值定理，并求出相应的 <MathFormula tex="\xi" />。 <a class="tc" :href="replay(3039)">50:39</a></p>
      <template #solution>
        <p>两函数在闭区间上连续，在开区间内可导。对任意 <MathFormula tex="0<x<\frac{\pi}{2}" />，有 <a class="tc" :href="replay(3069)">51:09</a></p>
        <MathFormula display tex="f'(x)=\cos x,\qquad F'(x)=-\sin x<0." />
        <p>虽然 <MathFormula tex="F'(0)=0" />，但零是端点，开区间内的导数比值始终有意义。根据定理 3，存在 <MathFormula tex="\xi\in\left(0,\frac{\pi}{2}\right)" /> 使两种比值相等。 <a class="tc" :href="replay(3105)">51:45</a> <a class="tc" :href="replay(3135)">52:15</a></p>
        <MathFormula display tex="\begin{aligned}\frac{f'(\xi)}{F'(\xi)}&=\frac{f(\frac{\pi}{2})-f(0)}{F(\frac{\pi}{2})-F(0)}\\[6pt]&=\frac{1-0}{1-2}=-1.\end{aligned}" />
        <p>将左边的两个导数换成三角函数，解出中值点。 <a class="tc" :href="replay(3159)">52:39</a> <a class="tc" :href="replay(3183)">53:03</a> <a class="tc" :href="replay(3195)">53:15</a></p>
        <MathFormula display tex="\begin{aligned}\frac{\cos\xi}{-\sin\xi}&=-1,\\[3pt]\cot\xi&=1,\\[3pt]\xi&=\frac{\pi}{4}\in\left(0,\frac{\pi}{2}\right).\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 8 · 从目标等式选出第二个函数">
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="[0,1]" /> 上连续，在 <MathFormula tex="(0,1)" /> 内可导。证明至少存在一点 <MathFormula tex="\xi\in(0,1)" />，使得 <a class="tc" :href="replay(3201)">53:21</a></p>
      <MathFormula display tex="f'(\xi)=2\xi\bigl[f(1)-f(0)\bigr]." />
      <template #solution>
        <p><strong>先分析目标。</strong>所求的点在 <MathFormula tex="0" /> 与 <MathFormula tex="1" /> 之间，因而 <MathFormula tex="2\xi>0" />。把等式两边都除以这个因子，再把右边写成分母为 <MathFormula tex="1" /> 的比值。 <a class="tc" :href="replay(3213)">53:33</a> <a class="tc" :href="replay(3231)">53:51</a></p>
        <MathFormula display tex="\frac{f'(\xi)}{2\xi}=\frac{f(1)-f(0)}{1}." />
        <p>与柯西中值定理比对，第二个函数需要满足 <MathFormula tex="F'(x)=2x" /> 和 <MathFormula tex="F(1)-F(0)=1" />。选 <MathFormula tex="F(x)=x^2" /> 就能同时做到。 <a class="tc" :href="replay(3255)">54:15</a> <a class="tc" :href="replay(3279)">54:39</a></p>
        <p><strong>再正向证明。</strong>函数 <MathFormula tex="F" /> 在 <MathFormula tex="[0,1]" /> 上连续，在 <MathFormula tex="(0,1)" /> 内可导。对所有内点，导数 <MathFormula tex="F'(x)=2x>0" />。结合题设，<MathFormula tex="f,F" /> 满足定理 3 的条件，因此存在 <MathFormula tex="\xi\in(0,1)" /> 使 <a class="tc" :href="replay(3291)">54:51</a> <a class="tc" :href="replay(3315)">55:15</a></p>
        <MathFormula display tex="\frac{f'(\xi)}{F'(\xi)}=\frac{f(1)-f(0)}{F(1)-F(0)}." />
        <p>代入 <MathFormula tex="F'(\xi)=2\xi" />、<MathFormula tex="F(1)=1" />、<MathFormula tex="F(0)=0" />，再乘回 <MathFormula tex="2\xi" />，便得到目标等式。 <a class="tc" :href="replay(3339)">55:39</a> <a class="tc" :href="replay(3351)">55:51</a> <a class="tc" :href="replay(3363)">56:03</a> <a class="tc" :href="replay(3387)">56:27</a></p>
        <MathFormula display tex="\begin{aligned}\frac{f'(\xi)}{2\xi}&=\frac{f(1)-f(0)}{1-0},\\[5pt]f'(\xi)&=2\xi\bigl[f(1)-f(0)\bigr].\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="program" data-group="程序应用">
    <h2>程序应用 · 动画每帧最多移动多少像素</h2>
    <LessonExample label="程序题 · 给界面动画选择帧率">
      <p>一个按钮在 <MathFormula tex="1" /> 秒内水平移动 <MathFormula tex="100" /> 像素，先加速再减速。用 <MathFormula tex="t" /> 表示经过的秒数，横坐标按下式计算，单位为像素。</p>
      <MathFormula display tex="s(t)=100(3t^2-2t^3),\quad 0\le t\le1." />
      <p>设帧率为正整数 <MathFormula tex="n" />，从起点到终点按相等时间间隔采样，包含首尾两帧，暂不考虑丢帧与像素取整。请用拉格朗日中值定理估算每帧位移的上界，求按这个上界保证相邻两帧相差不超过 <MathFormula tex="4" /> 像素所需的最低帧率。用 Python 比较每秒 <MathFormula tex="30" /> 帧、计算出的帧率和每秒 <MathFormula tex="60" /> 帧的实际最大位移。</p>
      <template #solution>
        <p><strong>从每一瞬间的速度推到整帧的位移。</strong>整段平均速度是每秒 <MathFormula tex="100" /> 像素，但中间滑得更快。先对位置求导，配方找出速度上界。</p>
        <MathFormula display tex="\begin{aligned}s'(t)&=600t(1-t)\\&=150-600\left(t-\frac12\right)^2.\end{aligned}" />
        <p>在 <MathFormula tex="0\le t\le1" /> 上有 <MathFormula tex="0\le s'(t)\le150" />，最高速度出现在 <MathFormula tex="t=\frac12" />。任取相邻两个采样时刻 <MathFormula tex="t_i" /> 和 <MathFormula tex="t_{i+1}" />，间隔为 <MathFormula tex="\frac1n" /> 秒。</p>
        <p>位置是多项式，在每一段上都连续且可导。用定理 2，每个小区间内都存在一个自己的中值点 <MathFormula tex="\xi_i" />，使得</p>
        <MathFormula display tex="\begin{aligned}s(t_{i+1})-s(t_i)&=s'(\xi_i)(t_{i+1}-t_i)\\[4pt]&=\frac{s'(\xi_i)}{n}\le\frac{150}{n}.\end{aligned}" />
        <p>要让这个上界不超过 <MathFormula tex="4" />，对帧率的要求为</p>
        <MathFormula display tex="\frac{150}{n}\le4\quad\Longrightarrow\quad n\ge37.5." />
        <p>因此取每秒至少 <MathFormula tex="38" /> 帧。下面把整秒分成 <MathFormula tex="n" /> 段，计算每段两端的真实位置差，输出帧率、理论上界和实际最大位移。</p>
        <pre><code>from math import ceil

def s(t):
    return 100*(3*t**2-2*t**3)

for n in (30, ceil(150/4), 60):
    step = 0
    for i in range(n):
        a, b = i/n, (i+1)/n
        delta = s(b) - s(a)
        step = max(step, delta)
    print(n, round(150/n, 3),
          round(step, 3))</code></pre>
        <MathFormula display tex="\begin{array}{r|r|r}n&\text{理论上界}&\text{实际最大位移}\\\hline30&5.000&4.993\\38&3.947&3.944\\60&2.500&2.499\end{array}" />
        <FrameSteps />
        <p>每秒 <MathFormula tex="30" /> 帧时，平均每帧只移动 <MathFormula tex="\frac{100}{30}" /> 像素，中间却有一帧接近 <MathFormula tex="5" /> 像素。用速度上界就能在渲染前排除这种情况。若运行时可能丢帧，应检查实际时间间隔 <MathFormula tex="\Delta t" /> 是否满足 <MathFormula tex="150\Delta t\le4" />，单看标称帧率无法保证这一点。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.mean-value :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.mean-value :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
.mean-value :deep(.solution-body h4) { margin: 1.2em 0 .25em; }
.mean-value .choices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 246px), 1fr)); gap: 6px; }
.mean-value .theorem > p + p { margin-top: .45em; }
@media (max-width: 480px) {
  .mean-value .lesson-example, .mean-value .theorem { padding-inline: 10px; }
  .mean-value :deep(.solution-body) { padding-inline: 8px; }
  .mean-value :deep(.display-formula) { font-size: 15px; }
  .reader-content .mean-value pre { padding-inline: 6px; font-size: 13px; }
}
</style>
