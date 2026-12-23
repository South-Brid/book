<script setup>
import PurposeCard from './PurposeCard.vue'
import EllipseTangent from './EllipseTangent.vue'
import RollingCycloid from './RollingCycloid.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=14&t=' + seconds
</script>

<template>
<article class="lesson-body implicit-parametric">
  <section id="implicit" data-group="隐函数的导数">
    <h2>定义 · 显函数与隐函数</h2>
    <p>给定横坐标，怎样找到对应的纵坐标？有时可以直接代入一个式子，有时只知道两个坐标必须满足的方程。求导时，这两种写法都能用。 <a class="tc" :href="replay(3)">00:03</a></p>
    <div class="definition">
      <p><strong>显函数。</strong>把因变量单独写在等号左边，右边用自变量的式子表示，即 <MathFormula tex="y=f(x)" />。例如 <MathFormula tex="y=2^x" /> 和 <MathFormula tex="y=2x^2+3x-1" />。 <a class="tc" :href="replay(27)">00:27</a></p>
      <p><strong>隐函数。</strong>若在所考察的范围内，方程 <MathFormula tex="F(x,y)=0" /> 确定了函数 <MathFormula tex="y=y(x)" />，就称它是由该方程确定的隐函数。若同一横坐标对应多个纵坐标，要先说明取哪一支。 <a class="tc" :href="replay(51)">00:51</a></p>
    </div>
    <p>有些方程容易把 <MathFormula tex="y" /> 解出来。下面两式描述的是同一个函数。</p>
    <MathFormula display tex="x+y^3-1=0\quad\Longleftrightarrow\quad y=\sqrt[3]{1-x}." />
    <p>在 <MathFormula tex="y-x=e^{x(1-y)}" /> 中，<MathFormula tex="y" /> 还出现在指数里，常用的代数变形很难把它单独解出。只要选定了可导的分支，就可以保留原方程来求导。 <a class="tc" :href="replay(93)">01:33</a></p>
  </section>

  <section id="direct" data-group="隐函数的导数">
    <h2>方法 1 · 直接求导法</h2>
    <PurposeCard ask="方程里解不出因变量，还能求导吗？">能。不必解出它，直接对等式两边求导，再把导数当作未知数解出来。圆和椭圆的切线都可以这样求。</PurposeCard>
    <div class="theorem">
      <h3>两边都对同一个自变量求导</h3>
      <p>设 <MathFormula tex="F(x,y)=0" /> 确定了可导函数 <MathFormula tex="y=y(x)" />。在方程两边对 <MathFormula tex="x" /> 求导，收集所有含 <MathFormula tex="y'" /> 的项。整理为 <MathFormula tex="A(x,y)y'=B(x,y)" /> 后，若 <MathFormula tex="A(x,y)\ne0" />，则 <a class="tc" :href="replay(117)">01:57</a></p>
      <MathFormula display tex="y'=\frac{B(x,y)}{A(x,y)}." />
    </div>
    <p>这里用到了链式法则。遇到 <MathFormula tex="g(y)" /> 时，先对内层变量 <MathFormula tex="y" /> 求外层函数的导数，再乘 <MathFormula tex="y'" />。对照左右两列，注意右边多出的因子。第一行中两个对数的真数都须为正。 <a class="tc" :href="replay(141)">02:21</a> <a class="tc" :href="replay(195)">03:15</a> <a class="tc" :href="replay(207)">03:27</a></p>
    <MathFormula display tex="\begin{aligned}\frac d{dx}\ln x&=\frac1x,&\frac d{dx}\ln y&=\frac1y\,y',\\[6pt]\frac d{dx}x^2&=2x,&\frac d{dx}y^2&=2y\,y'.\end{aligned}" />
    <p>解出的导数可以同时含有 <MathFormula tex="x" /> 和 <MathFormula tex="y" />。在曲线上指定一点时，横、纵坐标都可以代入。若 <MathFormula tex="A=0" />，这一步不能做除法，需要回到原方程另行判断。</p>
  </section>

  <section id="equations" data-group="隐函数的导数">
    <h2>例 1–2 · 从方程中解出导数</h2>
    <LessonExample label="例 1 · 指数中含有因变量">
      <p>设 <MathFormula tex="y" /> 是方程 <MathFormula tex="y-x=e^{x(1-y)}" /> 确定的可导函数，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(213)">03:33</a></p>
      <template #solution>
        <p>先确定求导变量。比如把 <MathFormula tex="y^2" /> 看成 <MathFormula tex="y" /> 的函数和把它看成 <MathFormula tex="x" /> 的函数，求导的结果分别为 <a class="tc" :href="replay(255)">04:15</a> <a class="tc" :href="replay(309)">05:09</a></p>
        <MathFormula display tex="\frac d{dy}y^2=2y,\qquad \frac d{dx}y^2=2y\,y'." />
        <p>现在两边都对 <MathFormula tex="x" /> 求导。左边得到 <MathFormula tex="y'-1" />。右边先保留指数函数本身，再对指数里的乘积求导。 <a class="tc" :href="replay(333)">05:33</a> <a class="tc" :href="replay(375)">06:15</a></p>
        <MathFormula display tex="\begin{aligned}[x(1-y)]'&=1\cdot(1-y)+x(-y')\\&=1-y-xy',\\[4pt]y'-1&=e^{x(1-y)}(1-y-xy').\end{aligned}" />
        <p>为方便移项，暂记 <MathFormula tex="E=e^{x(1-y)}" />。把右端的 <MathFormula tex="-xE y'" /> 移到左边，符号变为正，再提取公因子 <MathFormula tex="y'" />。 <a class="tc" :href="replay(405)">06:45</a> <a class="tc" :href="replay(417)">06:57</a></p>
        <MathFormula display tex="\begin{aligned}y'+xEy'&=1+(1-y)E,\\[3pt](1+xE)y'&=1+(1-y)E.\end{aligned}" />
        <p>在 <MathFormula tex="1+xe^{x(1-y)}\ne0" /> 处，除以 <MathFormula tex="y'" /> 的系数，得到 <a class="tc" :href="replay(435)">07:15</a></p>
        <MathFormula display tex="y'=\frac{1+(1-y)e^{x(1-y)}}{1+xe^{x(1-y)}}." />
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 余弦中的乘积">
      <p>已知 <MathFormula tex="\cos(xy)=x+y" /> 确定了可导函数 <MathFormula tex="y=y(x)" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(441)">07:21</a></p>
      <template #solution>
        <p>对外层余弦用链式法则，对内层 <MathFormula tex="xy" /> 用乘积法则。内层导数的第一项来自对 <MathFormula tex="x" /> 求导，第二项来自对 <MathFormula tex="y" /> 求导。 <a class="tc" :href="replay(465)">07:45</a></p>
        <MathFormula display tex="\begin{aligned}(xy)'&=y+xy',\\-\sin(xy)(y+xy')&=1+y'.\end{aligned}" />
        <p>把含 <MathFormula tex="y'" /> 的项都放到右边。 <a class="tc" :href="replay(483)">08:03</a></p>
        <MathFormula display tex="\begin{aligned}(1+x\sin(xy))y'&=-1-y\sin(xy),\\[4pt]y'&=-\frac{1+y\sin(xy)}{1+x\sin(xy)}.\end{aligned}" />
        <p>最后一步要求 <MathFormula tex="1+x\sin(xy)\ne0" />。分式前的负号作用于整个分子。</p>
      </template>
    </LessonExample>
  </section>

  <section id="ellipse" data-group="隐函数的导数">
    <h2>例 3 · 椭圆在指定点的切线</h2>
    <LessonExample label="例 3 · 由切点坐标确定斜率">
      <p>求椭圆 <MathFormula tex="\frac{x^2}{16}+\frac{y^2}{9}=1" /> 在点 <MathFormula tex="P\left(2\sqrt2,\frac{3\sqrt2}{2}\right)" /> 处的切线方程。 <a class="tc" :href="replay(489)">08:09</a></p>
      <template #solution>
        <p><strong>先确定分支。</strong>把 <MathFormula tex="x=2\sqrt2" /> 代入椭圆方程，得到 <MathFormula tex="y^2=\frac92" />。同一条竖线与椭圆相交两次。题中 <MathFormula tex="P" /> 的纵坐标为正，所求切点在上半椭圆。 <a class="tc" :href="replay(507)">08:27</a></p>
        <p><strong>方法一，保留椭圆方程。</strong>对 <MathFormula tex="x" /> 求导时，第二项含有复合函数 <MathFormula tex="y^2" />，因此出现 <MathFormula tex="y'" />。 <a class="tc" :href="replay(531)">08:51</a></p>
        <MathFormula display tex="\begin{aligned}\frac{x}{8}+\frac{2y}{9}y'&=0,\\[4pt]y'&=-\frac{9x}{16y}\quad(y\ne0).\end{aligned}" />
        <p>代入切点的两个坐标，求出切线斜率。 <a class="tc" :href="replay(549)">09:09</a></p>
        <MathFormula display tex="k=-\frac{9\cdot2\sqrt2}{16\cdot\frac{3\sqrt2}2}=-\frac34." />
        <p>把斜率和切点代入点斜式。 <a class="tc" :href="replay(579)">09:39</a></p>
        <MathFormula display tex="y-\frac{3\sqrt2}2=-\frac34\left(x-2\sqrt2\right)." />
        <p><strong>核对截距。</strong>展开括号后，常数项有两份 <MathFormula tex="\frac{3\sqrt2}2" />。相加得 <MathFormula tex="3\sqrt2" />，所以切线为</p>
        <MathFormula display tex="y=-\frac34 x+3\sqrt2." />
        <p>代回 <MathFormula tex="x=2\sqrt2" />，右边恰为 <MathFormula tex="\frac{3\sqrt2}2" />，验证了切线经过 <MathFormula tex="P" />。 <a class="tc" :href="replay(597)">09:57</a></p>
        <EllipseTangent />
        <p><strong>方法二，先解出上支。</strong>在切点附近取正平方根，再用链式法则。 <a class="tc" :href="replay(633)">10:33</a> <a class="tc" :href="replay(675)">11:15</a></p>
        <MathFormula display tex="\begin{aligned}y&=3\sqrt{1-\frac{x^2}{16}},\\[5pt]y'&=3\cdot\frac12\cdot\frac{-\frac x8}{\sqrt{1-\frac{x^2}{16}}}\\[4pt]&=-\frac{3x}{16\sqrt{1-\frac{x^2}{16}}}.\end{aligned}" />
        <p>在 <MathFormula tex="x=2\sqrt2" /> 处，根号的值是 <MathFormula tex="\frac{\sqrt2}2" />，代入仍得 <MathFormula tex="-\frac34" />。这次只代横坐标就够了，因为选正平方根时已经选定上支。 <a class="tc" :href="replay(687)">11:27</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="second" data-group="隐函数的导数">
    <h2>例 4 · 隐函数的二阶导数</h2>
    <LessonExample label="例 4 · 两种方法再求一次导数">
      <p>设 <MathFormula tex="e^y+xy-e=0" /> 确定二阶可导的隐函数 <MathFormula tex="y=y(x)" />。求 <MathFormula tex="y''" />，并将结果写成只含 <MathFormula tex="x,y" /> 的式子。 <a class="tc" :href="replay(693)">11:33</a></p>
      <template #solution>
        <p>先求一次导数。对 <MathFormula tex="e^y" /> 用链式法则，对 <MathFormula tex="xy" /> 用乘积法则，常数 <MathFormula tex="e" /> 的导数为零。 <a class="tc" :href="replay(735)">12:15</a> <a class="tc" :href="replay(759)">12:39</a></p>
        <MathFormula display tex="\begin{aligned}e^y y'+y+xy'&=0,\\ (x+e^y)y'&=-y.\end{aligned}" />
        <p>记 <MathFormula tex="D=x+e^y" />。在 <MathFormula tex="D\ne0" /> 处，<MathFormula tex="y'=-\frac yD" />。接下来可以从这个商出发，也可以保留上面的等式。</p>
        <p><strong>方法一，对商求导。</strong>分母里也有 <MathFormula tex="y" />，所以 <MathFormula tex="D'=1+e^y y'" />。外面的负号作用于整个商。 <a class="tc" :href="replay(795)">13:15</a> <a class="tc" :href="replay(819)">13:39</a></p>
        <MathFormula display tex="\begin{aligned}y''&=-\frac{y'D-y(1+e^y y')}{D^2}\\[5pt]&=-\frac{-y-y+\frac{y^2e^y}D}{D^2}\\[5pt]&=\frac{2yD-y^2e^y}{D^3}.\end{aligned}" />
        <p>将 <MathFormula tex="D" /> 换回原式，得到 <a class="tc" :href="replay(843)">14:03</a></p>
        <MathFormula display tex="y''=\frac{2y(x+e^y)-y^2e^y}{(x+e^y)^3}." />
        <p><strong>方法二，再对等式两边求导。</strong>回到 <MathFormula tex="e^y y'+y+xy'=0" />。两处乘积都要拆开，特别是第一项会产生 <MathFormula tex="e^y(y')^2" />。 <a class="tc" :href="replay(867)">14:27</a> <a class="tc" :href="replay(915)">15:15</a></p>
        <MathFormula display tex="\begin{aligned}(e^y y')'&=e^y(y')^2+e^y y'',\\ (y+xy')'&=y'+y'+xy'',\\[3pt]D y''&=-2y'-e^y(y')^2.\end{aligned}" />
        <p>解出 <MathFormula tex="y''" />，再把 <MathFormula tex="y'=-\frac yD" /> 代回去。分母的三次方来自平方项的 <MathFormula tex="D^2" /> 和最后除以的 <MathFormula tex="D" />。 <a class="tc" :href="replay(927)">15:27</a> <a class="tc" :href="replay(933)">15:33</a></p>
        <MathFormula display tex="\begin{aligned}y''&=-\frac{2y'+e^y(y')^2}D\\[4pt]&=\frac{2y}{D^2}-\frac{e^y y^2}{D^3}\\[4pt]&=\frac{2yD-y^2e^y}{D^3}.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="log-method" data-group="对数求导法">
    <h2>方法 2 · 对数求导法与例 5</h2>
    <PurposeCard ask="连乘、连除、开方或指数里有变量，怎样求导更省事？">先取对数，把乘除变成加减、把指数变成乘法，再求导。</PurposeCard>
    <div class="theorem">
      <h3>对数求导法</h3>
      <p>若可导函数 <MathFormula tex="y=f(x)" /> 在所考察的区间上为正，两边取自然对数。记化简后的右端为 <MathFormula tex="g(x)=\ln f(x)" />，再把 <MathFormula tex="y" /> 当作隐函数求导。 <a class="tc" :href="replay(939)">15:39</a> <a class="tc" :href="replay(951)">15:51</a></p>
      <MathFormula display tex="\begin{aligned}\ln y&=g(x),\\[3pt]\frac{y'}y&=g'(x),\\[3pt]y'&=y\,g'(x).\end{aligned}" />
    </div>
    <p>这一步能把乘积变成和、商变成差，还能把指数移到对数前面。最后要乘回原函数，否则算到的只是 <MathFormula tex="\frac{y'}y" />。</p>
    <LessonExample label="例 5 · 底数和指数都在变">
      <p>设 <MathFormula tex="x>0" />，求 <MathFormula tex="y=x^{\frac1x}" /> 的导数。 <a class="tc" :href="replay(957)">15:57</a></p>
      <template #solution>
        <p>比较两种熟悉的情形。<MathFormula tex="x^3" /> 的指数固定，<MathFormula tex="2^x" /> 的底数固定。本题的 <MathFormula tex="x" /> 和 <MathFormula tex="\frac1x" /> 都随自变量变化，必须把两部分的变化一起计入。 <a class="tc" :href="replay(987)">16:27</a></p>
        <MathFormula display tex="(x^3)'=3x^2,\qquad (2^x)'=2^x\ln 2." />
        <p><strong>方法一，对数求导。</strong>由 <MathFormula tex="x>0" /> 知 <MathFormula tex="y>0" />。取对数，指数就变成了系数。 <a class="tc" :href="replay(1023)">17:03</a> <a class="tc" :href="replay(1053)">17:33</a></p>
        <MathFormula display tex="\ln y=\frac1x\ln x=\frac{\ln x}{x}." />
        <p>左端用链式法则，右端用商法则。 <a class="tc" :href="replay(1095)">18:15</a></p>
        <MathFormula display tex="\frac{y'}y=\frac{x\cdot\frac1x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}." />
        <p>乘回 <MathFormula tex="y" /> 并代入原式。 <a class="tc" :href="replay(1113)">18:33</a></p>
        <MathFormula display tex="y'=x^{\frac1x}\cdot\frac{1-\ln x}{x^2}." />
        <p><strong>方法二，改写成自然指数函数。</strong>对正数 <MathFormula tex="z" />，有 <MathFormula tex="e^{\ln z}=z" />。这样就能直接用链式法则。 <a class="tc" :href="replay(1119)">18:39</a> <a class="tc" :href="replay(1143)">19:03</a></p>
        <MathFormula display tex="\begin{aligned}y&=e^{\ln(x^{\frac1x})}=e^{\frac{\ln x}{x}},\\[5pt]y'&=e^{\frac{\ln x}{x}}\cdot\frac{1-\ln x}{x^2}\\[4pt]&=x^{\frac1x}\cdot\frac{1-\ln x}{x^2}.\end{aligned}" />
        <p>两种方法都要求 <MathFormula tex="\frac{\ln x}{x}" /> 的导数。第二种方法中，对外层指数函数求导就自然带出了原函数这个因子。 <a class="tc" :href="replay(1179)">19:39</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="power" data-group="对数求导法">
    <h2>推论 · 幂指函数的导数</h2>
    <PurposeCard ask="底数和指数里都有变量，该用哪个求导公式？">幂函数公式和指数函数公式都不能单独使用。取对数后求导，两部分的变化各贡献一项。</PurposeCard>
    <div class="theorem">
      <h3>底数和指数分别贡献一项</h3>
      <p>设 <MathFormula tex="u=u(x)" />、<MathFormula tex="v=v(x)" /> 都可导，且 <MathFormula tex="u>0" />。对于幂指函数 <MathFormula tex="y=u^v" />，可以取对数，也可以先写成 <MathFormula tex="y=e^{v\ln u}" />。 <a class="tc" :href="replay(1185)">19:45</a> <a class="tc" :href="replay(1203)">20:03</a></p>
      <MathFormula display tex="(u^v)'=u^v\left(v'\ln u+v\frac{u'}u\right)." />
    </div>
    <p>由链式法则，外层求导保留 <MathFormula tex="e^{v\ln u}" />。内层用乘积法则，<MathFormula tex="v'\ln u" /> 来自指数的变化，<MathFormula tex="v\frac{u'}u" /> 来自底数的变化。回到例 5，取 <MathFormula tex="u=x" />、<MathFormula tex="v=\frac1x" /> 就可以核对这两项。 <a class="tc" :href="replay(1209)">20:09</a></p>
    <LessonExample label="板书补例 · 底数与指数相同">
      <p>设 <MathFormula tex="x>0" />，求 <MathFormula tex="y=x^x" /> 的导数。 <a class="tc" :href="replay(1221)">20:21</a></p>
      <template #solution>
        <p>把 <MathFormula tex="x^x" /> 写成 <MathFormula tex="e^{x\ln x}" />。指数里是两个函数的乘积，求导时它们各产生一项。 <a class="tc" :href="replay(1239)">20:39</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^{x\ln x}(x\ln x)'\\[3pt]&=e^{x\ln x}\left(\ln x+x\cdot\frac1x\right)\\[3pt]&=x^x(1+\ln x).\end{aligned}" />
        <p>括号里的 <MathFormula tex="1" /> 来自 <MathFormula tex="x\cdot\frac1x" />。若只对指数中的第一个 <MathFormula tex="x" /> 求导，就会漏掉这一项。 <a class="tc" :href="replay(1275)">21:15</a> <a class="tc" :href="replay(1281)">21:21</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="factors" data-group="对数求导法">
    <h2>例 6 · 根式、乘积与商</h2>
    <LessonExample label="例 6 · 把四个因子逐项求导">
      <p>求下列实函数的导数，并说明公式在哪些点成立。 <a class="tc" :href="replay(1305)">21:45</a></p>
      <MathFormula display tex="y=\frac{(x+5)^2\sqrt[3]{x-4}}{(x+2)^5\sqrt{x+4}}." />
      <template #solution>
        <p><strong>先在各因子都为正的区间计算。</strong>分子中的乘积变成和，分母中的两个因子各带一个负号。立方根和平方根分别给出系数 <MathFormula tex="\frac13" /> 和 <MathFormula tex="\frac12" />。 <a class="tc" :href="replay(1335)">22:15</a> <a class="tc" :href="replay(1365)">22:45</a> <a class="tc" :href="replay(1407)">23:27</a></p>
        <MathFormula display tex="\begin{aligned}\ln y&=2\ln(x+5)+\frac13\ln(x-4)\\[3pt]&\quad-5\ln(x+2)-\frac12\ln(x+4).\end{aligned}" />
        <p>要这样逐项写出四个实对数，需要 <MathFormula tex="x>4" />。原式里立方根允许负数，但分母中的平方根要有意义且不为零，<MathFormula tex="x+2" /> 也不能为零。原函数的定义域更大。 <a class="tc" :href="replay(1431)">23:51</a> <a class="tc" :href="replay(1455)">24:15</a></p>
        <MathFormula display tex="D=(-4,-2)\cup(-2,+\infty)." />
        <p>对上面的四项逐项求导。 <a class="tc" :href="replay(1497)">24:57</a></p>
        <MathFormula display tex="\begin{aligned}\frac{y'}{y}&=\frac{2}{x+5}+\frac{1}{3(x-4)}\\[5pt]&\quad-\frac{5}{x+2}-\frac{1}{2(x+4)}.\end{aligned}" />
        <p>将右边的和记作 <MathFormula tex="S(x)" />，乘回原函数。 <a class="tc" :href="replay(1527)">25:27</a></p>
        <MathFormula display tex="y'=\frac{(x+5)^2\sqrt[3]{x-4}}{(x+2)^5\sqrt{x+4}}\,S(x)." />
        <p>还有两个问题。因子取负值时如何取对数？<MathFormula tex="x=4" /> 时原函数等于零，导数是否存在？下一个补例先处理符号，再<a href="#factor-check">回到例 6 核对范围</a>。 <a class="tc" :href="replay(1545)">25:45</a> <a class="tc" :href="replay(1563)">26:03</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="signs" data-group="对数求导法">
    <h2>因子变号与函数的零点</h2>
    <LessonExample label="板书补例 · 分区间取对数">
      <p>设 <MathFormula tex="y=(x-1)(x+2)^3" />。分别在各因子不变号的区间内用对数求导法求 <MathFormula tex="y'" />，再求两个零点处的导数。 <a class="tc" :href="replay(1599)">26:39</a></p>
      <template #solution>
        <p><strong>第一种，<MathFormula tex="x>1" />。</strong>两个因子都为正，直接取对数。 <a class="tc" :href="replay(1605)">26:45</a> <a class="tc" :href="replay(1623)">27:03</a></p>
        <MathFormula display tex="\begin{aligned}\ln y&=\ln(x-1)+3\ln(x+2),\\[4pt]\frac{y'}y&=\frac1{x-1}+\frac3{x+2}.\end{aligned}" />
        <p>乘回原函数，得到 <a class="tc" :href="replay(1659)">27:39</a> <a class="tc" :href="replay(1671)">27:51</a></p>
        <MathFormula display tex="y'=(x-1)(x+2)^3\left(\frac1{x-1}+\frac3{x+2}\right)." />
        <p><strong>第二种，<MathFormula tex="x<-2" />。</strong>两个因子都为负。各提出一个负号，乘积不变，就可以取对数。 <a class="tc" :href="replay(1677)">27:57</a> <a class="tc" :href="replay(1719)">28:39</a> <a class="tc" :href="replay(1743)">29:03</a></p>
        <MathFormula display tex="\begin{aligned}y&=(1-x)(-x-2)^3,\\ \ln y&=\ln(1-x)+3\ln(-x-2).\end{aligned}" />
        <p>两个内层的导数都是 <MathFormula tex="-1" />，与分母里的负号抵消，仍然得到相同的式子。 <a class="tc" :href="replay(1779)">29:39</a> <a class="tc" :href="replay(1821)">30:21</a></p>
        <MathFormula display tex="\begin{aligned}\frac{y'}y&=\frac{-1}{1-x}+\frac{3(-1)}{-x-2}\\[4pt]&=\frac1{x-1}+\frac3{x+2}.\end{aligned}" />
        <p><strong>第三种，<MathFormula tex="{-2}<x<1" />。</strong>此时 <MathFormula tex="y<0" />。两边同时乘 <MathFormula tex="-1" />，再对 <MathFormula tex="-y" /> 取对数。 <a class="tc" :href="replay(1869)">31:09</a> <a class="tc" :href="replay(1881)">31:21</a></p>
        <MathFormula display tex="\begin{aligned}\ln(-y)&=\ln(1-x)+3\ln(x+2),\\[4pt]\frac{-y'}{-y}&=\frac{-1}{1-x}+\frac3{x+2}.\end{aligned}" />
        <figure class="sign-axis">
          <svg viewBox="0 0 344 96" role="img" aria-label="在负二左边和一右边乘积为正，在负二与一之间为负。负二和一处乘积为零。">
            <path d="M9 47H331m-7-5 7 5-7 5" stroke="var(--axis)" stroke-width="1.5" fill="none" />
            <path d="M15 47H107 M233 47H319" stroke="#087268" stroke-width="4"/>
            <path d="M107 47H233" stroke="#b4430f" stroke-width="4"/>
            <g fill="var(--ink)" text-anchor="middle" font-size="17">
              <text x="107" y="75">−2</text><text x="233" y="75">1</text>
              <text x="332" y="72" font-style="italic">x</text>
              <text x="55" y="30" fill="#087268">y &gt; 0</text>
              <text x="170" y="30" fill="#b4430f">y &lt; 0</text>
              <text x="279" y="30" fill="#087268">y &gt; 0</text>
            </g>
            <g stroke="white" stroke-width="1.5" fill="var(--ink)">
              <circle cx="107" cy="47" r="5.5"/><circle cx="233" cy="47" r="5.5"/>
            </g>
          </svg>
          <figcaption>从右往左看，越过每个实心点，乘积就变一次号。绿色两段可取 <MathFormula tex="\ln y" />，橙色一段应取 <MathFormula tex="\ln(-y)" />，两个零点要单独检查。</figcaption>
        </figure>
        <p><strong>补充检查两个零点。</strong>在零点不能除以 <MathFormula tex="y" />。用乘积法则直接求原多项式的导数，所得等式对所有实数都成立。</p>
        <MathFormula display tex="\begin{aligned}y'&=(x+2)^3+3(x-1)(x+2)^2\\&=(4x-1)(x+2)^2.\end{aligned}" />
        <MathFormula display tex="y'(-2)=0,\qquad y'(1)=27." />
      </template>
    </LessonExample>
    <PurposeCard ask="取对数要求为正，遇到负数怎么办？">加上绝对值再取对数，求导后的形式不变，所以不必分正负重算一遍。</PurposeCard>
    <div class="theorem">
      <h3>推论 · 用绝对值统一正负两种情况</h3>
      <p>若 <MathFormula tex="u" /> 可导且 <MathFormula tex="u\ne0" />，则 <MathFormula tex="\ln|u|" /> 有意义。当 <MathFormula tex="u>0" /> 时对 <MathFormula tex="\ln u" /> 求导，当 <MathFormula tex="u<0" /> 时对 <MathFormula tex="\ln(-u)" /> 求导，两种情形都得到</p>
      <MathFormula display tex="\frac d{dx}\ln|u|=\frac{u'}{u}." />
      <p>在 <MathFormula tex="u=0" /> 处，这个公式不能使用。原函数能否求导要单独判断。</p>
    </div>
    <LessonExample id="factor-check" label="回看例 6 · 补全导数的适用范围">
      <p>已知 <MathFormula tex="y=\frac{(x+5)^2\sqrt[3]{x-4}}{(x+2)^5\sqrt{x+4}}" />。当 <MathFormula tex="x\le4" /> 时，哪些点仍能沿用例 6 的导数公式？另行判断 <MathFormula tex="x=4" /> 处的可导性。 <a class="tc" :href="replay(1893)">31:33</a> <a class="tc" :href="replay(1911)">31:51</a></p>
      <template #solution>
        <p>在 <MathFormula tex="x>-4" /> 且 <MathFormula tex="x\notin\{-2,4\}" /> 时，可以对原式两边取绝对值，再取对数。<MathFormula tex="x+5" /> 和 <MathFormula tex="x+4" /> 始终为正，另两个因子要保留绝对值。</p>
        <MathFormula display tex="\begin{aligned}\ln|y|&=2\ln(x+5)+\frac13\ln|x-4|\\[3pt]&\quad-5\ln|x+2|-\frac12\ln(x+4).\end{aligned}" />
        <p>由刚才的推论，求导后各项的分母仍是原来的因子。因此 <MathFormula tex="(-4,-2)" /> 和 <MathFormula tex="(-2,4)" /> 也可使用例 6 的 <MathFormula tex="y'=yS(x)" />。</p>
        <p><strong>补充验算。</strong>在 <MathFormula tex="4" /> 附近令 <MathFormula tex="A(x)=\frac{(x+5)^2}{(x+2)^5\sqrt{x+4}}" />，则 <MathFormula tex="y(x)=A(x)\sqrt[3]{x-4}" />，<MathFormula tex="A" /> 在 <MathFormula tex="4" /> 连续且 <MathFormula tex="A(4)>0" />。由导数定义，</p>
        <MathFormula display tex="\begin{aligned}\frac{y(4+h)-y(4)}{h}&=A(4+h)\frac{\sqrt[3]h}{h}\\[5pt]&=\frac{A(4+h)}{\sqrt[3]{h^2}}\\[4pt]&\longrightarrow+\infty\quad(h\to0).\end{aligned}" />
        <p>所以 <MathFormula tex="x=4" /> 处有函数值，但没有有限导数。两种限制要分清，<MathFormula tex="x=-2" /> 处分母为零，原函数本身就没有定义。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书对照 · 简单的商">
      <p>设 <MathFormula tex="y=\frac{\cos x}{x}" />，<MathFormula tex="x\ne0" />。选择简便的方法求导。 <a class="tc" :href="replay(1929)">32:09</a> <a class="tc" :href="replay(1941)">32:21</a></p>
      <template #solution>
        <p><strong>补全计算。</strong>这里只需用一次商法则。直接对分子和分母求导，还能保留 <MathFormula tex="\cos x=0" /> 的点。</p>
        <MathFormula display tex="y'=\frac{x(-\sin x)-\cos x}{x^2}." />
      </template>
    </LessonExample>
  </section>

  <section id="parametric" data-group="参数方程与一阶导数">
    <h2>定义 · 由参数方程确定的函数</h2>
    <div class="definition">
      <p>令一个参数 <MathFormula tex="t" /> 同时决定横坐标和纵坐标。若在所考察的区间内，下面这组方程确定了 <MathFormula tex="y" /> 关于 <MathFormula tex="x" /> 的函数，就称它为<strong>由参数方程确定的函数</strong>。 <a class="tc" :href="replay(1947)">32:27</a> <a class="tc" :href="replay(1983)">33:03</a></p>
      <MathFormula display tex="\begin{cases}x=\varphi(t),\\y=\psi(t).\end{cases}" />
    </div>
    <p>把 <MathFormula tex="t" /> 想成时间，<MathFormula tex="\varphi'(t)" /> 和 <MathFormula tex="\psi'(t)" /> 就是横、纵两个方向上的速度。切线斜率要回答的是横坐标每变化一个单位，纵坐标按多大的比率变化。</p>
    <PurposeCard ask="横纵坐标都由参数给出，怎样求斜率？">不用消去参数。分别对参数求导再相除，就得到切线斜率。</PurposeCard>
    <div class="theorem">
      <h3>参数方程求导公式 · 一阶</h3>
      <p>设 <MathFormula tex="\varphi,\psi" /> 都可导，<MathFormula tex="x=\varphi(t)" /> 在所取区间有单调连续的反函数 <MathFormula tex="t=\varphi^{-1}(x)" />，且在所求点 <MathFormula tex="\varphi'(t)\ne0" />。则反函数在对应点可导，并有 <a class="tc" :href="replay(2031)">33:51</a></p>
      <MathFormula display tex="\frac{dy}{dx}=\frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}=\frac{\psi'(t)}{\varphi'(t)}." />
    </div>
    <p><strong>推导。</strong>先沿着 <MathFormula tex="x\to t\to y" /> 用链式法则，接着用反函数求导法则，把 <MathFormula tex="\frac{dt}{dx}" /> 写成 <MathFormula tex="\frac{dx}{dt}" /> 的倒数。 <a class="tc" :href="replay(2043)">34:03</a> <a class="tc" :href="replay(2067)">34:27</a> <a class="tc" :href="replay(2091)">34:51</a></p>
    <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=\frac{dy}{dt}\cdot\frac{dt}{dx}\\[5pt]&=\psi'(t)\cdot\frac1{\varphi'(t)}.\end{aligned}" />
    <p>计算时不必把 <MathFormula tex="t" /> 显式解出来。若 <MathFormula tex="\frac{dx}{dt}=0" />，上述除法失效，须另外考察曲线在该点的走向。 <a class="tc" :href="replay(2109)">35:09</a></p>
  </section>

  <section id="ellipse-rate" data-group="参数方程与一阶导数">
    <h2>例 7 · 椭圆的斜率随参数怎样变化</h2>
    <LessonExample label="例 7 · 先求切线斜率的通式">
      <p>设 <MathFormula tex="a,b>0" />，椭圆的参数方程为 <MathFormula tex="x=a\cos t" />，<MathFormula tex="y=b\sin t" />。求 <MathFormula tex="t=\frac\pi4" /> 对应点处的切线方程。先求一般位置的斜率，指定点的代入见后面的<a href="#ellipse-line">回看例 7</a>。 <a class="tc" :href="replay(2115)">35:15</a></p>
      <template #solution>
        <p>一阶公式的分子是纵坐标对参数的导数，分母是横坐标对参数的导数。可以用 <MathFormula tex="\frac{\frac54}{\frac24}=\frac52" /> 记住上下顺序。公式本身由链式法则和反函数求导法则保证。 <a class="tc" :href="replay(2145)">35:45</a> <a class="tc" :href="replay(2163)">36:03</a></p>
        <MathFormula display tex="\frac{dy}{dt}=b\cos t,\qquad\frac{dx}{dt}=-a\sin t." />
        <p>只要 <MathFormula tex="\sin t\ne0" />，相除就得到斜率通式。负号来自横坐标中的余弦。 <a class="tc" :href="replay(2187)">36:27</a> <a class="tc" :href="replay(2199)">36:39</a></p>
        <MathFormula display tex="\frac{dy}{dx}=\frac{b\cos t}{-a\sin t}=-\frac ba\cot t." />
      </template>
    </LessonExample>
  </section>

  <section id="cycloid" data-group="参数方程与一阶导数">
    <h2>例 8 · 摆线的斜率</h2>
    <LessonExample label="例 8 · 先求一阶导数">
      <p>半径 <MathFormula tex="a>0" /> 的圆沿横轴无滑动地向右滚动。图 2-4 中的摆线由下列参数方程给出，求它所确定的函数 <MathFormula tex="y=y(x)" /> 的二阶导数。 <a class="tc" :href="replay(2211)">36:51</a></p>
      <MathFormula display tex="\begin{cases}x=a(t-\sin t),\\y=a(1-\cos t).\end{cases}" />
      <RollingCycloid />
      <template #solution>
        <p>先分别对 <MathFormula tex="t" /> 求导。横坐标的导数中，常数项 <MathFormula tex="1" /> 来自 <MathFormula tex="t" /> 的导数。 <a class="tc" :href="replay(2229)">37:09</a></p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dt}&=a\sin t,\\[4pt]\frac{dx}{dt}&=a(1-\cos t).\end{aligned}" />
        <p>在 <MathFormula tex="t\ne 2k\pi" />、<MathFormula tex="k\in\mathbb Z" /> 时，分母不为零。用一阶公式并约去 <MathFormula tex="a" />，再用半角公式化简。 <a class="tc" :href="replay(2253)">37:33</a> <a class="tc" :href="replay(2265)">37:45</a> <a class="tc" :href="replay(2283)">38:03</a></p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=\frac{a\sin t}{a(1-\cos t)}\\[5pt]&=\frac{2\sin\frac t2\cos\frac t2}{2\sin^2\frac t2}\\[5pt]&=\cot\frac t2.\end{aligned}" />
        <p>此时斜率仍是 <MathFormula tex="t" /> 的函数。下一步要算它对 <MathFormula tex="x" /> 的变化率，需再用一次参数求导公式。<a href="#cycloid-rate">继续计算二阶导数</a>。</p>
      </template>
    </LessonExample>
  </section>

  <section id="second-param" data-group="二阶导数与原题回看">
    <h2>参数方程的二阶导数</h2>
    <PurposeCard ask="参数方程的二阶导数，能不能直接用两个二阶导数相除？">不能。一阶导数仍是参数的函数，要对参数再求一次导，再除以横坐标的导数。公式把这一步写清楚了。</PurposeCard>
    <div class="theorem">
      <h3>参数方程求导公式 · 二阶</h3>
      <p>在一阶公式的条件下，若 <MathFormula tex="\varphi,\psi" /> 都二阶可导，<MathFormula tex="\varphi'(t)\ne0" />，则将整个一阶导数对 <MathFormula tex="t" /> 求导，再除以 <MathFormula tex="\frac{dx}{dt}" />。 <a class="tc" :href="replay(2289)">38:09</a> <a class="tc" :href="replay(2295)">38:15</a></p>
      <MathFormula display tex="\begin{aligned}\frac{d^2y}{dx^2}&=\frac{\dfrac{d}{dt}\left(\dfrac{dy}{dx}\right)}{\dfrac{dx}{dt}}\\[6pt]&=\frac{\psi''(t)\varphi'(t)-\psi'(t)\varphi''(t)}{[\varphi'(t)]^3}.\end{aligned}" />
    </div>
    <p><strong>为什么分母是三次方？</strong>记 <MathFormula tex="p(t)=\frac{dy}{dx}=\frac{\psi'(t)}{\varphi'(t)}" />。把 <MathFormula tex="p" /> 当作新的因变量，则二阶导数就是 <MathFormula tex="p" /> 对 <MathFormula tex="x" /> 的一阶导数。 <a class="tc" :href="replay(2325)">38:45</a> <a class="tc" :href="replay(2349)">39:09</a></p>
    <MathFormula display tex="\frac{d^2y}{dx^2}=\frac{dp}{dx}=\frac{p'(t)}{\varphi'(t)}." />
    <p>用商法则算 <MathFormula tex="p'(t)" /> 时分母已有两次方，再用上式除以一次 <MathFormula tex="\varphi'(t)" />，就出现了第三次方。以下各撇号都表示对参数 <MathFormula tex="t" /> 求导。 <a class="tc" :href="replay(2361)">39:21</a> <a class="tc" :href="replay(2373)">39:33</a> <a class="tc" :href="replay(2385)">39:45</a></p>
    <MathFormula display tex="\begin{aligned}p'(t)&=\frac{\psi''\varphi'-\psi'\varphi''}{(\varphi')^2},\\[5pt]\frac{dp}{dx}&=\frac{\psi''\varphi'-\psi'\varphi''}{(\varphi')^2}\cdot\frac1{\varphi'}.\end{aligned}" />
    <p>若一阶导数已经化简，直接从 <MathFormula tex="p(t)" /> 出发通常更省事。把两个坐标各求两次导数再相除，会漏掉求商时产生的项。</p>
  </section>

  <section id="cycloid-rate" data-group="二阶导数与原题回看">
    <h2>例 8 续 · 摆线的二阶导数</h2>
    <LessonExample label="续例 8 · 再对横坐标求导">
      <p>给定 <MathFormula tex="a>0" />，<MathFormula tex="x=a(t-\sin t)" />，<MathFormula tex="y=a(1-\cos t)" />，求摆线的 <MathFormula tex="\frac{d^2y}{dx^2}" />，并说明参数的限制。 <a class="tc" :href="replay(2391)">39:51</a></p>
      <template #solution>
        <p>前面求得 <MathFormula tex="p(t)=\cot\frac t2" />。套用二阶公式，分母仍为 <MathFormula tex="\frac{dx}{dt}=a(1-\cos t)" />。 <a class="tc" :href="replay(2421)">40:21</a> <a class="tc" :href="replay(2445)">40:45</a></p>
        <MathFormula display tex="\frac{d^2y}{dx^2}=\frac{\dfrac d{dt}\left(\cot\frac t2\right)}{a(1-\cos t)}." />
        <p>分子要用链式法则。余切的导数为负的余割平方，还要乘内层 <MathFormula tex="\frac t2" /> 的导数 <MathFormula tex="\frac12" />。 <a class="tc" :href="replay(2463)">41:03</a> <a class="tc" :href="replay(2493)">41:33</a></p>
        <MathFormula display tex="\begin{aligned}p'(t)&=-\frac12\csc^2\frac t2\\[4pt]&=-\frac1{2\sin^2\frac t2}\\[4pt]&=-\frac1{1-\cos t}.\end{aligned}" />
        <p>再除以 <MathFormula tex="a(1-\cos t)" />，得到 <a class="tc" :href="replay(2505)">41:45</a></p>
        <MathFormula display tex="\frac{d^2y}{dx^2}=-\frac1{a(1-\cos t)^2}." />
        <p>适用范围是 <MathFormula tex="t\ne2k\pi" />，<MathFormula tex="k\in\mathbb Z" />。每一拱内部二阶导数为负，切线斜率随 <MathFormula tex="x" /> 增大而减小。在尖点，两个坐标对参数的一阶导数都为零，不能套用这个商式。</p>
      </template>
    </LessonExample>
  </section>

  <section id="ellipse-line" data-group="二阶导数与原题回看">
    <h2>例 7 续 · 在指定参数处写切线</h2>
    <LessonExample label="回看例 7 · 同一个参数确定切点和斜率">
      <p>设 <MathFormula tex="a,b>0" />，椭圆由 <MathFormula tex="x=a\cos t" />、<MathFormula tex="y=b\sin t" /> 给出。求 <MathFormula tex="t=\frac\pi4" /> 对应点处的切线方程。 <a class="tc" :href="replay(2511)">41:51</a> <a class="tc" :href="replay(2523)">42:03</a></p>
      <template #solution>
        <p>同一个参数值要代入三处。先代入两个坐标式，确定切点 <MathFormula tex="P(x_0,y_0)" />。 <a class="tc" :href="replay(2541)">42:21</a> <a class="tc" :href="replay(2559)">42:39</a></p>
        <MathFormula display tex="\begin{aligned}x_0&=a\cos\frac\pi4=\frac{\sqrt2}2a,\\[4pt]y_0&=b\sin\frac\pi4=\frac{\sqrt2}2b.\end{aligned}" />
        <p>再代入前面求出的斜率通式。此处 <MathFormula tex="\sin\frac\pi4\ne0" />，可以使用参数方程的一阶公式。 <a class="tc" :href="replay(2577)">42:57</a></p>
        <MathFormula display tex="k=-\frac ba\cot\frac\pi4=-\frac ba." />
        <p>用点斜式写出直线，展开并合并两个相等的常数项。 <a class="tc" :href="replay(2589)">43:09</a> <a class="tc" :href="replay(2596)">43:16</a></p>
        <MathFormula display tex="y-\frac{\sqrt2}2b=-\frac ba\left(x-\frac{\sqrt2}2a\right)." />
        <MathFormula display tex="y=-\frac ba x+\sqrt2\,b." />
        <figure class="parametric-ellipse">
          <svg viewBox="0 0 290 219" role="img" aria-label="椭圆在第一象限的切点 P，虚线标出切点坐标，橙色切线向右下降。">
            <path d="M12 122H273m-6-4 6 4-6 4 M136 204V9m-4 6 4-6 4 6" stroke="var(--axis)" stroke-width="1.4" fill="none"/>
            <ellipse cx="136" cy="122" rx="92" ry="69" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
            <path d="M136 73.21H201.05V122" stroke="var(--axis)" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
            <path d="M121 13.17L260 117.42" stroke="#b4430f" stroke-width="2.5"/>
            <circle cx="201.05" cy="73.21" r="4.7" fill="#b4430f" stroke="white"/>
            <g text-anchor="middle" font-style="italic" font-size="16" fill="var(--ink)">
              <text x="281" y="127">x</text><text x="149" y="16">y</text>
              <text x="124" y="140">O</text><text x="239" y="140">a</text>
              <text x="125" y="47">b</text><text x="201" y="140">x₀</text>
              <text x="122" y="78">y₀</text><text x="211" y="65" fill="#b4430f">P</text>
            </g>
          </svg>
          <figcaption>沿虚线从两轴找到切点 <MathFormula tex="P" />。橙色切线从左上向右下，斜率为负。这里的 <MathFormula tex="t" /> 是参数，通常不等于直线 <MathFormula tex="OP" /> 的倾斜角。</figcaption>
        </figure>
        <p><strong>与例 3 交叉核对。</strong>取 <MathFormula tex="a=4,b=3" />，消去参数就得到例 3 的椭圆。此时 <MathFormula tex="P=\left(2\sqrt2,\frac{3\sqrt2}2\right)" />，切线也是 <MathFormula tex="y=-\frac34x+3\sqrt2" />。</p>
      </template>
    </LessonExample>
  </section>

  <section id="rolling" data-group="二阶导数与原题回看">
    <h2>例 8 回看 · 滚圆怎样画出摆线</h2>
    <LessonExample label="回看例 8 · 追踪轮缘上的一点">
      <p>半径 <MathFormula tex="a>0" /> 的圆从原点处开始沿横轴向右无滑动地滚动，标记最初与地面接触的轮缘点 <MathFormula tex="M" />。圆顺时针转过 <MathFormula tex="t" /> 弧度后，怎样确定 <MathFormula tex="M" /> 的坐标？一拱有多宽？最高点在哪里？ <a class="tc" :href="replay(2601)">43:21</a> <a class="tc" :href="replay(2613)">43:33</a></p>
      <template #solution>
        <p>把圆想成沿桌面滚动的硬币。无滑动意味着圆心前进的距离等于滚过的弧长 <MathFormula tex="at" />，圆心的高度始终是 <MathFormula tex="a" />。 <a class="tc" :href="replay(2625)">43:45</a> <a class="tc" :href="replay(2637)">43:57</a></p>
        <RollingCycloid interactive />
        <p>以圆心为起点，最初朝下的半径顺时针转过 <MathFormula tex="t" /> 后，水平方向的位移是 <MathFormula tex="-a\sin t" />，竖直方向是 <MathFormula tex="-a\cos t" />。与圆心坐标相加，就得到例 8 的参数方程。 <a class="tc" :href="replay(2655)">44:15</a></p>
        <MathFormula display tex="\begin{aligned}x&=at-a\sin t=a(t-\sin t),\\y&=a-a\cos t=a(1-\cos t).\end{aligned}" />
        <p>从 <MathFormula tex="t=0" /> 到 <MathFormula tex="t=2\pi" />，标记点从 <MathFormula tex="O" /> 走到 <MathFormula tex="(2\pi a,0)" />，一拱宽 <MathFormula tex="2\pi a" />。转到半周时 <MathFormula tex="\cos t=-1" />，高度最大，拱顶为 <MathFormula tex="(\pi a,2a)" />。此时 <MathFormula tex="\cot\frac\pi2=0" />，与拱顶处的水平切线一致。 <a class="tc" :href="replay(2661)">44:21</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="motion" data-group="程序应用">
    <h2>程序应用 · 绘图笔沿摆线移动</h2>
    <LessonExample label="程序题 · 求轨迹的斜率和斜率变化率">
      <p>绘图程序让笔尖沿 <MathFormula tex="x=a(t-\sin t)" />、<MathFormula tex="y=a(1-\cos t)" /> 移动。已知半径 <MathFormula tex="a=2" /> 厘米，一拱对应 <MathFormula tex="0\le t\le2\pi" />。预览时需要显示切线斜率，以及斜率对横坐标的变化率。</p>
      <p>用 Python 计算 <MathFormula tex="t=\frac\pi2" /> 和 <MathFormula tex="t=\pi" /> 时的这两个数。笔尖在一拱的两个端点时，程序应返回 <code>None</code>，避免除以零。</p>
      <template #solution>
        <p>把 <MathFormula tex="d=1-\cos t" /> 写成 <MathFormula tex="2\sin^2\frac t2" />，可减少小角度时两个相近数相减造成的精度损失。由例 8，斜率是 <MathFormula tex="\frac{\sin t}d" />，它对横坐标的变化率是 <MathFormula tex="-\frac1{ad^2}" />。先排除两个端点，再做除法。</p>
        <pre><code>from math import pi, sin

