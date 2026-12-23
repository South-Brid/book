<script setup>
import PurposeCard from './PurposeCard.vue'
import SecantDemo from './SecantDemo.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=11&t=' + seconds
</script>

<template>
<article class="lesson-body derivatives">
  <section id="secant" data-group="切线斜率">
    <h2>从两点之间的平均变化率出发</h2>
    <p>曲线 <MathFormula tex="y=f(x)" /> 上有一个定点 <MathFormula tex="P(x_0,f(x_0))" />。只知道点的高度，还不知道曲线在这里向哪个方向延伸。再取一个邻近的点 <MathFormula tex="Q" />，先求过两点的割线斜率。 <a class="tc" :href="replay(14)">00:14</a></p>
    <p>从 <MathFormula tex="P" /> 到 <MathFormula tex="Q" />，横坐标改变 <MathFormula tex="\Delta x" />，纵坐标改变 <MathFormula tex="\Delta y=f(x_0+\Delta x)-f(x_0)" />。当 <MathFormula tex="\Delta x\ne0" /> 时，</p>
    <MathFormula display tex="k_{PQ}=\frac{\Delta y}{\Delta x}=\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}." />
    <p>这个比值叫作<strong>差商</strong>。若横轴是时间、纵轴是位置，差商就是平均速度。让时间间隔趋于零，差商的有限极限就是瞬时速度。换成曲线上的两点，同一个极限给出切线的斜率。 <a class="tc" :href="replay(200)">03:20</a> <a class="tc" :href="replay(285)">04:45</a></p>
    <p>在 <MathFormula tex="y=x^2" /> 上固定 <MathFormula tex="P(1,1)" />，令 <MathFormula tex="Q" /> 的横坐标为 <MathFormula tex="1+h" />。只要 <MathFormula tex="h\ne0" />，就有</p>
    <MathFormula display tex="k_{PQ}=\frac{(1+h)^2-1}{h}=\frac{2h+h^2}{h}=2+h." />
    <SecantDemo />
    <p>在 <MathFormula tex="h=0" /> 时，原来的分母为零。先在 <MathFormula tex="h\ne0" /> 时约去公因子，再取极限，才得到 <MathFormula tex="\lim_{h\to0}(2+h)=2" />。这里的 <MathFormula tex="1" /> 是点的高度，<MathFormula tex="2" /> 是曲线在这里的变化率。</p>
  </section>
  <section id="definition" data-group="一点处的导数">
    <h2>定义 1 · 导数是差商的极限</h2>
    <PurposeCard ask="怎样求某一瞬间变化得有多快？">平均速度要用一段时间来算，时间缩成一瞬就成了零除以零。导数用极限解决这个问题，得到瞬时变化率，也就是切线斜率。</PurposeCard>
    <div class="definition">
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 的某个邻域内有定义。若下面的极限存在且为有限实数，就称 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处<strong>可导</strong>，该极限称为它在这一点的<strong>导数</strong>。 <a class="tc" :href="replay(325)">05:25</a></p>
      <MathFormula display tex="\begin{aligned}f'(x_0)&=\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}\\[4pt]&=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}.\end{aligned}" />
    </div>
    <p>以下记号都表示在指定点求出的同一个数。 <a class="tc" :href="replay(550)">09:10</a></p>
    <MathFormula display tex="\begin{aligned}f'(x_0)&=\left.y'\right|_{x=x_0}\\[3pt]&=\left.\frac{dy}{dx}\right|_{x=x_0}=\left.\frac{df(x)}{dx}\right|_{x=x_0}.\end{aligned}" />
    <p>令 <MathFormula tex="x=x_0+\Delta x" />，或者把增量简写成 <MathFormula tex="h" />，就有两种常用写法。分子与分母都按“新值减原值”的顺序写。 <a class="tc" :href="replay(720)">12:00</a></p>
    <MathFormula display tex="f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}" />
    <MathFormula display tex="f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h" />
  </section>
  <section id="point-examples" data-group="一点处的导数">
    <h2>例 1–3 · 用定义求极限、判可导</h2>
    <LessonExample label="例 1 · 两边各移一个增量">
      <p>已知函数 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处可导，求下列极限。 <a class="tc" :href="replay(755)">12:35</a></p>
      <MathFormula display tex="\lim_{h\to0}\frac{f(x_0+h)-f(x_0-h)}{h}." />
      <template #solution>
        <p>在分子中减去再加上 <MathFormula tex="f(x_0)" />，把式子拆成两个都以 <MathFormula tex="x_0" /> 为起点的差商。</p>
        <MathFormula display tex="\begin{aligned}&\frac{f(x_0+h)-f(x_0-h)}h\\[3pt]={}&\frac{f(x_0+h)-f(x_0)}h\\[3pt]&+\frac{f(x_0-h)-f(x_0)}{-h}.\end{aligned}" />
        <p>第二项的增量是 <MathFormula tex="-h" />，所以分母也写成 <MathFormula tex="-h" />。两项都趋于 <MathFormula tex="f'(x_0)" />，原极限为 <MathFormula tex="2f'(x_0)" />。题中的分母只有 <MathFormula tex="h" />，若换成 <MathFormula tex="2h" />，结果才是 <MathFormula tex="f'(x_0)" />。 <a class="tc" :href="replay(880)">14:40</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 原点附近的振荡">
      <p>函数如下，判断它在 <MathFormula tex="x=0" /> 处是否可导。若可导，求 <MathFormula tex="f'(0)" />。 <a class="tc" :href="replay(891)">14:51</a></p>
      <MathFormula display tex="f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0,\\0,&x=0.\end{cases}" />
      <template #solution>
        <p>原点的点值由第二段给出，附近非零点的值用第一段。于是</p>
        <MathFormula display tex="\frac{f(x)-f(0)}{x-0}=x\sin\frac1x." />
        <p>因为 <MathFormula tex="\left|x\sin\frac1x\right|\le |x|\to0" />，由夹逼准则，差商趋于零。故 <MathFormula tex="f'(0)=0" />。 <a class="tc" :href="replay(1020)">17:00</a></p>
        <figure><img src="../assets/plots/derivative-oscillation.svg" alt="原点两侧振荡的曲线被正负二次函数夹住，原点处的切线为水平线"><figcaption>蓝线在 <MathFormula tex="y=\pm x^2" /> 之间振荡。越靠近原点，振幅缩小得越快，红色水平虚线给出原点的切线。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 立方根在原点">
      <p>设 <MathFormula tex="f(x)=\sqrt[3]{x}" />，判断它在 <MathFormula tex="x=0" /> 处是否可导。 <a class="tc" :href="replay(1050)">17:30</a></p>
      <template #solution>
        <MathFormula display tex="\lim_{h\to0}\frac{\sqrt[3]h-0}h=\lim_{h\to0}\frac1{\sqrt[3]{h^2}}=+\infty." />
        <p>从两侧靠近，分母都从正侧趋于零。差商没有有限极限，因此原点处不可导。 <a class="tc" :href="replay(1270)">21:10</a></p>
        <figure><img src="../assets/plots/derivative-vertical.svg" alt="立方根曲线穿过原点，原点处的切线竖直"><figcaption>沿蓝线向原点靠近，割线方向趋于竖直。切线存在，但斜率没有有限值。</figcaption></figure>
      </template>
    </LessonExample>
  </section>
  <section id="derivative-function" data-group="导函数">
    <h2>定义 2 · 从一个数到一个函数</h2>
    <PurposeCard ask="每个点都要重新求一次极限吗？">不用。把各点的导数合成一个新函数，以后代入横坐标，就能得到该点的变化率。</PurposeCard>
    <div class="definition"><p>若 <MathFormula tex="f" /> 在开区间 <MathFormula tex="I" /> 内每一点都可导，给每个 <MathFormula tex="x\in I" /> 配上该点的导数，就得到一个新函数，叫作 <MathFormula tex="f" /> 的<strong>导函数</strong>，简称导数。 <a class="tc" :href="replay(1300)">21:40</a></p>
      <MathFormula display tex="y'=f'(x)=\frac{dy}{dx}=\frac{df(x)}{dx}" />
      <MathFormula display tex="f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h." />
    </div>
    <p>求极限时先把 <MathFormula tex="x" /> 固定，只让 <MathFormula tex="h" /> 变化。算出的结果随 <MathFormula tex="x" /> 改变。取 <MathFormula tex="x=x_0" />，就得到一点处的导数 <MathFormula tex="f'(x_0)=\left.f'(x)\right|_{x=x_0}" />。 <a class="tc" :href="replay(1430)">23:50</a></p>
  </section>
  <section id="integer-powers" data-group="导函数">
    <h2>例 4、5 · 常数与正整数次幂</h2>
    <LessonExample label="例 4 · 常函数">
      <p>设 <MathFormula tex="C" /> 为常数，用定义求 <MathFormula tex="f(x)=C" /> 的导数。 <a class="tc" :href="replay(1460)">24:20</a></p>
      <template #solution>
        <p>输入变化，输出始终不变，故纵向增量为零。</p>
        <MathFormula display tex="f'(x)=\lim_{h\to0}\frac{C-C}{h}=0." />
      </template>
    </LessonExample>
    <LessonExample label="例 5 · 正整数次幂">
      <p>设 <MathFormula tex="n\in\mathbb N^+" />，用定义求 <MathFormula tex="f(x)=x^n" /> 的导数。 <a class="tc" :href="replay(1550)">25:50</a></p>
      <template #solution>
        <p>当 <MathFormula tex="n=1" /> 时，差商 <MathFormula tex="\frac{x+h-x}{h}=1" />，所以 <MathFormula tex="(x)'=1" />。当 <MathFormula tex="n\ge2" /> 时，利用二项式定理展开。 <a class="tc" :href="replay(1690)">28:10</a></p>
        <MathFormula display tex="\begin{aligned}(x+h)^n&=x^n+nx^{n-1}h\\&\quad+\sum_{k=2}^n\binom nk x^{n-k}h^k.\end{aligned}" />
        <p>减去 <MathFormula tex="x^n" /> 再除以 <MathFormula tex="h" />，得到</p>
        <MathFormula display tex="\begin{aligned}&\frac{(x+h)^n-x^n}{h}\\[3pt]={}&nx^{n-1}+\sum_{k=2}^n\binom nk x^{n-k}h^{k-1}.\end{aligned}" />
        <p>和式中每项都至少含一个 <MathFormula tex="h" />，且项数固定，所以和式趋于零。于是 <MathFormula tex="(x^n)'=nx^{n-1}" />。特别地，<MathFormula tex="(x^2)'=2x" />，在 <MathFormula tex="x=1" /> 处就得到开头图中的斜率 <MathFormula tex="2" />。 <a class="tc" :href="replay(1840)">30:40</a> <a class="tc" :href="replay(1867)">31:07</a></p>
      </template>
    </LessonExample>
  </section>
  <section id="real-powers" data-group="导函数">
    <h2>例 6 · 实数次幂与根式</h2>
    <LessonExample label="例 6 · 一般幂函数">
      <p>设 <MathFormula tex="\mu\in\mathbb R" /> 是常数，求幂函数 <MathFormula tex="f(x)=x^\mu" /> 的导数。先在 <MathFormula tex="x>0" /> 上推导。 <a class="tc" :href="replay(1888)">31:28</a></p>
      <template #solution>
        <p>固定 <MathFormula tex="x>0" />，取足够小的 <MathFormula tex="h" />，使 <MathFormula tex="x+h>0" />。提出 <MathFormula tex="x^\mu" />，再令 <MathFormula tex="u=\frac hx" />。 <a class="tc" :href="replay(1990)">33:10</a></p>
        <MathFormula display tex="\begin{aligned}&\frac{(x+h)^\mu-x^\mu}h\\[4pt]={}&\frac{x^\mu[(1+\frac hx)^\mu-1]}h\\[4pt]={}&x^{\mu-1}\frac{(1+u)^\mu-1}{u}.\end{aligned}" />
        <p>当 <MathFormula tex="\mu\ne0" /> 时，<MathFormula tex="u\to0" />，由等价无穷小 <MathFormula tex="(1+u)^\mu-1\sim\mu u" />，最后的比值趋于 <MathFormula tex="\mu" />。当 <MathFormula tex="\mu=0" /> 时直接使用常函数的结果。两种情况合起来， <a class="tc" :href="replay(2210)">36:50</a></p>
        <MathFormula display tex="(x^\mu)'=\mu x^{\mu-1}\quad(x>0)." />
        <p>实数指数的统一推导用到了正底数。具体幂函数还要按定义域检查负数和零点，尤其不能把零代进含负指数的公式。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 先改写指数">
      <p>分别求 <MathFormula tex="\sqrt{x}" />、<MathFormula tex="\sqrt[3]{x}" />、<MathFormula tex="\frac1x" /> 和 <MathFormula tex="x\sqrt{x}" /> 在各自定义域内部可导处的导数。 <a class="tc" :href="replay(2290)">38:10</a> <a class="tc" :href="replay(2340)">39:00</a></p>
      <template #solution>
        <MathFormula display tex="\begin{aligned}(\sqrt{x})'&=(x^{\frac12})'=\frac1{2\sqrt{x}},\quad x>0,\\[5pt](\sqrt[3]{x})'&=\frac1{3\sqrt[3]{x^2}},\quad x\ne0,\\[5pt]\left(\frac1x\right)'&=(x^{-1})'=-\frac1{x^2},\quad x\ne0,\\[5pt](x\sqrt{x})'&=(x^{\frac32})'=\frac32\sqrt{x},\quad x>0.\end{aligned}" />
        <p>立方根和倒数在负半轴也有定义。对 <MathFormula tex="x<0" />，将立方根的差商用立方差公式化简，分母趋于 <MathFormula tex="3\sqrt[3]{x^2}" />。倒数的差商化为 <MathFormula tex="-\frac1{x(x+h)}" />，两侧半轴都适用。</p>
      </template>
    </LessonExample>
  </section>

  <section id="sine-log" data-group="导函数">
    <h2>例 7、8 · 三角函数与对数</h2>
    <LessonExample label="例 7 · 正弦函数">
      <p>角度用弧度表示。用定义求 <MathFormula tex="f(x)=\sin x" /> 的导数，并用同样的方法求余弦的导数。 <a class="tc" :href="replay(2355)">39:15</a> <a class="tc" :href="replay(2500)">41:40</a></p>
      <template #solution>
        <p>用和差化积把正弦之差拆成两个因子，让第二个因子出现第一重要极限。 <a class="tc" :href="replay(2440)">40:40</a></p>
        <MathFormula display tex="\begin{aligned}&\frac{\sin(x+h)-\sin x}{h}\\[3pt]={}&\cos\left(x+\frac h2\right)\frac{\sin\frac h2}{\frac h2}\\[3pt]\longrightarrow{}&\cos x\cdot1=\cos x.\end{aligned}" />
        <p>余弦之差在化积时多一个负号。</p>
        <MathFormula display tex="\begin{aligned}&\frac{\cos(x+h)-\cos x}h\\[3pt]={}&-\sin\left(x+\frac h2\right)\frac{\sin\frac h2}{\frac h2}.\end{aligned}" />
        <p>因此 <MathFormula tex="(\sin x)'=\cos x" />，<MathFormula tex="(\cos x)'=-\sin x" />。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 8 · 对数函数">
      <p>给定常数 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" />。求 <MathFormula tex="f(x)=\log_a x" /> 在 <MathFormula tex="x>0" /> 上的导数，并写出自然对数、以二为底的对数和常用对数的导数。 <a class="tc" :href="replay(2520)">42:00</a> <a class="tc" :href="replay(2765)">46:05</a></p>
      <template #solution>
        <p>先用对数的减法公式合并，再换成自然对数。固定 <MathFormula tex="x>0" />，令 <MathFormula tex="u=\frac hx" />。 <a class="tc" :href="replay(2590)">43:10</a></p>
        <MathFormula display tex="\begin{aligned}&\frac{\log_a(x+h)-\log_a x}{h}\\[4pt]={}&\frac{\ln(1+\frac hx)}{h\ln a}=\frac1{x\ln a}\frac{\ln(1+u)}u.\end{aligned}" />
        <p>由 <MathFormula tex="\ln(1+u)\sim u" />，最后的比值趋于一，故 <MathFormula tex="(\log_a x)'=\frac1{x\ln a}" />。分别代入三个底数，得</p>
        <MathFormula display tex="\begin{aligned}(\ln x)'&=\frac1x,\\[4pt](\log_2 x)'&=\frac1{x\ln2},\\[4pt](\lg x)'&=\frac1{x\ln10}.\end{aligned}" />
      </template>
    </LessonExample>
  </section>
  <section id="one-sided" data-group="单侧导数">
    <h2>定义 3 · 左导数与右导数</h2>
    <PurposeCard ask="曲线在尖角或端点处，变化率怎样计算？">分别从左右两侧算差商的极限。分段函数的接点就靠它检查。</PurposeCard>
    <div class="definition">
      <p>函数在 <MathFormula tex="x_0" /> 和它左侧的一段区间上有定义。只取 <MathFormula tex="h<0" />，若下列极限为有限值，就称它为<strong>左导数</strong>。 <a class="tc" :href="replay(2788)">46:28</a></p>
      <MathFormula display tex="f'_-(x_0)=\lim_{h\to0^-}\frac{f(x_0+h)-f(x_0)}h." />
      <p>函数在该点和右侧的一段区间上有定义时，只取 <MathFormula tex="h>0" />，相应的有限极限叫作<strong>右导数</strong>。 <a class="tc" :href="replay(2955)">49:15</a></p>
      <MathFormula display tex="f'_+(x_0)=\lim_{h\to0^+}\frac{f(x_0+h)-f(x_0)}h." />
    </div>
    <p>两边都要减去同一个实际点值 <MathFormula tex="f(x_0)" />。对分段函数，先确定这个点归哪一段，再分别取左右两侧的函数式。</p>
    <LessonExample label="板书例 · 绝对值函数的尖角">
      <p>设 <MathFormula tex="f(x)=|x|" />，求 <MathFormula tex="f'_+(0)" />、<MathFormula tex="f'_-(0)" />，并判断 <MathFormula tex="f'(0)" /> 是否存在。 <a class="tc" :href="replay(2984)">49:44</a></p>
      <template #solution>
        <p>点值是 <MathFormula tex="f(0)=0" />。在右边 <MathFormula tex="|x|=x" />，在左边 <MathFormula tex="|x|=-x" />，所以</p>
        <MathFormula display tex="f'_+(0)=\lim_{x\to0^+}\frac{x-0}{x-0}=1," />
        <MathFormula display tex="f'_-(0)=\lim_{x\to0^-}\frac{-x-0}{x-0}=-1." />
        <p>两个单侧极限不相等，差商的双侧极限不存在，故原点处不可导。 <a class="tc" :href="replay(3190)">53:10</a></p>
        <figure><img src="../assets/plots/derivative-corner.svg" alt="绝对值函数在原点形成尖角，左侧斜率负一，右侧斜率一"><figcaption>从左到右看两条直线段，经过原点时斜率突然改变。函数值接得上，方向却接不上。</figcaption></figure>
      </template>
    </LessonExample>
  </section>
  <section id="criterion" data-group="单侧导数">
    <h2>定理 1 · 一点可导的充要条件</h2>
    <PurposeCard ask="怎样判断函数在接点处可不可导？">左右导数都存在且相等才可导。若不相等，图像在该点通常有一个尖角。</PurposeCard>
    <div class="theorem">
      <h3>左右导数都存在且相等</h3>
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 的某个邻域内有定义。它在该点可导，当且仅当左右导数都存在且相等。此时 <a class="tc" :href="replay(3255)">54:15</a></p>
      <MathFormula display tex="f'_-(x_0)=f'_+(x_0)=f'(x_0)." />
    </div>
    <p>把左右极限判别定理用在<strong>差商</strong>上，就得到定理 1。前一题的左右导数各自存在，却不相等，恰好缺了后一项条件。</p>
    <p><strong>闭区间可导。</strong>若 <MathFormula tex="f" /> 在 <MathFormula tex="(a,b)" /> 内处处可导，且左端点的右导数 <MathFormula tex="f'_+(a)" /> 和右端点的左导数 <MathFormula tex="f'_-(b)" /> 都存在，就称它在 <MathFormula tex="[a,b]" /> 上可导。 <a class="tc" :href="replay(3320)">55:20</a></p>
    <figure class="interval">
      <svg viewBox="0 0 340 76" role="img" aria-label="闭区间从 a 到 b，a 从右侧趋近，b 从左侧趋近">
        <path d="M10 46H330l-7 -4m7 4l-7 4" stroke="var(--axis)" fill="none"/>
        <path d="M48 46H292" stroke="var(--accent)" stroke-width="4"/>
        <g fill="var(--accent)"><circle cx="48" cy="46" r="5"/><circle cx="292" cy="46" r="5"/></g>
        <path d="M119 23H55l8 -6m-8 6l8 6M221 23H285l-8 -6m8 6l-8 6" stroke="#087268" stroke-width="2" fill="none"/>
        <g fill="var(--ink)" font-style="italic" font-size="17"><text x="43" y="68">a</text><text x="287" y="68">b</text><text x="321" y="67">x</text></g>
      </svg>
      <figcaption>从区间内部顺着箭头靠近两个实心端点，左端查右导数，右端查左导数。</figcaption>
    </figure>
    <LessonExample label="板书例 · 对数与二次函数的连接">
      <p>函数如下。判断它在 <MathFormula tex="x=1" /> 处是否可导，若可导，求该点导数。 <a class="tc" :href="replay(3355)">55:55</a></p>
      <MathFormula display tex="f(x)=\begin{cases}\ln\sqrt{x},&x\ge1,\\[3pt]\frac{x^2-1}4,&x<1.\end{cases}" />
      <template #solution>
        <p>等号在第一段，所以 <MathFormula tex="f(1)=\ln1=0" />。左边用平方差公式约分。 <a class="tc" :href="replay(3410)">56:50</a></p>
        <MathFormula display tex="\begin{aligned}f'_-(1)&=\lim_{x\to1^-}\frac{x^2-1}{4(x-1)}\\[4pt]&=\lim_{x\to1^-}\frac{x+1}4=\frac12.\end{aligned}" />
        <p>右边先用 <MathFormula tex="\ln\sqrt x=\frac12\ln x" />，再把真数写成 <MathFormula tex="1+(x-1)" />。 <a class="tc" :href="replay(3650)">60:50</a></p>
        <MathFormula display tex="f'_+(1)=\frac12\lim_{x\to1^+}\frac{\ln(1+(x-1))}{x-1}=\frac12." />
        <p>两边都得到有限值 <MathFormula tex="\frac12" />，由定理 1，<MathFormula tex="f'(1)=\frac12" />。 <a class="tc" :href="replay(3735)">62:15</a></p>
        <figure><img src="../assets/plots/derivative-join.svg" alt="二次函数与对数函数在点一零接合，共用一条斜率为二分之一的切线"><figcaption>蓝色左段和绿色右段在 <MathFormula tex="(1,0)" /> 汇合，红色虚线 <MathFormula tex="y=\frac{x-1}2" /> 同时给出两侧的切线方向。</figcaption></figure>
      </template>
    </LessonExample>
  </section>
  <section id="geometry" data-group="导数的几何意义">
    <h2>切线与法线的方程</h2>
    <PurposeCard ask="知道变化率以后，怎样写出切线？">导数给出斜率，函数值给出切点，合起来就能写出切线方程。法线与它垂直，也随之确定。</PurposeCard>
    <p>设 <MathFormula tex="y=f(x)" /> 在 <MathFormula tex="x_0" /> 可导，切点是 <MathFormula tex="M(x_0,y_0)" />，其中 <MathFormula tex="y_0=f(x_0)" />。切线经过该点，斜率为 <MathFormula tex="f'(x_0)" />。把这两个条件写成点斜式，得到 <a class="tc" :href="replay(3750)">62:30</a></p>
    <MathFormula display tex="y-y_0=f'(x_0)(x-x_0)." />
    <p>过切点且垂直于切线的直线叫作<strong>法线</strong>。若 <MathFormula tex="f'(x_0)\ne0" />，两条直线的斜率互为负倒数，法线方程为</p>
    <MathFormula display tex="y-y_0=-\frac{1}{f'(x_0)}(x-x_0)." />
    <p>若 <MathFormula tex="f'(x_0)=0" />，切线水平，法线竖直，直接写 <MathFormula tex="x=x_0" />。</p>
    <LessonExample label="例 10 · 给出曲线上的切点">
      <p>求曲线 <MathFormula tex="y=\ln x" /> 在点 <MathFormula tex="(e,1)" /> 处的切线方程和法线方程。 <a class="tc" :href="replay(3845)">64:05</a></p>
      <template #solution>
        <p>由例 8，<MathFormula tex="y'=\frac1x" />。代入切点的横坐标，切线斜率为 <MathFormula tex="\frac1e" />，法线斜率为 <MathFormula tex="-e" />。 <a class="tc" :href="replay(3890)">64:50</a></p>
        <MathFormula display tex="\begin{aligned}\text{切线}\quad y-1&=\frac1e(x-e),\\y&=\frac xe,\\[5pt]\text{法线}\quad y-1&=-e(x-e),\\y&=-ex+e^2+1.\end{aligned}" />
        <figure><img src="../assets/plots/derivative-normal.svg" alt="自然对数曲线在点 e 逗号一处，切线和法线相互垂直"><figcaption>从切点沿红色虚线向左延长，切线经过原点。绿色点线是法线，斜率与切线斜率的乘积为 <MathFormula tex="-1" />。 <a class="tc" :href="replay(3960)">66:00</a></figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 11 · 给出曲线外的一点">
      <p>求过点 <MathFormula tex="(1,0)" /> 且与曲线 <MathFormula tex="y=x^2" /> 相切的所有直线的方程。 <a class="tc" :href="replay(3977)">66:17</a></p>
      <template #solution>
        <p>当 <MathFormula tex="x=1" /> 时，曲线上对应的是 <MathFormula tex="(1,1)" />。给定的 <MathFormula tex="(1,0)" /> 只在切线上，不能直接当作切点。设切点为 <MathFormula tex="(x_0,x_0^2)" />，由 <MathFormula tex="y'=2x" /> 得 <a class="tc" :href="replay(4130)">68:50</a></p>
        <MathFormula display tex="y-x_0^2=2x_0(x-x_0)." />
        <p>代入已知点 <MathFormula tex="(1,0)" />，得到</p>
        <MathFormula display tex="\begin{aligned}&-x_0^2=2x_0(1-x_0)\\\iff{}&x_0(x_0-2)=0.\end{aligned}" />
        <p>分别取 <MathFormula tex="x_0=0" /> 和 <MathFormula tex="x_0=2" />，得到两条切线 <MathFormula tex="y=0" /> 与 <MathFormula tex="y=4x-4" />。如果直接除以 <MathFormula tex="x_0" />，会丢掉水平切线。 <a class="tc" :href="replay(4230)">70:30</a></p>
        <figure><img src="../assets/plots/derivative-external.svg" alt="抛物线外的点一零引出两条切线，切点分别为原点和点二四"><figcaption>从 <MathFormula tex="(1,0)" /> 出发，沿红色虚线向左找到 <MathFormula tex="(0,0)" />，沿绿色虚线向右上找到 <MathFormula tex="(2,4)" />。两个切点都在蓝色抛物线上。</figcaption></figure>
      </template>
    </LessonExample>
  </section>
  <section id="special-lines" data-group="导数的几何意义">
    <h2>竖直切线与水平切线</h2>
    <LessonExample label="板书回看 · 原点处的两种特殊方向">
      <p>分别求 <MathFormula tex="y=\sqrt[3]{x}" /> 和 <MathFormula tex="y=x^2" /> 在原点处的切线与法线，说明能否直接用斜率的负倒数。 <a class="tc" :href="replay(4265)">71:05</a> <a class="tc" :href="replay(4520)">75:20</a></p>
      <template #solution>
        <p>例 3 的差商 <MathFormula tex="\frac1{\sqrt[3]{h^2}}\to+\infty" />，割线趋向竖直方向，所以立方根曲线的切线是 <MathFormula tex="x=0" />，法线是 <MathFormula tex="y=0" />。 <a class="tc" :href="replay(4490)">74:50</a></p>
        <p>抛物线的导函数为 <MathFormula tex="2x" />，原点处导数为零，所以切线是 <MathFormula tex="y=0" />，法线是 <MathFormula tex="x=0" />。这两种情形都有一条竖直线，不能直接套用负倒数公式。</p>
        <div class="pair">
          <figure><img src="../assets/plots/derivative-vertical.svg" alt="立方根曲线在原点的切线竖直"><figcaption>立方根曲线沿纵轴方向穿过原点，红色虚线是切线。</figcaption></figure>
          <figure><img src="../assets/plots/derivative-horizontal.svg" alt="抛物线在原点的切线水平，法线竖直"><figcaption>抛物线在最低点与横轴相切，绿色竖直点线是法线。</figcaption></figure>
        </div>
      </template>
    </LessonExample>
  </section>
  <section id="continuity" data-group="可导与连续">
    <h2>定理 2 · 可导必连续</h2>
    <PurposeCard ask="可导和连续，哪个要求更高？">可导更高。证明了可导就自动得到连续。反过来，发现函数不连续，就能立刻断定它不可导。</PurposeCard>
    <div class="theorem">
      <h3>可导是连续的充分条件</h3>
      <p>若函数 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处可导，则 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处必连续。因此，若该点不连续，就可以直接断定该点不可导。 <a class="tc" :href="replay(4570)">76:10</a></p>
    </div>
    <p><strong>证明。</strong>要证连续，只需说明 <MathFormula tex="\Delta x\to0" /> 时 <MathFormula tex="\Delta y\to0" />。对 <MathFormula tex="\Delta x\ne0" />，把增量写成差商乘以自变量的增量。 <a class="tc" :href="replay(4650)">77:30</a></p>
    <MathFormula display tex="\Delta y=\frac{\Delta y}{\Delta x}\cdot\Delta x." />
    <p>可导保证第一个因子有有限极限。用乘积极限法则得到</p>
    <MathFormula display tex="\lim_{\Delta x\to0}\Delta y=f'(x_0)\cdot0=0." />
    <p>由连续的增量定义，<MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 处连续。 <a class="tc" :href="replay(4675)">77:55</a></p>
    <p><strong>逆命题不成立。</strong>连续只要求输出增量趋于零。可导还要求它与输入增量的比值趋于同一个有限数。 <a class="tc" :href="replay(4700)">78:20</a></p>
    <figure><img src="../assets/plots/derivative-corner.svg" alt="绝对值函数在原点连续，但两侧方向不同"><figcaption>再看 <MathFormula tex="y=|x|" />。两侧函数值都趋于 <MathFormula tex="0=f(0)" />，但左导数为 <MathFormula tex="-1" />，右导数为 <MathFormula tex="1" />。定理 1 说明它在原点不可导。</figcaption></figure>
  </section>
  <section id="speed" data-group="程序应用">
    <h2>程序应用 · 从位置记录估算瞬时速度</h2>
    <LessonExample label="程序题 · 小车在换段时是否突然变速">
      <p>一辆小车的位置以米为单位，时间 <MathFormula tex="t" /> 以秒为单位。程序在 <MathFormula tex="t=2" /> 秒时切换运动公式，已知</p>
      <MathFormula display tex="s(t)=\begin{cases}t^2,&0\le t\le2,\\4+3(t-2),&t>2.\end{cases}" />
      <p>用 Python 分别估算切换时刻的左、右速度，再用定义判断这一刻的瞬时速度是否存在。若只取前后两个对称时刻计算平均速度，会遗漏什么？</p>
      <template #solution>
        <p>取 <MathFormula tex="h>0" />，分别计算切换前、后的平均速度。前段用终点位置减去起点位置，这样时间差也是正的。</p>
        <pre><code>def s(t):
    return t**2 if t &lt;= 2 else 4 + 3 * (t - 2)

