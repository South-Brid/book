<script setup>
import PurposeCard from './PurposeCard.vue'
import SheetGrowth from './SheetGrowth.vue'
import DifferentialTangent from './DifferentialTangent.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=15&t=' + seconds
</script>

<template>
<article class="lesson-body differentials">
  <section id="sheet" data-group="微分的定义">
    <h2>引例 · 金属薄片的面积变化</h2>
    <p>知道变化前后的两个值，做减法就能算出实际增量。如果只知道起点处的变化率和自变量走了多远，能把这个增量估计得多准？ <a class="tc" :href="replay(3)">00:03</a></p>
    <LessonExample label="引例 · 边长变化后，面积改变多少">
      <p>一块正方形金属薄片受温度变化影响，边长从 <MathFormula tex="x_0" /> 变为 <MathFormula tex="x_0+\Delta x" />，两次边长均为正。求面积的改变量 <MathFormula tex="\Delta S" />，并在 <MathFormula tex="|\Delta x|" /> 很小时给出简便的估计。 <a class="tc" :href="replay(21)">00:21</a> <a class="tc" :href="replay(45)">00:45</a></p>
      <SheetGrowth />
      <template #solution>
        <p><strong>先算精确值。</strong>面积函数为 <MathFormula tex="S(x)=x^2" />。用变化后的面积减去原面积，展开平方，原来的 <MathFormula tex="x_0^2" /> 正好抵消。 <a class="tc" :href="replay(75)">01:15</a> <a class="tc" :href="replay(99)">01:39</a></p>
        <MathFormula display tex="\begin{aligned}\Delta S&=(x_0+\Delta x)^2-x_0^2\\&=2x_0\Delta x+(\Delta x)^2.\end{aligned}" />
        <p>当 <MathFormula tex="\Delta x>0" /> 时，新增部分可以拆成两个长条和右上角的一小块。每个长条的面积是 <MathFormula tex="x_0\Delta x" />，右上角小正方形的面积是 <MathFormula tex="(\Delta x)^2" />。 <a class="tc" :href="replay(117)">01:57</a></p>
        <SheetGrowth interactive />
        <p><strong>再看哪些量可以忽略。</strong>把小方块的面积与边长增量相比，下面的比值趋于零，说明平方项比一次项缩小得更快。 <a class="tc" :href="replay(129)">02:09</a></p>
        <MathFormula display tex="\lim_{\Delta x\to0}\frac{(\Delta x)^2}{\Delta x}=\lim_{\Delta x\to0}\Delta x=0." />
        <p>因此，当边长增量相对原边长很小时，可以只保留两条长条对应的一次项。这个近似同样适用于轻微收缩，此时面积增量为负。 <a class="tc" :href="replay(147)">02:27</a> <a class="tc" :href="replay(159)">02:39</a></p>
        <MathFormula display tex="\Delta S\approx 2x_0\Delta x." />
      </template>
    </LessonExample>
  </section>

  <section id="definition" data-group="微分的定义">
    <h2>定义 1 · 可微与微分</h2>
    <p>把起点 <MathFormula tex="x_0" /> 固定，自变量的变化量记为 <MathFormula tex="\Delta x" />。函数的<strong>实际增量</strong>等于终点函数值减去起点函数值。 <a class="tc" :href="replay(171)">02:51</a> <a class="tc" :href="replay(189)">03:09</a></p>
    <MathFormula display tex="\Delta y=f(x_0+\Delta x)-f(x_0)." />
    <PurposeCard ask="输入变了一点，怎样快速估计输出变了多少？">精确的增量往往很难算。微分取出其中与输入变化成正比的主要部分，剩下的误差高阶地小。</PurposeCard>
    <div class="definition">
      <p><strong>定义 1</strong>　设 <MathFormula tex="y=f(x)" /> 在某区间内有定义，点 <MathFormula tex="x_0" /> 和 <MathFormula tex="x_0+\Delta x" /> 均在此区间内。若存在与 <MathFormula tex="\Delta x" /> 无关的常数 <MathFormula tex="A" />，使得当 <MathFormula tex="\Delta x\to0" /> 时， <a class="tc" :href="replay(225)">03:45</a></p>
      <MathFormula display tex="\Delta y=A\Delta x+o(\Delta x)," />
      <p>就称函数在 <MathFormula tex="x_0" /> 处<strong>可微</strong>。其中关于 <MathFormula tex="\Delta x" /> 的线性部分称为函数在该点相应于增量 <MathFormula tex="\Delta x" /> 的<strong>微分</strong>，记作 <a class="tc" :href="replay(273)">04:33</a></p>
      <MathFormula display tex="dy=A\Delta x." />
    </div>
    <p>记号 <MathFormula tex="o(\Delta x)" /> 指相对于 <MathFormula tex="\Delta x" /> 的高阶无穷小。把余项记为 <MathFormula tex="r(\Delta x)" />，就能用一个极限检验它是否符合定义。</p>
    <MathFormula display tex="r(\Delta x)=o(\Delta x)\quad\Longleftrightarrow\quad\lim_{\Delta x\to0}\frac{r(\Delta x)}{\Delta x}=0." />
    <LessonExample label="回看引例 · 线性部分的系数">
      <p>设正方形面积 <MathFormula tex="S(x)=x^2" />，原边长为 <MathFormula tex="x_0>0" />。根据定义 1 找出系数 <MathFormula tex="A" />、面积微分 <MathFormula tex="dS" /> 和余项。 <a class="tc" :href="replay(309)">05:09</a></p>
      <template #solution>
        <p>将引例的展开式与定义逐项对照。一次项的系数可以依赖起点，但不能随这次选的增量改变。</p>
        <MathFormula display tex="\begin{aligned}\Delta S&=2x_0\Delta x+(\Delta x)^2,\\ A&=2x_0,\qquad dS=2x_0\Delta x,\\ \Delta S-dS&=(\Delta x)^2=o(\Delta x).\end{aligned}" />
        <p>换一个起点，系数就会改变。在同一起点把 <MathFormula tex="\Delta x" /> 加倍，微分随之加倍，余项会变成原来的四倍。</p>
      </template>
    </LessonExample>
    <p><strong>等号和约等号用在哪里？</strong><MathFormula tex="dy=A\Delta x" /> 是微分本身的精确表达式。用它来估算实际增量时才写 <MathFormula tex="\Delta y\approx dy" />。两者之差就是定义中的余项。 <a class="tc" :href="replay(345)">05:45</a> <a class="tc" :href="replay(375)">06:15</a></p>
  </section>

  <section id="geometry" data-group="几何意义与可微条件">
    <h2>微分的几何意义</h2>
    <p>从曲线上横坐标为 <MathFormula tex="x_0" /> 的点出发，把横坐标改为 <MathFormula tex="x_0+\Delta x" />。沿曲线读取两个函数值，纵坐标的变化是 <MathFormula tex="\Delta y" />。 <a class="tc" :href="replay(393)">06:33</a> <a class="tc" :href="replay(435)">07:15</a></p>
    <p>再从同一个点沿切线走，横坐标也改变 <MathFormula tex="\Delta x" />。切线斜率为 <MathFormula tex="f'(x_0)" />，所以切线的纵坐标变化正好是斜率乘以横向增量，这就是 <MathFormula tex="dy" />。 <a class="tc" :href="replay(453)">07:33</a> <a class="tc" :href="replay(471)">07:51</a> <a class="tc" :href="replay(495)">08:15</a></p>
    <MathFormula display tex="\begin{aligned}\Delta y&=f(x_0+\Delta x)-f(x_0),\\dy&=f'(x_0)\Delta x.\end{aligned}" />
    <DifferentialTangent />
    <p>横向移动得越少，切线在切点附近就越能贴合曲线。微分只用到了起点处的斜率。实际增量还包含这段路上斜率变化带来的影响。 <a class="tc" :href="replay(501)">08:21</a> <a class="tc" :href="replay(531)">08:51</a></p>
  </section>

  <section id="equivalence" data-group="几何意义与可微条件">
    <h2>定理 1 · 一元函数可微的充要条件</h2>
    <PurposeCard ask="怎样判断函数能不能用微分来近似？">求导就行。对一元函数，可导与可微等价，微分的系数恰好是导数。</PurposeCard>
    <div class="theorem">
      <h3>可微与可导等价</h3>
      <p>设一元函数 <MathFormula tex="y=f(x)" /> 在 <MathFormula tex="x_0" /> 的邻域内有定义。它在该点可微的充分必要条件是它在该点可导。此时定义 1 中的系数唯一，等于 <MathFormula tex="f'(x_0)" />。 <a class="tc" :href="replay(543)">09:03</a></p>
      <MathFormula display tex="dy=f'(x_0)\Delta x.\qquad (5\text{-}2)" />
    </div>
    <p>因此，可导和可微都能推出连续。反过来，连续不能保证可导或可微。下面先证明两个方向，再检查连续性的逆命题。 <a class="tc" :href="replay(579)">09:39</a> <a class="tc" :href="replay(591)">09:51</a></p>
    <h3>充分性 · 已知可导，证明可微</h3>
    <p>由导数的定义，差商有有限极限。 <a class="tc" :href="replay(615)">10:15</a></p>
    <MathFormula display tex="\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}=f'(x_0)." />
    <p>用 <MathFormula tex="\alpha" /> 记差商与它的极限之间的差。这个量随 <MathFormula tex="\Delta x" /> 改变，且当 <MathFormula tex="\Delta x\to0" /> 时，<MathFormula tex="\alpha\to0" />。 <a class="tc" :href="replay(645)">10:45</a></p>
    <MathFormula display tex="\begin{aligned}\frac{\Delta y}{\Delta x}&=f'(x_0)+\alpha,\\[4pt]\Delta y&=f'(x_0)\Delta x+\alpha\Delta x.\end{aligned}" />
    <p>现在检验最后一项。将它除以 <MathFormula tex="\Delta x" /> 后取极限，剩下的恰好是趋于零的 <MathFormula tex="\alpha" />。 <a class="tc" :href="replay(699)">11:39</a> <a class="tc" :href="replay(765)">12:45</a></p>
    <MathFormula display tex="\lim_{\Delta x\to0}\frac{\alpha\Delta x}{\Delta x}=\lim_{\Delta x\to0}\alpha=0." />
    <p>所以 <MathFormula tex="\alpha\Delta x=o(\Delta x)" />。根据定义 1，函数在该点可微，线性部分为 <MathFormula tex="f'(x_0)\Delta x" />。</p>
    <h3>必要性 · 已知可微，证明可导</h3>
    <p>由定义 1，从增量的分解式出发。在 <MathFormula tex="\Delta x\ne0" /> 时两边同除以 <MathFormula tex="\Delta x" />。 <a class="tc" :href="replay(795)">13:15</a> <a class="tc" :href="replay(819)">13:39</a></p>
    <MathFormula display tex="\begin{aligned}\Delta y&=A\Delta x+o(\Delta x),\\[4pt]\frac{\Delta y}{\Delta x}&=A+\frac{o(\Delta x)}{\Delta x}.\end{aligned}" />
    <p>最后一个商的极限为零，而 <MathFormula tex="A" /> 不随 <MathFormula tex="\Delta x" /> 改变。差商的极限存在，所以函数在该点可导，并且 <a class="tc" :href="replay(849)">14:09</a> <a class="tc" :href="replay(879)">14:39</a></p>
    <MathFormula display tex="f'(x_0)=\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}=A." />
    <p><strong>推论 · 可微必连续。</strong>由定理 1，可微推出可导，再由可导与连续的关系得到连续。也可直接看增量分解式，两项都趋于零，因此 <MathFormula tex="\Delta y\to0" />。 <a class="tc" :href="replay(897)">14:57</a></p>
    <p><strong>反例。</strong><MathFormula tex="f(x)=|x|" /> 在 <MathFormula tex="0" /> 处连续。它的左、右差商分别为 <MathFormula tex="-1" /> 和 <MathFormula tex="1" />，没有共同的极限。因此它在原点不可导，由定理 1 也不可微。</p>
  </section>

  <section id="notation" data-group="几何意义与可微条件">
    <h2>怎样读导数记号中的 <MathFormula tex="dy" /> 和 <MathFormula tex="dx" /></h2>
    <p>把自变量本身看成函数 <MathFormula tex="x\mapsto x" />，导数恒为 <MathFormula tex="1" />，所以<strong>自变量的微分等于它的增量</strong>。对于因变量，微分只取增量中的线性部分，两者一般有差别。 <a class="tc" :href="replay(909)">15:09</a> <a class="tc" :href="replay(927)">15:27</a></p>
    <MathFormula display tex="dx=\Delta x,\qquad dy=df(x)=f'(x)\,dx." />
    <p>在 <MathFormula tex="x" /> 处固定斜率，乘上 <MathFormula tex="dx" /> 就有了微分。反过来，当 <MathFormula tex="dx\ne 0" /> 时，两个微分的比就是导数。这也解释了为什么原先作为整体使用的导数记号可以拆开看。 <a class="tc" :href="replay(951)">15:51</a> <a class="tc" :href="replay(987)">16:27</a> <a class="tc" :href="replay(999)">16:39</a></p>
    <MathFormula display tex="\frac{dy}{dx}=f'(x),\qquad \lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}=f'(x)." />
    <p>左边的微分之比直接给出该点斜率。右边的差商是区间上的平均变化率，需要取极限才得到该点的导数。</p>
    <p><strong>与上一课的联系。</strong>若 <MathFormula tex="x=x(t)" /> 与 <MathFormula tex="y=y(t)" /> 都可导，<MathFormula tex="x(t)" /> 在该点附近有连续反函数，且 <MathFormula tex="x'(t)\ne0" />，就可以把两个微分都用同一个参数的微分表示。 <a class="tc" :href="replay(1035)">17:15</a> <a class="tc" :href="replay(1041)">17:21</a></p>
    <MathFormula display tex="\begin{aligned}dx&=x'(t)\,dt,\quad dy=y'(t)\,dt,\\[5pt]\frac{dy}{dx}&=\frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}=\frac{y'(t)}{x'(t)}.\end{aligned}" />
    <LessonExample label="板书补例 · 从导数写出微分">
      <p>已知 <MathFormula tex="y=e^x+x^2" />，求 <MathFormula tex="dy" />。 <a class="tc" :href="replay(1071)">17:51</a></p>
      <template #solution>
        <p>先求出微分中乘在 <MathFormula tex="dx" /> 前面的系数，再用定理 1 写出整个微分。 <a class="tc" :href="replay(1083)">18:03</a> <a class="tc" :href="replay(1101)">18:21</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^x+2x,\\dy&=(e^x+2x)\,dx.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="values" data-group="微分与增量的计算">
    <h2>例 1–2 · 起点与增量各有什么用</h2>
    <LessonExample label="例 1 · 只给起点">
      <p>设 <MathFormula tex="y=x^2+1" />，分别求 <MathFormula tex="x=1" /> 和 <MathFormula tex="x=2" /> 处的微分。 <a class="tc" :href="replay(1107)">18:27</a></p>
      <template #solution>
        <p>对函数求导，乘上自变量的微分。在指定点计算时，只需把该点的横坐标代入系数。 <a class="tc" :href="replay(1125)">18:45</a> <a class="tc" :href="replay(1137)">18:57</a></p>
        <MathFormula display tex="y'=2x,\qquad dy=2x\,dx." />
        <p>在第一处代入 <MathFormula tex="x=1" />。 <a class="tc" :href="replay(1145)">19:05</a></p>
        <MathFormula display tex="\left.dy\right|_{x=1}=2\cdot1\,dx=2\,dx." />
        <p><strong>补全第二处。</strong>代入 <MathFormula tex="x=2" />，题目没有指定横向移动多少，保留 <MathFormula tex="dx" />。</p>
        <MathFormula display tex="\left.dy\right|_{x=2}=2\cdot2\,dx=4\,dx." />
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 同时给出起点和增量">
      <p>设 <MathFormula tex="y=2x^2-3x" />，当 <MathFormula tex="x=5" /> 且 <MathFormula tex="\Delta x=0.2" /> 时，求微分 <MathFormula tex="dy" />。 <a class="tc" :href="replay(1149)">19:09</a></p>
      <template #solution>
        <p>先分清起点与变化量各自的作用。起点 <MathFormula tex="5" /> 用来确定导数，横向增量 <MathFormula tex="0.2" /> 用来确定 <MathFormula tex="dx" />。 <a class="tc" :href="replay(1161)">19:21</a> <a class="tc" :href="replay(1191)">19:51</a></p>
        <MathFormula display tex="\begin{aligned}y'&=4x-3,\\y'(5)&=4\cdot5-3=17.\end{aligned}" />
        <p>由定理 1，微分等于起点的导数乘以这一步的增量。 <a class="tc" :href="replay(1215)">20:15</a> <a class="tc" :href="replay(1227)">20:27</a> <a class="tc" :href="replay(1257)">20:57</a></p>
        <MathFormula display tex="dy=17\,dx=17\cdot0.2=3.4." />
        <p><strong>补充验算。</strong>若直接求两端函数值，会得到 <MathFormula tex="\Delta y=3.48" />。比微分多出的 <MathFormula tex="0.08" /> 正好是展开式中的 <MathFormula tex="2(\Delta x)^2" />。</p>
      </template>
    </LessonExample>
  </section>

  <section id="comparison" data-group="微分与增量的计算">
    <h2>例 3 · 步长缩小后，误差怎样变</h2>
    <p>回到<a href="#geometry">切线与曲线的对照图</a>。比较两种纵向变化时，起点和横向移动的距离都要相同。 <a class="tc" :href="replay(1269)">21:09</a></p>
    <LessonExample label="例 3 · 同时求增量和微分">
      <p>设 <MathFormula tex="y=x^3" />，起点为 <MathFormula tex="x=1" />。分别取 <MathFormula tex="\Delta x=0.1" /> 和 <MathFormula tex="\Delta x=0.01" />，计算各自的 <MathFormula tex="\Delta y" /> 与 <MathFormula tex="dy" />，比较两者相差多少。 <a class="tc" :href="replay(1281)">21:21</a> <a class="tc" :href="replay(1305)">21:45</a></p>
      <template #solution>
        <p>记 <MathFormula tex="h=\Delta x" />。两次都在同一处求导，所以都用 <MathFormula tex="y'(1)=3\cdot1^2=3" />。 <a class="tc" :href="replay(1341)">22:21</a></p>
        <MathFormula display tex="\Delta y=(1+h)^3-1,\qquad dy=3h." />
        <div class="step-pair">
          <div>
            <h4>第一次 · <MathFormula tex="h=0.1" /></h4>
            <p>用新旧函数值相减求增量，用起点斜率求微分。 <a class="tc" :href="replay(1383)">23:03</a> <a class="tc" :href="replay(1407)">23:27</a> <a class="tc" :href="replay(1419)">23:39</a></p>
            <MathFormula display tex="\begin{aligned}\Delta y&=1.1^3-1=0.331,\\dy&=3\cdot0.1=0.3,\\\Delta y-dy&=0.331-0.3=0.031.\end{aligned}" />
          </div>
          <div>
            <h4>第二次 · <MathFormula tex="h=0.01" /></h4>
            <p>保持起点不变，把两处用到的横向增量同时换掉。 <a class="tc" :href="replay(1425)">23:45</a> <a class="tc" :href="replay(1449)">24:09</a> <a class="tc" :href="replay(1473)">24:33</a> <a class="tc" :href="replay(1485)">24:45</a></p>
            <MathFormula display tex="\begin{aligned}\Delta y&=1.01^3-1=0.030301,\\dy&=3\cdot0.01=0.03,\\\Delta y-dy&=0.000301.\end{aligned}" />
          </div>
        </div>
        <p><strong>为什么误差缩小了约一百倍？</strong>补充展开立方，消去微分对应的一次项。</p>
        <MathFormula display tex="\begin{aligned}\Delta y-dy&=(1+h)^3-1-3h\\&=3h^2+h^3=h^2(3+h).\end{aligned}" />
        <p>当 <MathFormula tex="h" /> 很小时，括号中的数接近 <MathFormula tex="3" />。横向增量缩小为原来的十分之一，微分也缩小为十分之一，误差则大约缩小为百分之一。</p>
      </template>
    </LessonExample>
  </section>

  <section id="basic" data-group="基本公式与四则运算">
    <h2>基本初等函数的微分公式</h2>
    <p>把基本导数公式的右端乘以 <MathFormula tex="dx" />，就得到对应的微分公式。以下各式在函数可导且右端有意义的点使用。 <a class="tc" :href="replay(1497)">24:57</a> <a class="tc" :href="replay(1503)">25:03</a></p>
    <h3>常数、幂、指数与对数</h3>
    <p><MathFormula tex="C" /> 和 <MathFormula tex="\mu" /> 是常数。实指数幂在 <MathFormula tex="x>0" /> 上统一适用，其他点要看指数的取值。取底数 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" />，对数还要求 <MathFormula tex="x>0" />。</p>
    <div class="formula-grid">
      <MathFormula display tex="(1)\quad dC=0" />
      <MathFormula display tex="(2)\quad d(x^\mu)=\mu x^{\mu-1}\,dx" />
      <MathFormula display tex="(3)\quad d(a^x)=a^x\ln a\,dx" />
      <MathFormula display tex="(4)\quad d(e^x)=e^x\,dx" />
      <MathFormula display tex="(5)\quad d(\log_a x)=\frac{dx}{x\ln a}" />
      <MathFormula display tex="(6)\quad d(\ln x)=\frac{dx}{x}" />
    </div>
    <h3>三角函数</h3>
    <p>角度用弧度表示。正切与正割要求 <MathFormula tex="\cos x\ne0" />，余切与余割要求 <MathFormula tex="\sin x\ne0" />。</p>
    <div class="formula-grid">
      <MathFormula display tex="(7)\quad d(\sin x)=\cos x\,dx" />
      <MathFormula display tex="(8)\quad d(\cos x)=-\sin x\,dx" />
      <MathFormula display tex="(9)\quad d(\tan x)=\sec^2 x\,dx" />
      <MathFormula display tex="(10)\quad d(\cot x)=-\csc^2 x\,dx" />
      <MathFormula display tex="(11)\quad d(\sec x)=\sec x\tan x\,dx" />
      <MathFormula display tex="(12)\quad d(\csc x)=-\csc x\cot x\,dx" />
    </div>
    <h3>反三角函数</h3>
    <p>反正弦与反余弦在 <MathFormula tex="|x|<1" /> 时使用下列公式。反正切和反余切的公式适用于 <MathFormula tex="x\in\mathbb R" />。</p>
    <div class="formula-grid">
      <MathFormula display tex="(13)\quad d(\arcsin x)=\frac{dx}{\sqrt{1-x^2}}" />
      <MathFormula display tex="(14)\quad d(\arccos x)=-\frac{dx}{\sqrt{1-x^2}}" />
      <MathFormula display tex="(15)\quad d(\arctan x)=\frac{dx}{1+x^2}" />
      <MathFormula display tex="(16)\quad d(\operatorname{arccot}x)=-\frac{dx}{1+x^2}" />
    </div>
    <LessonExample label="例 4 · 直接使用基本公式">
      <p>分别求下列四个函数的微分。 <a class="tc" :href="replay(1515)">25:15</a></p>
      <MathFormula display tex="\begin{aligned}(1)\quad y&=2^x,\\(2)\quad y&=\log_2 x,\\(3)\quad y&=\tan x,\\(4)\quad y&=\arcsin x.\end{aligned}" />
      <template #solution>
        <p>前两问的底数相同。指数函数求微分时乘以 <MathFormula tex="\ln 2" />，对数函数求微分时这个因子出现在分母里。两式都要带上 <MathFormula tex="dx" />。 <a class="tc" :href="replay(1533)">25:33</a> <a class="tc" :href="replay(1551)">25:51</a> <a class="tc" :href="replay(1557)">25:57</a></p>
        <MathFormula display tex="\begin{aligned}(1)\quad dy&=2^x\ln 2\,dx,\\[3pt](2)\quad dy&=\frac{dx}{x\ln 2}\quad(x>0).\end{aligned}" />
        <p><strong>补全后两问。</strong>依次使用公式 <MathFormula tex="(9)" /> 和 <MathFormula tex="(13)" />，并检查分母有意义的范围。</p>
        <MathFormula display tex="(3)\quad dy=\sec^2 x\,dx,\quad\cos x\ne0." />
        <MathFormula display tex="(4)\quad dy=\frac{dx}{\sqrt{1-x^2}},\quad |x|<1." />
      </template>
    </LessonExample>
  </section>

  <section id="rules" data-group="基本公式与四则运算">
    <h2>和差、乘积、常数倍与商的微分</h2>
    <PurposeCard ask="求微分需要另背一套法则吗？">不需要，它们与求导法则一一对应。会求导，就能写出微分。</PurposeCard>
    <div class="theorem">
      <h3>微分的四则运算法则</h3>
      <p>设 <MathFormula tex="u=u(x)" /> 和 <MathFormula tex="v=v(x)" /> 在同一点可导，<MathFormula tex="C" /> 为常数。商的微分还要求该点 <MathFormula tex="v\ne0" />。 <a class="tc" :href="replay(1563)">26:03</a></p>
      <MathFormula display tex="\begin{aligned}(1)\quad d(u\pm v)&=du\pm dv,\\(2)\quad d(uv)&=v\,du+u\,dv,\\(3)\quad d(Cu)&=C\,du,\\[3pt](4)\quad d\left(\frac{u}{v}\right)&=\frac{v\,du-u\,dv}{v^2}.\end{aligned}" />
    </div>
    <p>和差可以逐项取微分。乘积的两项各保留一个因子，对另一个因子取微分。若其中一个因子是常数，它的微分就为零，乘积法则随之化为常数倍法则。 <a class="tc" :href="replay(1581)">26:21</a> <a class="tc" :href="replay(1587)">26:27</a> <a class="tc" :href="replay(1593)">26:33</a></p>
    <p>商的分子中，先写原分母乘以分子的微分，再减去原分子乘以分母的微分。分母要平方。 <a class="tc" :href="replay(1599)">26:39</a> <a class="tc" :href="replay(1605)">26:45</a></p>
  </section>

  <section id="operations" data-group="基本公式与四则运算">
    <h2>例 5–7 · 两种求微分的做法</h2>
    <LessonExample label="例 5 · 三项的和差">
      <p>设 <MathFormula tex="y=x^2+\ln x-3^x" />，其中 <MathFormula tex="x>0" />。求 <MathFormula tex="dy" />。 <a class="tc" :href="replay(1623)">27:03</a></p>
      <template #solution>
        <h4>法一 · 先求导，再乘以 <MathFormula tex="dx" /></h4>
        <p>根据定理 1，整条导数式都是 <MathFormula tex="dx" /> 的系数。 <a class="tc" :href="replay(1671)">27:51</a></p>
        <MathFormula display tex="\begin{aligned}y'&=2x+\frac1x-3^x\ln3,\\[4pt]dy&=\left(2x+\frac1x-3^x\ln3\right)dx.\end{aligned}" />
        <h4>法二 · 按和差法则拆开</h4>
        <p>逐项求微分，最后提出公因子 <MathFormula tex="dx" />。 <a class="tc" :href="replay(1677)">27:57</a> <a class="tc" :href="replay(1713)">28:33</a> <a class="tc" :href="replay(1737)">28:57</a> <a class="tc" :href="replay(1743)">29:03</a></p>
        <MathFormula display tex="\begin{aligned}dy&=d(x^2)+d(\ln x)-d(3^x)\\&=2x\,dx+\frac{dx}{x}-3^x\ln3\,dx\\[4pt]&=\left(2x+\frac1x-3^x\ln3\right)dx.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 6 · 指数函数与三角函数的乘积">
      <p>已知 <MathFormula tex="y=e^x\sin x" />，求 <MathFormula tex="dy" />。 <a class="tc" :href="replay(1749)">29:09</a></p>
      <template #solution>
        <h4>法一 · 先用乘积求导法则</h4>
        <p>分别对两个因子求导，写出整个函数的导数，再乘以 <MathFormula tex="dx" />。 <a class="tc" :href="replay(1773)">29:33</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^x\sin x+e^x\cos x,\\dy&=(e^x\sin x+e^x\cos x)\,dx.\end{aligned}" />
        <h4>法二 · 直接用乘积微分法则</h4>
        <p>逐项确认哪个因子保持原样，哪个因子取微分。 <a class="tc" :href="replay(1779)">29:39</a> <a class="tc" :href="replay(1809)">30:09</a> <a class="tc" :href="replay(1833)">30:33</a> <a class="tc" :href="replay(1839)">30:39</a></p>
        <MathFormula display tex="\begin{aligned}dy&=\sin x\,d(e^x)+e^x d(\sin x)\\&=e^x\sin x\,dx+e^x\cos x\,dx\\&=e^x(\sin x+\cos x)\,dx.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 7 · 分子与分母都含自变量">
      <p>设 <MathFormula tex="x\ne-1" />，求下列函数的微分。 <a class="tc" :href="replay(1845)">30:45</a></p>
      <MathFormula display tex="y=\frac{x^2+1}{x+1}." />
      <template #solution>
        <p>取 <MathFormula tex="u=x^2+1" /> 和 <MathFormula tex="v=x+1" />，先整体代入商的微分法则。 <a class="tc" :href="replay(1881)">31:21</a></p>
        <MathFormula display tex="dy=\frac{(x+1)\,du-(x^2+1)\,dv}{(x+1)^2}." />
        <p>分子和分母中的常数项取微分后都为零。 <a class="tc" :href="replay(1893)">31:33</a> <a class="tc" :href="replay(1911)">31:51</a></p>
        <MathFormula display tex="\begin{aligned}du&=d(x^2+1)=2x\,dx,\\dv&=d(x+1)=dx.\end{aligned}" />
        <p>代回并提出 <MathFormula tex="dx" />，展开分子。减号作用在整个 <MathFormula tex="x^2+1" /> 上。 <a class="tc" :href="replay(1923)">32:03</a> <a class="tc" :href="replay(1935)">32:15</a></p>
        <MathFormula display tex="\begin{aligned}dy&=\frac{2x(x+1)-(x^2+1)}{(x+1)^2}\,dx\\[5pt]&=\frac{x^2+2x-1}{(x+1)^2}\,dx.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="chain" data-group="复合函数与反求函数">
    <h2>一阶微分形式不变性</h2>
    <h3>第一种情形 · 内层是自变量</h3>
    <p>把独立变化的量从 <MathFormula tex="x" /> 改记为 <MathFormula tex="u" />，只需把导数的取值点和自变量的微分一起换掉。 <a class="tc" :href="replay(1941)">32:21</a> <a class="tc" :href="replay(1965)">32:45</a> <a class="tc" :href="replay(1983)">33:03</a></p>
    <MathFormula display tex="\begin{aligned}y=f(x)&\quad\Longrightarrow\quad dy=f'(x)\,dx,\\y=f(u)&\quad\Longrightarrow\quad dy=f'(u)\,du.\end{aligned}" />
    <h3>第二种情形 · 内层是中间变量</h3>
    <p>现在 <MathFormula tex="u=g(x)" />，自变量仍是 <MathFormula tex="x" />。设 <MathFormula tex="g" /> 在 <MathFormula tex="x" /> 处可导，<MathFormula tex="f" /> 在 <MathFormula tex="u=g(x)" /> 处可导。先用定理 1，再用复合函数求导的链式法则。 <a class="tc" :href="replay(1989)">33:09</a> <a class="tc" :href="replay(2037)">33:57</a></p>
    <MathFormula display tex="\begin{aligned}dy&=\frac{dy}{dx}\,dx\\[3pt]&=f'(u)g'(x)\,dx.\end{aligned}" />
    <p>观察最后两个因子。它们合在一起恰好是内层函数的微分，于是可以写回第一种形式。 <a class="tc" :href="replay(2055)">34:15</a> <a class="tc" :href="replay(2061)">34:21</a></p>
    <MathFormula display tex="du=g'(x)\,dx,\qquad dy=f'(u)\,du." />
    <PurposeCard ask="变量是中间变量时，微分的写法要不要改？">不用改。因此可以从外到内一层层展开，不必先分清谁是自变量。换元积分法也要用到它。</PurposeCard>
    <div class="theorem">
      <h3>复合函数的微分法则 · 一阶微分形式不变性</h3>
      <p>在各层于对应点可导的条件下，无论 <MathFormula tex="u" /> 是自变量还是可导的中间变量，<MathFormula tex="y=f(u)" /> 的一阶微分都可以写成 <a class="tc" :href="replay(2091)">34:51</a> <a class="tc" :href="replay(2097)">34:57</a></p>
      <MathFormula display tex="dy=f'(u)\,du." />
      <p>两种情形中 <MathFormula tex="du" /> 的计算不同。当 <MathFormula tex="u" /> 是自变量时，<MathFormula tex="du=\Delta u" />。当 <MathFormula tex="u=g(x)" /> 时，须继续计算 <MathFormula tex="du=g'(x)\,dx" />，一般不能直接代成 <MathFormula tex="\Delta u" />。</p>
    </div>
  </section>

  <section id="composite" data-group="复合函数与反求函数">
    <h2>例 8–9 · 从外层逐步算到自变量</h2>
    <LessonExample label="例 8 · 对数里还有指数和平方">
      <p>求函数 <MathFormula tex="y=\ln(1+e^{x^2})" /> 的微分。 <a class="tc" :href="replay(2103)">35:03</a></p>
      <template #solution>
        <p>先把对数的真数看作整体 <MathFormula tex="u=1+e^{x^2}" />。由一阶微分形式不变性，对数的微分仍然是 <MathFormula tex="\frac{du}{u}" />。 <a class="tc" :href="replay(2133)">35:33</a></p>
        <MathFormula display tex="dy=\frac{d(1+e^{x^2})}{1+e^{x^2}}." />
        <p>分母保持原样。分子中常数的微分为零，指数函数取微分后还要乘上指数的微分。 <a class="tc" :href="replay(2157)">35:57</a></p>
        <MathFormula display tex="\begin{aligned}d(1+e^{x^2})&=e^{x^2}\,d(x^2)\\&=2x e^{x^2}\,dx.\end{aligned}" />
        <p>替换分子，内层的系数 <MathFormula tex="2x" /> 也要保留。 <a class="tc" :href="replay(2169)">36:09</a> <a class="tc" :href="replay(2175)">36:15</a></p>
        <MathFormula display tex="dy=\frac{2xe^{x^2}}{1+e^{x^2}}\,dx." />
      </template>
    </LessonExample>
    <LessonExample label="例 9 · 两个复合函数相乘">
      <p>已知 <MathFormula tex="y=e^{-x}\cos(3-x)" />，求 <MathFormula tex="dy" />。 <a class="tc" :href="replay(2181)">36:21</a></p>
      <template #solution>
        <p>可以先求 <MathFormula tex="y'" /> 再乘以 <MathFormula tex="dx" />。这里直接用乘积微分法则，把两个因子的微分分开算。 <a class="tc" :href="replay(2193)">36:33</a> <a class="tc" :href="replay(2247)">37:27</a></p>
        <MathFormula display tex="\begin{aligned}dy={}&e^{-x}d\bigl(\cos(3-x)\bigr)\\&+\cos(3-x)\,d(e^{-x}).\end{aligned}" />
        <p>两个内层的微分都是 <MathFormula tex="-dx" />。余弦求微分自带的负号与内层的负号抵消，而指数函数这一项还留有负号。 <a class="tc" :href="replay(2283)">38:03</a> <a class="tc" :href="replay(2319)">38:39</a></p>
        <MathFormula display tex="\begin{aligned}&d\bigl(\cos(3-x)\bigr)\\&\quad=-\sin(3-x)\,d(3-x)\\&\quad=\sin(3-x)\,dx.\end{aligned}" />
        <MathFormula display tex="d(e^{-x})=e^{-x}d(-x)=-e^{-x}\,dx." />
        <p>代回并提出公因子。 <a class="tc" :href="replay(2337)">38:57</a></p>
        <MathFormula display tex="dy=e^{-x}\bigl[\sin(3-x)-\cos(3-x)\bigr]\,dx." />
      </template>
    </LessonExample>
  </section>

  <section id="reverse" data-group="复合函数与反求函数">
    <h2>例 10 · 已知微分，反求函数</h2>
    <LessonExample label="例 10 · 在微分符号后填入函数">
      <p>在下列各式的空白处填入函数，使等式成立。第二问取 <MathFormula tex="x>0" />，第三问的自变量是 <MathFormula tex="t" />。 <a class="tc" :href="replay(2349)">39:09</a></p>
      <MathFormula display tex="\begin{aligned}(1)\quad d(\qquad)&=x^2\,dx,\\[3pt](2)\quad d(\qquad)&=\frac{dx}{\sqrt{x}},\\[3pt](3)\quad d(\qquad)&=\sin(2t)\,dt,\\(4)\quad d(\qquad)&=e^{-x}\,dx.\end{aligned}" />
      <template #solution>
        <p>由 <MathFormula tex="dF(x)=F'(x)\,dx" />，只要找到一个函数，使它的导数恰好等于右边 <MathFormula tex="dx" /> 的系数即可。常数的微分为零，所以下面每一问的 <MathFormula tex="C" /> 都可以独立取任意常数。 <a class="tc" :href="replay(2385)">39:45</a></p>
        <h4>第一问 · 抵消幂次带下来的系数</h4>
        <p>对 <MathFormula tex="x^3" /> 求导会得到 <MathFormula tex="3x^2" />，把原函数乘以 <MathFormula tex="\frac13" /> 正好消去系数 <MathFormula tex="3" />。 <a class="tc" :href="replay(2421)">40:21</a> <a class="tc" :href="replay(2445)">40:45</a></p>
        <MathFormula display tex="d\left(\frac{x^3}{3}+C\right)=x^2\,dx." />
        <h4>第二问 · 检查根号前的系数</h4>
        <p>把 <MathFormula tex="\frac1{\sqrt x}" /> 写成 <MathFormula tex="x^{-\frac12}" />。由于 <MathFormula tex="(\sqrt x)'=\frac{1}{2\sqrt x}" />，要在根号前补上 <MathFormula tex="2" />。 <a class="tc" :href="replay(2469)">41:09</a> <a class="tc" :href="replay(2493)">41:33</a> <a class="tc" :href="replay(2501)">41:41</a></p>
        <MathFormula display tex="d(2\sqrt x+C)=\frac{dx}{\sqrt x}." />
        <h4>第三问 · 同时处理负号与内层系数</h4>
        <p>对 <MathFormula tex="\cos(2t)" /> 求导得到 <MathFormula tex="-2\sin(2t)" />。乘上 <MathFormula tex="-\frac12" /> 后，负号和系数同时抵消。 <a class="tc" :href="replay(2523)">42:03</a> <a class="tc" :href="replay(2541)">42:21</a> <a class="tc" :href="replay(2577)">42:57</a></p>
        <MathFormula display tex="d\left(-\frac{\cos(2t)}{2}+C\right)=\sin(2t)\,dt." />
        <h4>第四问 · 抵消指数求导得到的负号</h4>
        <p>由于 <MathFormula tex="d(e^{-x})=-e^{-x}\,dx" />，在函数前加一个负号即可。 <a class="tc" :href="replay(2589)">43:09</a> <a class="tc" :href="replay(2619)">43:39</a></p>
        <MathFormula display tex="d(-e^{-x}+C)=e^{-x}\,dx." />
        <p><strong>与不定积分的联系。</strong>在同一区间上，导数相同的函数只相差一个常数。知道变化率后，可以把所有满足条件的函数写成 <MathFormula tex="F(x)+C" />。若再给出某一点的函数值，就能确定 <MathFormula tex="C" />。</p>
      </template>
    </LessonExample>
  </section>

  <section id="linearization" data-group="微分的近似计算">
    <h2>从估计增量到估计函数值</h2>
    <PurposeCard ask="没有计算器，怎样估算复杂的函数值？">在附近找一个好算的点，用那里的切线代替曲线。它就是一次的泰勒公式，离得越近通常越准。</PurposeCard>
    <div class="theorem">
      <h3>近似公式与适用条件</h3>
      <p>设 <MathFormula tex="y=f(x)" /> 在 <MathFormula tex="x_0" /> 处可导，且 <MathFormula tex="f'(x_0)\ne0" />。当 <MathFormula tex="|\Delta x|" /> 很小时，可用微分估计增量。 <a class="tc" :href="replay(2625)">43:45</a></p>
      <MathFormula display tex="\begin{aligned}\Delta y&=f(x_0+\Delta x)-f(x_0)\\&=f'(x_0)\Delta x+o(\Delta x)\\&\approx dy=f'(x_0)\Delta x.\end{aligned}" />
    </div>
    <p>第一行是终值减初值。第二行由定理 1 和微分的定义得到。第三行略去高阶无穷小，才用上约等号。 <a class="tc" :href="replay(2661)">44:21</a> <a class="tc" :href="replay(2685)">44:45</a> <a class="tc" :href="replay(2697)">44:57</a></p>
    <p>把初值加回去，就能由<strong>增量的估计</strong>得到<strong>终点函数值的估计</strong>。 <a class="tc" :href="replay(2709)">45:09</a> <a class="tc" :href="replay(2721)">45:21</a></p>
    <MathFormula display tex="f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x." />
    <p>在上式 <MathFormula tex="(5\text{-}5)" /> 中令 <MathFormula tex="x=x_0+\Delta x" />，也就是用目标点减去起点来计算有向增量。 <a class="tc" :href="replay(2733)">45:33</a></p>
    <MathFormula display tex="f(x)\approx f(x_0)+f'(x_0)(x-x_0)." />
    <h3>从切线读出近似值</h3>
    <p>在横坐标为 <MathFormula tex="x_0" /> 的点作切线。横坐标从 <MathFormula tex="x_0" /> 变到 <MathFormula tex="x" />，记切线上的纵向变化为 <MathFormula tex="h" />。当 <MathFormula tex="x\ne x_0" /> 时，切线倾角 <MathFormula tex="\theta" /> 的正切就是纵、横变化量之比。 <a class="tc" :href="replay(2751)">45:51</a> <a class="tc" :href="replay(2781)">46:21</a> <a class="tc" :href="replay(2805)">46:45</a> <a class="tc" :href="replay(2829)">47:09</a></p>
    <MathFormula display tex="\begin{aligned}f'(x_0)&=\tan\theta=\frac{h}{x-x_0},\\[4pt]h&=(x-x_0)f'(x_0).\end{aligned}" />
    <p>从起始高度 <MathFormula tex="f(x_0)" /> 出发，加上 <MathFormula tex="h" /> 得到同一横坐标处的切线高度。它与曲线高度 <MathFormula tex="f(x)" /> 的差就是这次估计的误差。 <a class="tc" :href="replay(2853)">47:33</a> <a class="tc" :href="replay(2865)">47:45</a> <a class="tc" :href="replay(2913)">48:33</a></p>
    <DifferentialTangent approximation />
    <p><strong>补充 · 为什么强调导数非零？</strong>当 <MathFormula tex="f'(x_0)\ne0" /> 时，可以用微分作分母，说明两种增量的比值越来越接近 <MathFormula tex="1" />。</p>
    <MathFormula display tex="\lim_{\Delta x\to0}\frac{\Delta y}{dy}=\lim_{\Delta x\to0}\left(1+\frac{o(\Delta x)}{f'(x_0)\Delta x}\right)=1." />
    <p>若 <MathFormula tex="f'(x_0)=0" />，线性近似依然成立，但 <MathFormula tex="dy=0" />，上面的比值没有意义。例如 <MathFormula tex="f(x)=x^2" /> 在原点的微分为 <MathFormula tex="0" />，实际增量却是 <MathFormula tex="(\Delta x)^2" />。仅靠微分看不出这次增长。</p>
  </section>

  <section id="roots" data-group="微分的近似计算">
    <h2>例 11 与补例 · 怎样选择起点</h2>
    <LessonExample label="例 11 · 估算平方根">
      <p>利用微分求 <MathFormula tex="\sqrt{1.02}" /> 的近似值。 <a class="tc" :href="replay(2919)">48:39</a></p>
      <template #solution>
        <p>选在目标数附近、能直接开平方的点。令 <MathFormula tex="f(x)=\sqrt x" />，取 <MathFormula tex="x_0=1" />，则 <MathFormula tex="\Delta x=1.02-1=0.02" />。 <a class="tc" :href="replay(2943)">49:03</a></p>
        <MathFormula display tex="f(1)=1,\quad f'(x)=\frac1{2\sqrt x},\quad f'(1)=\frac12." />
        <p>导数在起点不为零。先求平方根的微分，再加回原来的函数值。 <a class="tc" :href="replay(2961)">49:21</a> <a class="tc" :href="replay(2967)">49:27</a> <a class="tc" :href="replay(2997)">49:57</a> <a class="tc" :href="replay(3015)">50:15</a></p>
        <MathFormula display tex="\begin{aligned}dy&=\frac12\cdot0.02=0.01,\\[4pt]\sqrt{1.02}&\approx1+0.01=1.01.\end{aligned}" />
        <p>计算器给出的值约为 <MathFormula tex="1.00995" />，所以微分估计比实际值高约 <MathFormula tex="0.00005" />。注意 <MathFormula tex="0.01" /> 估计的是变化量，<MathFormula tex="1.01" /> 估计的是变化后的值。 <a class="tc" :href="replay(3051)">50:51</a> <a class="tc" :href="replay(3057)">50:57</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 两个起点的取舍">
      <p>用微分估算 <MathFormula tex="\sqrt{4.9}" />。分别以 <MathFormula tex="4" /> 和 <MathFormula tex="5" /> 为起点，写出两次的 <MathFormula tex="\Delta x" />，比较计算的便利程度和近似值的误差。 <a class="tc" :href="replay(3075)">51:15</a></p>
      <template #solution>
        <p>仍取 <MathFormula tex="f(x)=\sqrt{x}" />。把上一题的起点换成一般的正数 <MathFormula tex="x_0" />，得到</p>
        <MathFormula display tex="\sqrt{4.9}\approx\sqrt{x_0}+\frac{4.9-x_0}{2\sqrt{x_0}}." />
        <p><strong>先选容易计算的点。</strong>取 <MathFormula tex="x_0=4" /> 时，起点的平方根是整数，但横向距离较大。 <a class="tc" :href="replay(3093)">51:33</a> <a class="tc" :href="replay(3117)">51:57</a></p>
        <MathFormula display tex="\Delta x=4.9-4=0.9." />
        <p><strong>再选离目标更近的点。</strong>取 <MathFormula tex="x_0=5" /> 时，目标在起点左侧，增量应带负号。 <a class="tc" :href="replay(3147)">52:27</a> <a class="tc" :href="replay(3153)">52:33</a> <a class="tc" :href="replay(3159)">52:39</a></p>
        <MathFormula display tex="\Delta x=4.9-5=-0.1." />
        <p><strong>补充验算。</strong>把两组数值分别代入近似公式。</p>
        <MathFormula display tex="\begin{aligned}x_0=4:\quad &2+\frac{0.9}{4}=2.225,\\[6pt]x_0=5:\quad &\sqrt5-\frac{0.1}{2\sqrt5}\approx2.213707.\end{aligned}" />
        <p>实际值约为 <MathFormula tex="2.213594" />。取 <MathFormula tex="4" /> 的绝对误差约为 <MathFormula tex="0.011406" />，取 <MathFormula tex="5" /> 时约为 <MathFormula tex="0.000113" />。前者方便手算，后者在已知 <MathFormula tex="\sqrt5" /> 的近似值时能算得更准。</p>
      </template>
    </LessonExample>
  </section>

  <section id="program" data-group="程序应用">
    <h2>程序应用 · 把每一步的面积变化加起来</h2>
    <LessonExample label="程序题 · 图像编辑器里的缩放预览">
      <p>图像编辑器把正方形选区的边长从 <MathFormula tex="100" /> 像素连续放大到 <MathFormula tex="110" /> 像素，按连续面积计算，忽略像素取整。预览程序把放大过程等分成 <MathFormula tex="n" /> 步，每一步都用该步起点的微分估计面积变化。分别取 <MathFormula tex="n=1,10,100" />，用 Python 计算累计估计值，并与精确的面积增量比较。为什么分得越细，误差越小？</p>
      <template #solution>
        <p>回到金属薄片引例。边长是 <MathFormula tex="x" /> 时，面积为 <MathFormula tex="S(x)=x^2" />。每步的边长增量固定为 <MathFormula tex="h=\frac{10}{n}" />，而起点要在每次放大后更新。</p>
        <MathFormula display tex="\begin{aligned}\Delta S_{\text{总}}&=110^2-100^2=2100,\\[3pt]x_i&=100+ih,\quad 0\le i<n,\\dS_i&=2x_i h.\end{aligned}" />
        <p>程序依次输出步数、估计的面积增量和离精确值还差多少。面积单位是平方像素。</p>
        <pre><code>exact = 110**2 - 100**2
