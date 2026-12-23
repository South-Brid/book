<script setup>
import PurposeCard from './PurposeCard.vue'
import TaylorPlot from './TaylorPlot.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=18&t=' + seconds
</script>

<template>
<article class="lesson-body taylor">
  <section id="why" data-group="为什么需要泰勒公式">
    <h2>用直线代替曲线，够准吗？</h2>
    <p><MathFormula tex="\sin x" />、<MathFormula tex="e^x" /> 这类函数不能直接用四则运算算出来，多项式却可以。微分给出过一个最简单的替代办法，当 <MathFormula tex="x" /> 靠近 <MathFormula tex="x_0" /> 时有 <a class="tc" :href="replay(15)">00:15</a></p>
    <MathFormula display tex="f(x)\approx f(x_0)+f'(x_0)(x-x_0)." />
    <p>右边只含 <MathFormula tex="x" /> 的一次式，图像是曲线在 <MathFormula tex="x_0" /> 处的切线。等价无穷小给出的近似 <MathFormula tex="e^x\approx1+x" />、<MathFormula tex="\ln(1+x)\approx x" />、<MathFormula tex="\sin x\approx x" /> 都属于这一类。 <a class="tc" :href="replay(48)">00:48</a> <a class="tc" :href="replay(73)">01:13</a></p>
    <TaylorPlot kind="sin" :fixed="1">补充图解。先把观察点拖到 <MathFormula tex="x=0.5" />，两点几乎重合。再拖回 <MathFormula tex="x=3" />，竖线就是两者的差距。直线不会转弯，离开零点后越差越远。</TaylorPlot>
    <p>一次近似有两点不足。 <a class="tc" :href="replay(162)">02:42</a> <a class="tc" :href="replay(177)">02:57</a></p>
    <ul>
      <li><strong>精度不高。</strong>误差只保证是比 <MathFormula tex="x-x_0" /> 高阶的无穷小。</li>
      <li><strong>误差不明。</strong>具体差多少，无法从公式中估计。</li>
    </ul>
    <p>直线已经无法再改进，就换成能弯曲的高次多项式。由此有三个问题。 <a class="tc" :href="replay(191)">03:11</a></p>
    <ol>
      <li>在什么条件下，可以用 <MathFormula tex="n" /> 次多项式近似 <MathFormula tex="f(x)" />？</li>
      <li>这个多项式怎样求？</li>
      <li>产生的误差有多大？</li>
    </ol>
  </section>

  <section id="coefficients" data-group="为什么需要泰勒公式">
    <h2>补充 · 系数里的阶乘从哪里来</h2>
    <p>要让多项式贴住曲线，就让两者在 <MathFormula tex="x_0" /> 处的函数值、一阶导数、二阶导数依次相等。函数值相等使它们经过同一点，一阶导数相等使方向一致，二阶导数相等使弯曲情况一致。</p>
    <LessonExample label="补例 · 求二次多项式的系数">
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处二阶可导，<MathFormula tex="P(x)=a_0+a_1(x-x_0)+a_2(x-x_0)^2" />。求 <MathFormula tex="a_0,a_1,a_2" />，使 <MathFormula tex="P" /> 与 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处的函数值、一阶导数和二阶导数分别相等。</p>
      <template #solution>
        <p>逐次求导，再代入 <MathFormula tex="x=x_0" />，含 <MathFormula tex="x-x_0" /> 的项都变成零。</p>
        <MathFormula display tex="\begin{aligned}P(x_0)&=a_0,\\P'(x_0)&=a_1,\\P''(x_0)&=2a_2.\end{aligned}" />
        <p>与 <MathFormula tex="f" /> 的对应值比较，得</p>
        <MathFormula display tex="a_0=f(x_0),\quad a_1=f'(x_0),\quad a_2=\frac{f''(x_0)}{2!}." />
        <p>一般地，<MathFormula tex="(x-x_0)^k" /> 求 <MathFormula tex="k" /> 次导数得到 <MathFormula tex="k!" />。系数除以 <MathFormula tex="k!" />，正好把它抵消。</p>
      </template>
    </LessonExample>
  </section>

  <section id="peano" data-group="两条定理">
    <h2>定理 1 · 泰勒中值定理 1</h2>
    <PurposeCard ask="怎样用简单的多项式代替复杂的函数？">计算机容易做的只有加减乘除，不能直接算 <MathFormula tex="\sin x" />、<MathFormula tex="e^x" />。这条定理给出在一点附近最贴近函数的多项式，并说明误差趋于零有多快。求极限时用它。</PurposeCard>
    <div class="theorem">
      <h3>带有佩亚诺余项的 n 阶泰勒公式</h3>
      <p><strong>条件。</strong><MathFormula tex="f(x)" /> 在 <MathFormula tex="x_0" /> 处具有 <MathFormula tex="n" /> 阶导数。 <a class="tc" :href="replay(216)">03:36</a></p>
      <p><strong>结论。</strong>存在 <MathFormula tex="x_0" /> 的一个邻域，对其中任一 <MathFormula tex="x" /> 有 <a class="tc" :href="replay(230)">03:50</a></p>
      <MathFormula display tex="\begin{aligned}f(x)={}&f(x_0)+f'(x_0)(x-x_0)\\[3pt]&+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots\\[3pt]&+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n(x),\end{aligned}" />
      <p>其中<strong>佩亚诺余项</strong> <MathFormula tex="R_n(x)=o\left[(x-x_0)^n\right]" />。 <a class="tc" :href="replay(289)">04:49</a> <a class="tc" :href="replay(332)">05:32</a></p>
    </div>
    <p>前面的各项合起来是一个 <MathFormula tex="n" /> 次多项式，记作 <MathFormula tex="p_n(x)" />，最后一项 <MathFormula tex="R_n(x)=f(x)-p_n(x)" /> 就是误差。加上误差以后，两边严格相等。</p>
    <p>这里的小 <MathFormula tex="o" /> 表示误差比 <MathFormula tex="(x-x_0)^n" /> 更快地趋于零，即</p>
    <MathFormula display tex="\lim_{x\to x_0}\frac{R_n(x)}{(x-x_0)^n}=0." />
    <p>它描述 <MathFormula tex="x\to x_0" /> 时误差的快慢，不能告诉我们在某个具体的 <MathFormula tex="x" /> 处误差是多少。 <a class="tc" :href="replay(346)">05:46</a></p>
  </section>

  <section id="lagrange-remainder" data-group="两条定理">
    <h2>定理 2 · 泰勒中值定理 2</h2>
    <PurposeCard ask="用多项式代替以后，误差到底有多大？">定理 1 只说误差趋于零的快慢。这条定理写出误差的具体形式，因此可以估计计算结果是否够准。</PurposeCard>
    <div class="theorem">
      <h3>带有拉格朗日余项的 n 阶泰勒公式</h3>
      <p><strong>条件。</strong><MathFormula tex="f(x)" /> 在 <MathFormula tex="x_0" /> 的某个邻域 <MathFormula tex="U(x_0)" /> 内具有 <MathFormula tex="n+1" /> 阶导数。 <a class="tc" :href="replay(375)">06:15</a></p>
      <p><strong>结论。</strong>对任一 <MathFormula tex="x\in U(x_0)" />，有 <MathFormula tex="f(x)=p_n(x)+R_n(x)" />。多项式 <MathFormula tex="p_n(x)" /> 与定理 1 相同，<strong>拉格朗日余项</strong>为 <a class="tc" :href="replay(359)">05:59</a> <a class="tc" :href="replay(401)">06:41</a></p>
      <MathFormula display tex="R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}," />
      <p>其中 <MathFormula tex="\xi" /> 是 <MathFormula tex="x_0" /> 与 <MathFormula tex="x" /> 之间的某个值。</p>
    </div>
    <p>余项的样子像多项式的下一项，区别是导数取在 <MathFormula tex="\xi" /> 处。<MathFormula tex="\xi" /> 会随 <MathFormula tex="x" /> 和 <MathFormula tex="n" /> 变化，通常不知道它的准确位置。原课不证明这两条定理。</p>
    <p><strong>取 <MathFormula tex="n=0" />。</strong>定理 2 变成 <a class="tc" :href="replay(428)">07:08</a></p>
    <MathFormula display tex="\begin{aligned}f(x)&=f(x_0)+f'(\xi)(x-x_0),\\[3pt]f'(\xi)&=\frac{f(x)-f(x_0)}{x-x_0}\quad(x\ne x_0).\end{aligned}" />
    <p>这就是拉格朗日中值定理，所以定理 2 是它的推广。 <a class="tc" :href="replay(455)">07:35</a></p>
    <PurposeCard ask="不知道中值点在哪里，怎样保证精度？">不求误差的准确值，只求它最大不会超过多少。写程序时，可以由它决定算到第几项停下。</PurposeCard>
    <div class="theorem">
      <h3>误差估计</h3>
      <p>固定 <MathFormula tex="n" />。若在 <MathFormula tex="U(x_0)" /> 内总有 <MathFormula tex="\left|f^{(n+1)}(x)\right|\le M" />，则 <a class="tc" :href="replay(461)">07:41</a></p>
      <MathFormula display tex="|R_n(x)|\le\frac{M}{(n+1)!}|x-x_0|^{n+1}." />
    </div>
    <p>不知道 <MathFormula tex="\xi" /> 在哪里也没有关系。只要导数有界，就能保证误差不超过右边的数。</p>
    <div class="table-wrap">
      <table>
        <thead><tr><th>余项</th><th>对导数的要求</th><th>适合做什么</th></tr></thead>
        <tbody>
          <tr><td>佩亚诺</td><td>在 <MathFormula tex="x_0" /> 处有 <MathFormula tex="n" /> 阶导数</td><td>求极限，比较无穷小的阶</td></tr>
          <tr><td>拉格朗日</td><td>在邻域内有 <MathFormula tex="n+1" /> 阶导数</td><td>估计误差，证明不等式</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section id="maclaurin" data-group="两条定理">
    <h2>定义 · 麦克劳林公式</h2>
    <PurposeCard ask="在哪一点展开最省事？">在零点。各项只剩 <MathFormula tex="x" /> 的幂，形式最简单，平时求极限用的展开式几乎都是它。</PurposeCard>
    <div class="definition">
      <p>在泰勒公式中取 <MathFormula tex="x_0=0" />，得到<strong>麦克劳林公式</strong>。 <a class="tc" :href="replay(482)">08:02</a></p>
      <p>带佩亚诺余项时， <a class="tc" :href="replay(496)">08:16</a></p>
      <MathFormula display tex="\begin{aligned}f(x)={}&f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\cdots\\[3pt]&+\frac{f^{(n)}(0)}{n!}x^n+o(x^n).\end{aligned}" />
      <p>带拉格朗日余项时，<MathFormula tex="\xi" /> 在 <MathFormula tex="0" /> 与 <MathFormula tex="x" /> 之间，可写成 <MathFormula tex="\xi=\theta x" />，其中 <MathFormula tex="0<\theta<1" />，于是 <a class="tc" :href="replay(525)">08:45</a></p>
      <MathFormula display tex="\begin{aligned}f(x)={}&f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\cdots\\[3pt]&+\frac{f^{(n)}(0)}{n!}x^n+\frac{f^{(n+1)}(\theta x)}{(n+1)!}x^{n+1}.\end{aligned}" />
    </div>
    <p>写成 <MathFormula tex="\theta x" /> 后，无论 <MathFormula tex="x" /> 是正是负都能用同一个式子。在零点展开时，各项只剩 <MathFormula tex="x" /> 的幂，做题时用得最多。</p>
    <p><strong>直接展开法。</strong>先求各阶导数，再代入展开点，最后写出多项式和余项。 <a class="tc" :href="replay(553)">09:13</a></p>
  </section>

  <section id="exponential" data-group="三个基本展开">
    <h2>例 1 · 指数函数</h2>
    <LessonExample label="例 1 · 写出两种余项">
      <p>写出 <MathFormula tex="f(x)=e^x" /> 的带有佩亚诺余项和拉格朗日余项的 <MathFormula tex="n" /> 阶麦克劳林公式。 <a class="tc" :href="replay(579)">09:39</a></p>
      <template #solution>
        <p><MathFormula tex="e^x" /> 无论求多少次导数都是自身，所以 <a class="tc" :href="replay(592)">09:52</a> <a class="tc" :href="replay(617)">10:17</a></p>
        <MathFormula display tex="f(0)=f'(0)=\cdots=f^{(n)}(0)=1." />
        <p>余项用到 <MathFormula tex="n+1" /> 阶导数，<MathFormula tex="f^{(n+1)}(\theta x)=e^{\theta x}" />。 <a class="tc" :href="replay(631)">10:31</a></p>
        <p>代入定理 1 的麦克劳林形式，得 <a class="tc" :href="replay(657)">10:57</a></p>
        <MathFormula display tex="e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n)." />
        <p>代入定理 2 的麦克劳林形式，得 <a class="tc" :href="replay(698)">11:38</a></p>
        <MathFormula display tex="\begin{aligned}e^x={}&1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}\\[3pt]&+\frac{e^{\theta x}}{(n+1)!}x^{n+1}\quad(0<\theta<1).\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="exp-plot" data-group="三个基本展开">
    <h2>看图 · 多项式怎样贴近指数曲线</h2>
    <p>等价式 <MathFormula tex="e^x-1\sim x" /> 对应一次近似 <MathFormula tex="e^x\approx1+x" />。直线 <MathFormula tex="y=1+x" /> 与曲线只在零点附近接近。 <a class="tc" :href="replay(780)">13:00</a> <a class="tc" :href="replay(821)">13:41</a></p>
    <p>添上二次项，直线变成向上弯的抛物线，差距缩小。继续添三次、四次、五次、六次项，两条曲线贴合的范围逐渐变宽。 <a class="tc" :href="replay(891)">14:51</a> <a class="tc" :href="replay(930)">15:30</a></p>
    <TaylorPlot kind="exp">把次数从 <MathFormula tex="1" /> 调到 <MathFormula tex="6" />，橙色虚线逐渐靠上蓝色曲线，<MathFormula tex="x=2" /> 处的差值不断变小。再把观察点拖到 <MathFormula tex="0" /> 附近，次数很低时也已经很准。</TaylorPlot>
    <p>离展开点越远，要达到同样的精度，通常需要的次数越高。</p>
  </section>

  <section id="sine" data-group="三个基本展开">
    <h2>例 2 · 正弦函数</h2>
    <LessonExample label="例 2 · 只有奇次项">
      <p>写出 <MathFormula tex="f(x)=\sin x" /> 的带有拉格朗日余项的 <MathFormula tex="n" /> 阶麦克劳林公式，取 <MathFormula tex="n=2m" />，其中 <MathFormula tex="m" /> 为正整数。 <a class="tc" :href="replay(946)">15:46</a></p>
      <template #solution>
        <p>各阶导数为 <MathFormula tex="f^{(k)}(x)=\sin\left(x+\frac{k\pi}2\right)" />。代入 <MathFormula tex="x=0" />，从 <MathFormula tex="k=0" /> 开始依次得到</p>
        <MathFormula display tex="0,\ 1,\ 0,\ -1,\ 0,\ 1,\ \cdots" />
        <p>每四个一循环。偶次项的系数全为零，奇次项的符号一正一负，所以 <a class="tc" :href="replay(962)">16:02</a></p>
        <MathFormula display tex="\begin{aligned}\sin x={}&x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\\[3pt]&+\frac{(-1)^{m-1}}{(2m-1)!}x^{2m-1}+R_{2m}(x).\end{aligned}" />
        <p>由定理 2，余项用到 <MathFormula tex="2m+1" /> 阶导数， <a class="tc" :href="replay(997)">16:37</a></p>
        <MathFormula display tex="R_{2m}(x)=\frac{\sin\left[\theta x+(2m+1)\frac\pi2\right]}{(2m+1)!}x^{2m+1}." />
        <p>其中 <MathFormula tex="0<\theta<1" />。</p>
        <p>最后写出的是 <MathFormula tex="2m-1" /> 次项，余项却记作 <MathFormula tex="R_{2m}" />，因为 <MathFormula tex="2m" /> 次项的系数恰好为零。</p>
      </template>
    </LessonExample>
    <p>等价式 <MathFormula tex="\sin x\sim x" /> 只留下第一项，后面的三次、五次、七次项都被略去。这种替换可以用于乘除中的因式。加减时首项可能互相抵消，被略去的项反而决定结果，不能随意替换。 <a class="tc" :href="replay(1021)">17:01</a> <a class="tc" :href="replay(1061)">17:41</a></p>
    <p>展开式中的次数是 <MathFormula tex="1,3,5,7,\cdots" />，分母是相应的阶乘，符号正负交替。 <a class="tc" :href="replay(1091)">18:11</a></p>
    <TaylorPlot kind="sin">从一次开始逐步提高次数，橙色虚线先跟着曲线拐第一个弯，再跟着拐第二个弯。次数越高，贴合的范围越宽。 <a class="tc" :href="replay(1129)">18:49</a> <a class="tc" :href="replay(1145)">19:05</a></TaylorPlot>
    <LessonExample label="补例 · 估计近似误差">
      <p>用 <MathFormula tex="x-\frac{x^3}{6}" /> 计算 <MathFormula tex="\sin0.1" />，并用拉格朗日余项给出误差的上界。</p>
      <template #solution>
        <MathFormula display tex="0.1-\frac{0.1^3}{6}\approx0.09983333." />
        <p>四次项的系数为零，可以把它看成四次多项式，取 <MathFormula tex="n=4" />。五阶导数是 <MathFormula tex="\cos x" />，绝对值不超过 <MathFormula tex="1" />，由误差估计得</p>
        <MathFormula display tex="|R_4(0.1)|\le\frac{0.1^5}{5!}<8.4\times10^{-8}." />
        <p>我们不知道 <MathFormula tex="\xi" /> 是多少，仍能保证误差不超过千万分之一。</p>
      </template>
    </LessonExample>
  </section>

  <section id="cosine" data-group="三个基本展开">
    <h2>余弦函数 · 只有偶次项</h2>
    <p>余弦的展开式从常数 <MathFormula tex="1" /> 开始，只含 <MathFormula tex="0,2,4,6,\cdots" /> 次项，分母是相应的阶乘，符号正负交替。 <a class="tc" :href="replay(1171)">19:31</a> <a class="tc" :href="replay(1183)">19:43</a></p>
    <MathFormula display tex="\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+\frac{(-1)^n}{(2n)!}x^{2n}+o(x^{2n})." />
    <p>等价式 <MathFormula tex="1-\cos x\sim\frac{x^2}2" /> 就来自前两项，四次及更高次项都被略去了。 <a class="tc" :href="replay(1210)">20:10</a> <a class="tc" :href="replay(1224)">20:24</a></p>
    <TaylorPlot kind="cos">零次多项式是水平线 <MathFormula tex="y=1" />。调到二次，得到开口向下的抛物线，它对应 <MathFormula tex="1-\cos x\sim\frac{x^2}2" />。继续提高次数，虚线逐步跟上曲线的起伏。</TaylorPlot>
  </section>

  <section id="seven" data-group="常用展开式">
    <h2>七个常用的麦克劳林公式</h2>
    <PurposeCard ask="做题时每次都要重新求各阶导数吗？">不用。常用函数的展开结果可以直接代入，复杂函数也能由它们换元、相加、相乘得到。</PurposeCard>
    <p>以下各式都带有佩亚诺余项，用于 <MathFormula tex="x\to0" /> 的过程。前三个的次数、分母和符号各有规律。 <a class="tc" :href="replay(1237)">20:37</a> <a class="tc" :href="replay(1277)">21:17</a> <a class="tc" :href="replay(1332)">22:12</a></p>
    <div class="theorem formulas">
      <h3>含阶乘的三个</h3>
      <MathFormula display tex="\begin{aligned}(1)\ e^x={}&1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n)\\[6pt](2)\ \sin x={}&x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\\[3pt]&+\frac{(-1)^n}{(2n+1)!}x^{2n+1}+o(x^{2n+1})\\[6pt](3)\ \cos x={}&1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\\[3pt]&+\frac{(-1)^n}{(2n)!}x^{2n}+o(x^{2n})\end{aligned}" />
    </div>
    <div class="theorem formulas">
      <h3>其余四个</h3>
      <MathFormula display tex="\begin{aligned}(4)\ \ln(1+x)={}&x-\frac{x^2}2+\cdots\\[3pt]&+(-1)^{n-1}\frac{x^n}n+o(x^n)\\[6pt](5)\ \frac1{1-x}={}&1+x+x^2+\cdots+x^n+o(x^n)\\[6pt](6)\ \frac1{1+x}={}&1-x+x^2-\cdots\\[3pt]&+(-1)^nx^n+o(x^n)\\[6pt](7)\ (1+x)^\alpha={}&1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots\\[3pt]&+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n\\[3pt]&+o(x^n)\end{aligned}" />
    </div>
    <p>不必七个都硬背，可以用它们之间的关系核对。</p>
    <ul>
      <li><strong>(2) 到 (3)。</strong><MathFormula tex="\sin x" /> 求导得 <MathFormula tex="\cos x" />，右边逐项求导，<MathFormula tex="\left(\frac{x^3}{3!}\right)'=\frac{x^2}{2!}" />。 <a class="tc" :href="replay(1305)">21:45</a></li>
      <li><strong>(5) 到 (6)。</strong>把 <MathFormula tex="x" /> 换成 <MathFormula tex="-x" />，奇次项变号。 <a class="tc" :href="replay(1346)">22:26</a></li>
      <li><strong>(6) 到 (4)。</strong>两边取原函数，<MathFormula tex="\frac1{1+x}" /> 的原函数是 <MathFormula tex="\ln(1+x)" />，<MathFormula tex="x" /> 的原函数是 <MathFormula tex="\frac{x^2}2" />。零点处两边都为零，所以没有常数项。 <a class="tc" :href="replay(1374)">22:54</a> <a class="tc" :href="replay(1398)">23:18</a></li>
      <li><strong>(7) 与等价式。</strong>只留到一次项，就是 <MathFormula tex="(1+x)^\alpha-1\sim\alpha x" />，其中 <MathFormula tex="\alpha\ne0" />。</li>
    </ul>
    <p>对数展开式的分母是 <MathFormula tex="n" />，没有阶乘。</p>
    <h3>补充 · 次数越高就一定越准吗</h3>
    <p>对 <MathFormula tex="e^x" />、<MathFormula tex="\sin x" />、<MathFormula tex="\cos x" />，固定任何一个 <MathFormula tex="x" />，次数不断提高，误差都会趋于零。<MathFormula tex="\ln(1+x)" /> 则不同，只有当 <MathFormula tex="-1<x\le1" /> 时才如此。</p>
    <TaylorPlot kind="ln">先看 <MathFormula tex="x=2" />，次数提高后差值反而变大。把观察点移到 <MathFormula tex="x=0.5" /> 再试一次，差值就会变小。竖直虚线 <MathFormula tex="x=-1" /> 是定义域的边界。</TaylorPlot>
  </section>

  <section id="limit" data-group="应用">
    <h2>例 3 · 用展开式求极限</h2>
    <p>例 3 的分子是两项相减，用麦克劳林公式时要先定下展开到几次。</p>
    <LessonExample label="例 3 · 展开到几次">
      <p>利用麦克劳林公式求下列极限。 <a class="tc" :href="replay(1437)">23:57</a></p>
      <MathFormula display tex="\lim_{x\to0}\frac{\cos x-e^{-\frac{x^2}2}}{x^2\ln(1+x^2)}." />
      <template #solution>
        <p><strong>先化简分母。</strong>这是零比零型。<MathFormula tex="\ln(1+x^2)" /> 是乘法因子，可换成 <MathFormula tex="x^2" />，分母变为 <MathFormula tex="x^4" />。 <a class="tc" :href="replay(1463)">24:23</a> <a class="tc" :href="replay(1475)">24:35</a></p>
        <p><strong>确定次数。</strong>分子是两项相减，要保留到与分母同次，也就是 <MathFormula tex="x^4" /> 项。 <a class="tc" :href="replay(1542)">25:42</a> <a class="tc" :href="replay(1555)">25:55</a></p>
        <p>余弦直接展开， <a class="tc" :href="replay(1583)">26:23</a></p>
        <MathFormula display tex="\cos x=1-\frac{x^2}2+\frac{x^4}{4!}+o(x^4)." />
        <p>在 <MathFormula tex="e^u=1+u+\frac{u^2}{2!}+o(u^2)" /> 中令 <MathFormula tex="u=-\frac{x^2}2" />。<MathFormula tex="u^2" /> 已经是四次，写三项就够。 <a class="tc" :href="replay(1697)">28:17</a> <a class="tc" :href="replay(1727)">28:47</a></p>
        <MathFormula display tex="e^{-\frac{x^2}2}=1-\frac{x^2}2+\frac{x^4}8+o(x^4)." />
        <p><strong>相减。</strong>常数项和二次项都抵消，<MathFormula tex="\frac1{24}-\frac18=-\frac1{12}" />。 <a class="tc" :href="replay(1817)">30:17</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{\cos x-e^{-\frac{x^2}2}}{x^4}\\[3pt]={}&\lim_{x\to0}\frac{-\frac1{12}x^4+o(x^4)}{x^4}\\[3pt]={}&-\frac1{12}+\lim_{x\to0}\frac{o(x^4)}{x^4}=-\frac1{12}.\end{aligned}" />
        <p>展开式由定理 1 得到。最后一步用的是佩亚诺余项的含义，<MathFormula tex="\frac{o(x^4)}{x^4}\to0" />。 <a class="tc" :href="replay(1930)">32:10</a></p>
      </template>
    </LessonExample>
    <h3>相减时为什么能用展开式</h3>
    <p><MathFormula tex="\cos x=1-\frac{x^2}2+\frac{x^4}{4!}+o(x^4)" /> 带着余项，是一个<strong>等式</strong>，代入后没有丢掉任何东西。所以每次展开都要写上余项。 <a class="tc" :href="replay(1595)">26:35</a> <a class="tc" :href="replay(1610)">26:50</a></p>
    <p>若分子只展开到二次，主要部分全部抵消，只剩 <MathFormula tex="o(x^2)" />。它除以 <MathFormula tex="x^4" /> 的极限无法判断，这说明次数不够。</p>
    <h3>两个相同的小 o 相减，得到什么</h3>
    <p><MathFormula tex="o(x^4)" /> 代表一类函数，两处写法相同，未必是同一个函数，所以相减不能写成零。 <a class="tc" :href="replay(1831)">30:31</a> 检查它与 <MathFormula tex="x^4" /> 的比， <a class="tc" :href="replay(1858)">30:58</a> <a class="tc" :href="replay(1888)">31:28</a></p>
    <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{o(x^4)-o(x^4)}{x^4}\\[3pt]={}&\lim_{x\to0}\frac{o(x^4)}{x^4}-\lim_{x\to0}\frac{o(x^4)}{x^4}\\[3pt]={}&0-0=0.\end{aligned}" />
    <p>因此 <MathFormula tex="o(x^4)-o(x^4)=o(x^4)" />。</p>
    <LessonExample label="板书补例 · 正弦与正切相减">
      <p>当 <MathFormula tex="x\to0" /> 时 <MathFormula tex="\sin x\sim x" />，<MathFormula tex="\tan x\sim x" />。说明为什么不能由此把 <MathFormula tex="\sin x-\tan x" /> 换成 <MathFormula tex="x-x=0" />，并利用 <MathFormula tex="\tan x=x+\frac{x^3}3+o(x^3)" /> 求下列极限。 <a class="tc" :href="replay(1623)">27:03</a> <a class="tc" :href="replay(1639)">27:19</a></p>
      <MathFormula display tex="\lim_{x\to0}\frac{\sin x-\tan x}{x^3}." />
      <template #solution>
        <p>等价式只保留了一次项。两个一次项相减抵消后，结果由被略去的三次项决定。</p>
        <MathFormula display tex="\begin{aligned}\sin x-\tan x&=\left(x-\frac{x^3}6\right)-\left(x+\frac{x^3}3\right)+o(x^3)\\[3pt]&=-\frac{x^3}2+o(x^3).\end{aligned}" />
        <p>所以极限为 <MathFormula tex="-\frac12" />。原课用这组式子说明替换为什么会出错，求极限的部分是补充。</p>
      </template>
    </LessonExample>
  </section>

  <section id="inequality" data-group="应用">
    <h2>例 4 · 用余项的符号证明不等式</h2>
    <LessonExample label="例 4 · 指数曲线在切线上方">
      <p>证明当 <MathFormula tex="x\ne0" /> 时，<MathFormula tex="e^x>1+x" />。 <a class="tc" :href="replay(1957)">32:37</a></p>
      <template #solution>
        <p>在例 1 的拉格朗日余项公式中取 <MathFormula tex="n=1" />，存在 <MathFormula tex="0<\theta<1" />，使 <a class="tc" :href="replay(1999)">33:19</a></p>
        <MathFormula display tex="e^x=1+x+\frac{e^{\theta x}}{2!}x^2." />
        <p>指数函数的值恒为正，<MathFormula tex="x\ne0" /> 时 <MathFormula tex="x^2>0" />，所以余项严格大于零。 <a class="tc" :href="replay(2035)">33:55</a> <a class="tc" :href="replay(2048)">34:08</a></p>
        <MathFormula display tex="e^x-(1+x)=\frac{e^{\theta x}}{2!}x^2>0." />
        <p>因此 <MathFormula tex="e^x>1+x" />。这里由定理 2 得到余项的表达式。虽然不知道 <MathFormula tex="\theta" /> 的值，但它不影响余项的符号。</p>
        <TaylorPlot kind="exp" :fixed="1" :start="-1.5">把观察点从左拖到右，蓝点始终在橙点上方，只在 <MathFormula tex="x=0" /> 处重合。竖线的长度就是余项的值。 <a class="tc" :href="replay(1970)">32:50</a> <a class="tc" :href="replay(1984)">33:04</a></TaylorPlot>
      </template>
    </LessonExample>
  </section>

  <section id="programming" data-group="程序应用">
    <h2>程序应用 · 没有数学库时怎样计算正弦</h2>
    <LessonExample label="程序题 · 算到指定精度就停">
      <p>某个小型控制器只能做加减乘除，需要由弧度 <MathFormula tex="x" /> 计算 <MathFormula tex="\sin x" />，截断误差不超过 <MathFormula tex="10^{-6}" />。写一个 Python 函数，自动决定要加多少项。用 <MathFormula tex="x=0.1" />、<MathFormula tex="1" /> 和 <MathFormula tex="3" /> 测试，并与标准库的结果比较。暂不考虑浮点舍入误差。</p>
      <template #solution>
        <p>由例 2 的拉格朗日余项和 <MathFormula tex="|\sin t|\le1" />，加到 <MathFormula tex="2m-1" /> 次项时有</p>
        <MathFormula display tex="|R_{2m}(x)|\le\frac{|x|^{2m+1}}{(2m+1)!}." />
        <p>右边正好是下一项的绝对值。所以只要下一项不超过允许的误差，就可以停止。相邻两项之比为</p>
        <MathFormula display tex="-\frac{x^2}{(k+1)(k+2)}," />
        <p>其中 <MathFormula tex="k" /> 是当前项的次数。用它递推，就不必反复计算阶乘。</p>
        <pre><code>from math import sin