for h in (0.1, 0.01, 0.001):
    left = (s(2) - s(2 - h)) / h
    right = (s(2 + h) - s(2)) / h
    central = (s(2 + h) - s(2 - h)) / (2 * h)
    print(h, round(left, 4), round(right, 4), round(central, 4))</code></pre>
        <p>程序的后三列分别是左侧、右侧和跨越切换点的平均速度。用公式核对，</p>
        <MathFormula display tex="\begin{aligned}\frac{4-(2-h)^2}h&=4-h\to4,\\[4pt]\frac{4+3h-4}h&=3.\end{aligned}" />
        <p>小车位置连续，但由定理 1，速度在切换点没有唯一值。对称差商是两侧平均速度的算术平均值，趋于 <MathFormula tex="\frac{4+3}2=3.5" />。只看这个数就会漏掉突然变速。例 1 以可导为前提，不能倒过来仅凭对称差商收敛判断可导。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.derivatives figure:not(.secant){width:min(100%,280px);margin:1em 0}
.derivatives figure.interval{width:min(100%,340px)}
.derivatives img,.interval svg{display:block;width:100%;height:auto}
.derivatives figcaption{font-size:14px;line-height:1.65;color:var(--muted);margin-top:6px}
.pair{display:flex;gap:18px;flex-wrap:wrap}
.pair figure{flex:0 1 280px}
.derivatives pre{max-width:100%}
@media(max-width:480px){
  .derivatives .lesson-example,.derivatives .definition,.derivatives .theorem{padding-inline:10px}
  .derivatives :deep(.solution-body){padding-inline:8px}
  .derivatives :deep(.display-formula){font-size:15px}
}
</style>