def pen(t, a=2):
    if t in (0, 2*pi):
        return None
    d = 2 * sin(t/2)**2
    k = sin(t) / d
    return k, -1 / (a*d*d)

for t in (pi/2, pi):
    k, change = pen(t)
    print(round(k, 4),
          round(change, 4))</code></pre>
        <p>程序在两处的输出依次为</p>
        <MathFormula display tex="\begin{aligned}t=\frac\pi2&:\quad (1,-0.5),\\[4pt]t=\pi&:\quad (0,-0.125).\end{aligned}" />
        <p>第一处笔尖向右上方移动，斜率为 <MathFormula tex="1" />。到拱顶时，斜率减小到 <MathFormula tex="0" />。两处的二阶导数都为负，说明斜率仍在减小。第二个数按横坐标每变化一厘米来度量。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.implicit-parametric #factor-check { scroll-margin-top: 60px; }
.implicit-parametric figure.sign-axis, .implicit-parametric figure.parametric-ellipse {
  margin: 1em auto;
  padding: 10px;
  max-width: 366px;
}
.sign-axis svg, .parametric-ellipse svg { display: block; margin: auto; width: 100%; }
.parametric-ellipse svg { max-width: 280px; }
.sign-axis figcaption, .parametric-ellipse figcaption { font-size: 14px; line-height: 1.65; color: var(--muted); }
.implicit-parametric :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.implicit-parametric :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
@media (max-width: 480px) {
  .implicit-parametric .lesson-example, .implicit-parametric .theorem, .implicit-parametric .definition { padding-inline: 10px; }
  .implicit-parametric :deep(.solution-body) { padding-inline: 8px; }
  .implicit-parametric :deep(.display-formula) { font-size: 15px; }
  .reader-content .implicit-parametric pre { padding-inline: 6px; font-size: 13px; }
}
</style>