def taylor_sin(x, tol=1e-6):
    total, term, k = 0, x, 1
    count = 0
    while abs(term) > tol:
        total += term
        term *= -x * x / ((k + 1) * (k + 2))
        k += 2
        count += 1
    return total, count

for x in (0.1, 1, 3):
    value, count = taylor_sin(x)
    print(x, count, f"{value:.8f}", f"{abs(value - sin(x)):.1e}")</code></pre>
        <p>三次分别用了 <MathFormula tex="2" />、<MathFormula tex="5" /> 和 <MathFormula tex="8" /> 项，实际误差都在允许范围内。离展开点越远，需要的项越多。实际使用时，可以先利用周期性和对称性把 <MathFormula tex="x" /> 化到零附近，再套用公式。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.taylor :deep(mtable[columnalign="right left"] mtd:first-child){text-align:right;padding-right:0}
.taylor :deep(mtable[columnalign="right left"] mtd:last-child){text-align:left;padding-left:0}
.taylor li+li{margin-top:.4em}
.taylor .theorem>p+p{margin-top:.45em}
.taylor .table-wrap{overflow-x:auto}
.taylor table{width:100%;border-collapse:collapse;font-size:15px}
.taylor th,.taylor td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left}
@media(max-width:480px){
  .taylor .lesson-example,.taylor .theorem,.taylor .definition{padding-inline:10px}
  .taylor :deep(.solution-body){padding-inline:8px}
  .taylor :deep(.display-formula){font-size:15px}
  .taylor ol,.taylor ul{padding-left:1.4em}
  .reader-content .taylor pre{padding-inline:6px;font-size:13px}
}
</style>