for n in (1, 10, 100):
    h = 10 / n
    total = 0.0
    for i in range(n):
        x = 100 + i * h
        total += 2 * x * h
    gap = exact - total
    print(n, round(total, 3),
          round(gap, 3))</code></pre>
        <MathFormula display tex="\begin{array}{r|r|r}n&\text{累计估计值}&\text{少算的面积}\\\hline 1&2000&100\\10&2090&10\\100&2099&1\end{array}" />
        <p>每一步都少算了引例右上角的小正方形，面积为 <MathFormula tex="h^2" />。一共少算 <MathFormula tex="n" /> 个，因而总误差为</p>
        <MathFormula display tex="n h^2=n\left(\frac{10}{n}\right)^2=\frac{100}{n}." />
        <p><strong>从局部到整体。</strong>每一步的微分只利用当时的边长和这一步的增量。当步数增加、每一步缩小时，累计误差趋于零。把这些局部估计的和取极限，就得到这段区间上面积的总变化。这也给出了定积分的一种直观理解。</p>
        <MathFormula display tex="\lim_{n\to\infty}\sum_{i=0}^{n-1}2x_i h=\int_{100}^{110}2x\,dx." />
        <MathFormula display tex="\int_{100}^{110}2x\,dx=110^2-100^2=2100." />
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.differentials :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.differentials :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
.differentials .formula-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 8px 16px; margin: 1em 0; }
.differentials .formula-grid > span { padding: .6em .1em; background: var(--surface); border-radius: 8px; }
.differentials .step-pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 0 24px; }
.differentials .step-pair > div { min-width: 0; }
.differentials :deep(.solution-body h4) { margin: 1.2em 0 .25em; }
@media (max-width: 480px) {
  .differentials .lesson-example, .differentials .theorem, .differentials .definition { padding-inline: 10px; }
  .differentials :deep(.solution-body) { padding-inline: 8px; }
  .differentials :deep(.display-formula) { font-size: 15px; }
  .reader-content .differentials pre { padding-inline: 6px; font-size: 13px; }
}
</style>
