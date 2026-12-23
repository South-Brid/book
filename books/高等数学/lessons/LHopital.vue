<script setup>
import PurposeCard from './PurposeCard.vue'
import QuotientComparison from './QuotientComparison.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=17&t=' + seconds
</script>

<template>
<article class="lesson-body lhopital">
  <section id="forms" data-group="识别未定式">
    <h2>分子、分母都趋于零，商会怎样？</h2>
    <p>当分母的极限为零时，商的极限法则不能直接使用。若分子也趋于零，只看两个极限就无法确定比值。分子、分母的绝对值都趋于无穷大时，也会遇到这个问题。 <a class="tc" :href="replay(45)">00:45</a></p>
    <p>把这两类形式记作 <MathFormula tex="\frac00" /> 型和 <MathFormula tex="\frac{\infty}{\infty}" /> 型，统称<strong>未定式</strong>（也叫不定式）。这些记号描述趋近过程，不能当作普通分数运算。 <a class="tc" :href="replay(164)">02:44</a></p>
    <LessonExample label="板书例 · 同一种形式的三个商">
      <p>当 <MathFormula tex="x\to0" /> 时，分别求下面三个商的极限。它们的分子和分母都趋于零，结果是否相同？ <a class="tc" :href="replay(216)">03:36</a></p>
      <MathFormula display tex="\frac{2x}{3x},\qquad\frac{x^2}{2x},\qquad\frac{x}{x^2}." />
      <template #solution>
        <p>在 <MathFormula tex="x\ne0" /> 时约去公因子，依次得到</p>
        <MathFormula display tex="\frac{2x}{3x}=\frac23,\qquad\frac{x^2}{2x}=\frac x2\to0." />
        <p>第三个商是 <MathFormula tex="\frac1x" />。当 <MathFormula tex="x\to0^+" /> 时趋于 <MathFormula tex="+\infty" />，当 <MathFormula tex="x\to0^-" /> 时趋于 <MathFormula tex="-\infty" />。它的绝对值趋于无穷大，双侧没有统一的带符号极限。</p>
        <p>同样是零比零，商可以趋于非零常数、趋于零，也可能没有有限极限。关键在于分子和分母各自趋零的快慢。</p>
      </template>
    </LessonExample>
  </section>

  <section id="zero-rule" data-group="零比零型">
    <h2>定理 1 · 洛必达法则Ⅰ</h2>
    <PurposeCard ask="分子和分母都趋于零，又约不掉，怎么办？">函数值都变成零，看不出大小，就改为比较它们变化的快慢。分别求导后再求比值的极限。</PurposeCard>
    <div class="theorem">
      <h3>零比零型的三个条件</h3>
      <p>考察 <MathFormula tex="x\to a" /> 时的商 <MathFormula tex="\frac{f(x)}{F(x)}" />。 <a class="tc" :href="replay(244)">04:04</a></p>
      <ol>
        <li>分子与分母同时趋于零，即 <MathFormula tex="\lim_{x\to a} f(x)=\lim_{x\to a} F(x)=0" />。</li>
        <li>在 <MathFormula tex="a" /> 的某个去心邻域内，<MathFormula tex="f,F" /> 都可导，且 <MathFormula tex="F'(x)\ne0" />。 <a class="tc" :href="replay(297)">04:57</a></li>
        <li>导数之比有极限 <MathFormula tex="\lim_{x\to a}\frac{f'(x)}{F'(x)}=A" />，这里 <MathFormula tex="A" /> 可以是有限实数，也可以是 <MathFormula tex="+\infty" /> 或 <MathFormula tex="-\infty" />。 <a class="tc" :href="replay(366)">06:06</a></li>
      </ol>
      <p>则原来商的极限也为 <MathFormula tex="A" />。</p>
      <MathFormula display tex="\lim_{x\to a}\frac{f(x)}{F(x)}=\lim_{x\to a}\frac{f'(x)}{F'(x)}=A." />
    </div>
    <p><strong>为什么能分别求导？</strong>把两个函数在 <MathFormula tex="a" /> 处的值都补成零，它们在该点就连续了。取附近任意 <MathFormula tex="x\ne a" />，在以 <MathFormula tex="a,x" /> 为端点的闭区间上用<RouterLink to="/books/advanced-mathematics/mean-value-theorems#cauchy">第十六课的柯西中值定理</RouterLink>，存在两点之间的 <MathFormula tex="\xi" /> 使</p>
    <MathFormula display tex="\frac{f(x)}{F(x)}=\frac{f(x)-f(a)}{F(x)-F(a)}=\frac{f'(\xi)}{F'(\xi)}." />
    <p>若 <MathFormula tex="F(x)=F(a)" />，罗尔定理会给出一个导数为零的内点，与条件二矛盾，所以这里可以相除。又因为 <MathFormula tex="0<|\xi-a|<|x-a|" />，当 <MathFormula tex="x\to a" /> 时也有 <MathFormula tex="\xi\to a" />。条件三于是把右端的极限传给了左端。</p>
    <p><strong>分清两种操作。</strong>洛必达法则比较两个商的极限。若题目要求对整个商求导，才使用下面的商法则。 <a class="tc" :href="replay(420)">07:00</a></p>
    <MathFormula display tex="\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}." />
    <p>实际计算时可以先在草稿中试算导数之比。确认它有极限或趋于确定方向的无穷大之后，再写两个极限相等。</p>
  </section>

  <section id="first-uses" data-group="零比零型">
    <h2>例 1、2 · 求导后重新判断</h2>
    <LessonExample label="例 1 · 对数的内层是平方">
      <p>用洛必达法则求下列极限。 <a class="tc" :href="replay(446)">07:26</a></p>
      <MathFormula display tex="\lim_{x\to0}\frac{\ln(1+x^2)}{x^2}." />
      <template #solution>
        <p>分子、分母都趋于零。分母的导数为 <MathFormula tex="2x" />，在去心邻域内非零。分子用链式法则求导。由定理 1， <a class="tc" :href="replay(508)">08:28</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{\ln(1+x^2)}{x^2}\\[3pt]={}&\lim_{x\to0}\frac{\frac{2x}{1+x^2}}{2x}\\[3pt]={}&\lim_{x\to0}\frac1{1+x^2}=1.\end{aligned}" />
        <p>只在 <MathFormula tex="x\ne0" /> 时约去 <MathFormula tex="2x" />，不会改变极限。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 两个指数函数相加">
      <p>求下列极限，并说明第一次分别求导后能否继续使用定理 1。 <a class="tc" :href="replay(530)">08:50</a></p>
      <MathFormula display tex="\lim_{x\to0}\frac{e^x+e^{-x}-2}{x^2}." />
      <template #solution>
        <p>原式为零比零型。第一次求导时 <MathFormula tex="(e^{-x})'=-e^{-x}" />，新分子为 <MathFormula tex="e^x-e^{-x}" />，新分母为 <MathFormula tex="2x" />，两者仍都趋于零。 <a class="tc" :href="replay(593)">09:53</a></p>
        <p>新分母的导数恒为 <MathFormula tex="2" />，第二次满足定理 1 的条件。 <a class="tc" :href="replay(625)">10:25</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{e^x+e^{-x}-2}{x^2}\\[3pt]={}&\lim_{x\to0}\frac{e^x-e^{-x}}{2x}\\[3pt]={}&\lim_{x\to0}\frac{e^x+e^{-x}}2=1.\end{aligned}" />
      </template>
    </LessonExample>
    <p><strong>换趋近方式。</strong>对单侧极限，只需在对应一侧检查条件。对 <MathFormula tex="x\to+\infty" /> 或 <MathFormula tex="x\to-\infty" />，在足够远的相应区间内检查。每次重新用法则，都要检查当前的商。 <a class="tc" :href="replay(665)">11:05</a> <a class="tc" :href="replay(718)">11:58</a></p>
  </section>

  <section id="stop" data-group="零比零型">
    <h2>例 3 · 什么时候停止求导</h2>
    <LessonExample label="例 3 · 两个三次多项式">
      <p>求下列极限，用因式分解核对，并判断能否连续使用三次洛必达法则。 <a class="tc" :href="replay(769)">12:49</a></p>
      <MathFormula display tex="\lim_{x\to1}\frac{x^3-3x+2}{x^3-x^2-x+1}." />
      <template #solution>
        <p>原分子、分母代入 <MathFormula tex="1" /> 都得零。分母的导数 <MathFormula tex="3x^2-2x-1=(3x+1)(x-1)" /> 在 <MathFormula tex="1" /> 的充分小去心邻域内非零。第一次求导后仍为零比零型，且 <MathFormula tex="6x-2" /> 在附近非零。 <a class="tc" :href="replay(845)">14:05</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to1}\frac{x^3-3x+2}{x^3-x^2-x+1}\\[3pt]={}&\lim_{x\to1}\frac{3x^2-3}{3x^2-2x-1}\\[3pt]={}&\lim_{x\to1}\frac{6x}{6x-2}=\frac64=\frac32.\end{aligned}" />
        <p><strong>到这里就停。</strong>分母的极限已经是 <MathFormula tex="4" />，直接代入即可。再求一次导会得到 <MathFormula tex="\frac66=1" />，这一步没有定理依据。 <a class="tc" :href="replay(898)">14:58</a></p>
        <p><strong>另解。</strong>分子和分母都能提出 <MathFormula tex="(x-1)^2" />。在 <MathFormula tex="x\ne1" /> 时约去它。 <a class="tc" :href="replay(1050)">17:30</a></p>
        <MathFormula display tex="\frac{(x-1)^2(x+2)}{(x-1)^2(x+1)}=\frac{x+2}{x+1}\to\frac32." />
      </template>
    </LessonExample>
  </section>

  <section id="roots" data-group="零比零型">
    <h2>例 4、5 · 根式与无穷远处的零比零</h2>
    <LessonExample label="例 4 · 平方根与立方根">
      <p>求下列极限，并尝试用等价无穷小和立方和公式重算。 <a class="tc" :href="replay(1081)">18:01</a></p>
      <MathFormula display tex="\lim_{x\to-8}\frac{\sqrt{1-x}-3}{2+\sqrt[3]{x}}." />
      <template #solution>
        <p>在 <MathFormula tex="x=-8" /> 处，分子为 <MathFormula tex="3-3" />，分母为 <MathFormula tex="2-2" />。附近的立方根可导且导数非零，由定理 1 得 <a class="tc" :href="replay(1130)">18:50</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to-8}\frac{-\frac1{2\sqrt{1-x}}}{\frac1{3\sqrt[3]{x^2}}}\\[3pt]={}&\frac{-\frac16}{\frac1{12}}=-2.\end{aligned}" />
        <p><strong>另解。</strong>先找出真正趋于零的量 <MathFormula tex="x+8" />。用 <MathFormula tex="\sqrt{1+u}-1\sim\frac u2" /> 得 <a class="tc" :href="replay(1350)">22:30</a> <a class="tc" :href="replay(1410)">23:30</a></p>
        <MathFormula display tex="\begin{aligned}\sqrt{1-x}-3&=3\left(\sqrt{1-\frac{x+8}9}-1\right)\\[3pt]&\sim-\frac{x+8}6.\end{aligned}" />
        <p>令 <MathFormula tex="t=\sqrt[3]x" />，用 <MathFormula tex="x+8=t^3+2^3" /> 约去分母。 <a class="tc" :href="replay(1497)">24:57</a></p>
        <MathFormula display tex="-\frac16\lim_{t\to-2}(t^2-2t+4)=-2." />
      </template>
    </LessonExample>
    <LessonExample label="例 5 · 对数与反余切">
      <p>反余切的主值取在 <MathFormula tex="(0,\pi)" /> 内，求下列极限。 <a class="tc" :href="replay(1513)">25:13</a></p>
      <MathFormula display tex="\lim_{x\to+\infty}\frac{\ln(1+\frac1x)}{\operatorname{arccot}x}." />
      <template #solution>
        <p>虽然自变量趋向正无穷，分子、分母却都趋于零。分别求导，两个负号抵消，分母的导数在正半轴不为零。 <a class="tc" :href="replay(1566)">26:06</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to+\infty}\frac{-\frac1{x(x+1)}}{-\frac1{1+x^2}}\\[3pt]={}&\lim_{x\to+\infty}\frac{1+x^2}{x^2+x}=1.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="simplify" data-group="零比零型">
    <h2>例 6 · 先化简，再选方法</h2>
    <p>如果导数之比振荡，没有极限也不趋于无穷大，条件三就不成立。此时无法从该比值判断原极限，仍可尝试约分、等价替换或夹逼。 <a class="tc" :href="replay(1590)">26:30</a> <a class="tc" :href="replay(1645)">27:25</a></p>
    <p>回看定理 1 的证明，中值点随自变量一起趋近目标点。只有导数之比在该过程中有确定的极限，才能据此确定原商的极限。 <a class="tc" :href="replay(1615)">26:55</a></p>
    <LessonExample label="例 6 · 正切与自变量相减">
      <p>求下列极限，说明等价无穷小可以用在哪一步。 <a class="tc" :href="replay(1700)">28:20</a></p>
      <MathFormula display tex="\lim_{x\to0}\frac{\tan x-x}{x\sin(x^2)}." />
      <template #solution>
        <p>分母中的 <MathFormula tex="\sin(x^2)" /> 是乘法因子，可换成 <MathFormula tex="x^2" />。分子中 <MathFormula tex="\tan x" /> 的一次项恰好被减掉，直接换成 <MathFormula tex="x" /> 就丢掉了真正要比较的差。 <a class="tc" :href="replay(1760)">29:20</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{\tan x-x}{x^3}\\[3pt]={}&\lim_{x\to0}\frac{\sec^2 x-1}{3x^2}\\[3pt]={}&\frac13\lim_{x\to0}\left(\frac{\tan x}x\right)^2=\frac13.\end{aligned}" />
        <p>第一步对零比零型用定理 1，接着用 <MathFormula tex="\sec^2 x-1=\tan^2 x" /> 和 <MathFormula tex="\tan x\sim x" />。无需继续求导。 <a class="tc" :href="replay(1785)">29:45</a></p>
      </template>
    </LessonExample>
  </section>
  <section id="infinite-rule" data-group="无穷比无穷型">
    <h2>定理 2 · 洛必达法则Ⅱ</h2>
    <PurposeCard ask="分子和分母都趋于无穷大，谁增长得更快？">比较两者导数的比。对数、幂函数、指数函数的增长速度就是这样排出来的。</PurposeCard>
    <div class="theorem">
      <h3>比较两个无穷大的增长速度</h3>
      <p>在同一趋近过程中，若 <MathFormula tex="|f(x)|\to+\infty" /> 且 <MathFormula tex="|F(x)|\to+\infty" />，并满足以下条件，就可以比较两个导数。 <a class="tc" :href="replay(1820)">30:20</a></p>
      <ol>
        <li>在所考察的去心邻域或足够远的区间内，两函数都可导，且 <MathFormula tex="F'(x)\ne0" />。</li>
        <li><MathFormula tex="\frac{f'(x)}{F'(x)}" /> 趋于有限值 <MathFormula tex="A" />，或者趋于 <MathFormula tex="+\infty" /> 或 <MathFormula tex="-\infty" />。</li>
      </ol>
      <p>原商与导数之比有相同的极限，即</p>
      <MathFormula display tex="\lim\frac{f(x)}{F(x)}=\lim\frac{f'(x)}{F'(x)}." />
    </div>
    <LessonExample label="例 7 · 二次多项式与指数函数">
      <p>求下列极限。 <a class="tc" :href="replay(1842)">30:42</a></p>
      <MathFormula display tex="\lim_{x\to+\infty}\frac{3x^2+2x}{e^x}." />
      <template #solution>
        <p>分子和分母都趋于正无穷。指数函数求导后仍为自身，始终为正。第一次求导后分子仍趋于正无穷，可以再用一次定理 2。 <a class="tc" :href="replay(1880)">31:20</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to+\infty}\frac{3x^2+2x}{e^x}\\[3pt]={}&\lim_{x\to+\infty}\frac{6x+2}{e^x}\\[3pt]={}&\lim_{x\to+\infty}\frac6{e^x}=0.\end{aligned}" />
        <p>最后的分子是常数，分母趋于正无穷，直接判断即可。</p>
      </template>
    </LessonExample>
  </section>

  <section id="failure" data-group="无穷比无穷型">
    <h2>法则不适用时，回到原式</h2>
    <LessonExample label="板书例 · 分子分母都含有振荡项">
      <p>求下列极限，并说明为什么直接比较导数之比不能解决这道题。 <a class="tc" :href="replay(1990)">33:10</a></p>
      <MathFormula display tex="\lim_{x\to+\infty}\frac{x+\sin x}{x-\sin x}." />
      <template #solution>
        <p>分子、分母都趋于正无穷。试算导数之比，在分母非零处有 <a class="tc" :href="replay(2100)">35:00</a></p>
        <MathFormula display tex="\frac{1+\cos x}{1-\cos x}=-1+\frac2{1-\cos x}." />
        <p>当 <MathFormula tex="x=2k\pi" /> 时分母为零，这些点可以任意大。即使避开它们，取 <MathFormula tex="x=(2k+1)\pi" /> 和 <MathFormula tex="x=2k\pi+\frac\pi2" />，比值也分别为 <MathFormula tex="0" /> 和 <MathFormula tex="1" />。因此既不满足分母导数非零的条件，也没有可用的导数比极限。</p>
        <p>回到原式，上下同除以 <MathFormula tex="x" />。由 <MathFormula tex="\left|\frac{\sin x}x\right|\le\frac1x\to0" />，得 <a class="tc" :href="replay(2160)">36:00</a> <a class="tc" :href="replay(2220)">37:00</a></p>
        <MathFormula display tex="\lim_{x\to+\infty}\frac{1+\frac{\sin x}x}{1-\frac{\sin x}x}=\frac{1+0}{1-0}=1." />
      </template>
    </LessonExample>
    <LessonExample label="回看例 1 · 换用等价无穷小">
      <p>重新计算 <MathFormula tex="\lim_{x\to0}\frac{\ln(1+x^2)}{x^2}" />，这一次只用等价无穷小。 <a class="tc" :href="replay(2310)">38:30</a></p>
      <template #solution>
        <p>令 <MathFormula tex="u=x^2\to0" />。由 <MathFormula tex="\ln(1+u)\sim u" />，整个分子与 <MathFormula tex="x^2" /> 等价，故</p>
        <MathFormula display tex="\lim_{x\to0}\frac{\ln(1+x^2)}{x^2}=\lim_{x\to0}\frac{x^2}{x^2}=1." />
      </template>
    </LessonExample>
  </section>

  <section id="growth" data-group="无穷比无穷型">
    <h2>例 8、9 · 对数、幂与指数的增长速度</h2>
    <LessonExample label="例 8 · 对数与立方根">
      <p>求下列极限，再把分母换成 <MathFormula tex="x^\alpha" />，其中 <MathFormula tex="\alpha>0" /> 为固定常数，判断结论是否改变。 <a class="tc" :href="replay(2340)">39:00</a></p>
      <MathFormula display tex="\lim_{x\to+\infty}\frac{\ln x}{\sqrt[3]x}." />
      <template #solution>
        <p>这是无穷比无穷型。在正半轴分母导数为正，用定理 2 得 <a class="tc" :href="replay(2400)">40:00</a></p>
        <MathFormula display tex="\lim_{x\to+\infty}\frac{\frac1x}{\frac1{3\sqrt[3]{x^2}}}=\lim_{x\to+\infty}\frac3{\sqrt[3]x}=0." />
        <p>对任意固定的正指数，同样有 <a class="tc" :href="replay(2445)">40:45</a></p>
        <MathFormula display tex="\begin{aligned}\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}&=\lim_{x\to+\infty}\frac{\frac1x}{\alpha x^{\alpha-1}}\\[3pt]&=\lim_{x\to+\infty}\frac1{\alpha x^\alpha}=0.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 9 · 正整数次幂与指数函数">
      <p>设 <MathFormula tex="n" /> 为正整数，<MathFormula tex="\lambda>0" /> 为常数。先取 <MathFormula tex="n=3" />，再求一般情形的极限。 <a class="tc" :href="replay(2464)">41:04</a></p>
      <MathFormula display tex="\lim_{x\to+\infty}\frac{x^n}{e^{\lambda x}}." />
      <template #solution>
        <p>取 <MathFormula tex="n=3" /> 时，前三个商都为无穷比无穷型，分母每求导一次多出因子 <MathFormula tex="\lambda" />。以下各行均取 <MathFormula tex="x\to+\infty" />。 <a class="tc" :href="replay(2540)">42:20</a></p>
        <MathFormula display tex="\begin{aligned}\lim\frac{x^3}{e^{\lambda x}}&=\lim\frac{3x^2}{\lambda e^{\lambda x}}\\[3pt]&=\lim\frac{6x}{\lambda^2 e^{\lambda x}}\\[3pt]&=\lim\frac6{\lambda^3 e^{\lambda x}}=0.\end{aligned}" />
        <p>一般地，每次分子次数都减少一。使用定理 2 共 <MathFormula tex="n" /> 次，分子变成常数，分母仍趋于正无穷。 <a class="tc" :href="replay(2610)">43:30</a></p>
        <MathFormula display tex="\lim_{x\to+\infty}\frac{x^n}{e^{\lambda x}}=\lim_{x\to+\infty}\frac{n!}{\lambda^n e^{\lambda x}}=0." />
      </template>
    </LessonExample>
    <p><strong>怎样比较增长速度？</strong>若两个正函数的比值趋于零，分子的增长比分母慢。对任意固定的 <MathFormula tex="\alpha,\lambda>0" />，取整数 <MathFormula tex="n>\alpha" />。当 <MathFormula tex="x\ge1" /> 时 <MathFormula tex="x^\alpha\le x^n" />，由例 9 和夹逼准则，指数函数也快过任意正实数次幂。 <a class="tc" :href="replay(2740)">45:40</a></p>
    <MathFormula display tex="\ln x=o(x^\alpha),\qquad x^\alpha=o(e^{\lambda x})\quad(x\to+\infty)." />
  </section>

  <section id="oscillation" data-group="无穷比无穷型">
    <h2>例 10 · 原商收敛，导数之比会怎样</h2>
    <LessonExample label="例 10 · 检验第三个条件">
      <p>验证下面的极限存在，说明为什么不能对原商直接用洛必达法则求出它。 <a class="tc" :href="replay(2760)">46:00</a></p>
      <MathFormula display tex="\lim_{x\to\infty}\frac{x+\sin x}{x}." />
      <template #solution>
        <p>分母导数恒为 <MathFormula tex="1" />，这次确实处处非零。但两个导数之比是 <MathFormula tex="1+\cos x" />。当正整数 <MathFormula tex="k" /> 趋于无穷时， <a class="tc" :href="replay(2845)">47:25</a></p>
        <MathFormula display tex="\begin{aligned}x=2k\pi&\Rightarrow 1+\cos x=2,\\x=(2k+1)\pi&\Rightarrow 1+\cos x=0.\end{aligned}" />
        <p>导数之比一直振荡，不能套用定理 2。原商则可以直接拆开。 <a class="tc" :href="replay(2900)">48:20</a></p>
        <MathFormula display tex="\begin{aligned}\frac{x+\sin x}{x}&=1+\frac{\sin x}x,\\[4pt]\left|\frac{\sin x}x\right|&\le\frac1{|x|}.\end{aligned}" />
        <p>因此无论从正无穷还是负无穷考察，原商都趋于 <MathFormula tex="1" />。下面的补充图解展示正半轴的情形。</p>
        <QuotientComparison />
        <p>这道题也说明洛必达法则的逆命题不成立。原商有极限，推不出导数之比有极限。</p>
      </template>
    </LessonExample>
  </section>
  <section id="product" data-group="其他未定式">
    <h2>例 11 · 把乘积改写成商</h2>
    <PurposeCard ask="一个因子趋于零，另一个趋于无穷，乘积是多少？">法则只能处理商，所以先把其中一个因子移到分母，变成能用法则的形式。</PurposeCard>
    <p>当 <MathFormula tex="f\to0" />、<MathFormula tex="|g|\to+\infty" /> 时，乘积属于 <MathFormula tex="0\cdot\infty" /> 型。在倒数有定义的范围内，可以任选一种写法。 <a class="tc" :href="replay(2925)">48:45</a></p>
    <MathFormula display tex="fg=\frac{f}{\frac1g}\quad\text{或}\quad fg=\frac{g}{\frac1f}." />
    <p>第一种变成零比零型，第二种变成无穷比无穷型。通常优先把幂函数移到分母，让求导后的式子容易约分。</p>
    <LessonExample label="例 11 · 幂乘对数">
      <p>求 <MathFormula tex="\displaystyle\lim_{x\to0^+}x^2\ln x" />。 <a class="tc" :href="replay(3020)">50:20</a></p>
      <template #solution>
        <p>从右侧趋于零时，<MathFormula tex="\ln x\to-\infty" />。把 <MathFormula tex="x^2" /> 移到分母写成 <MathFormula tex="x^{-2}" />，分母导数 <MathFormula tex="-2x^{-3}" /> 在正半轴非零。由定理 2 得 <a class="tc" :href="replay(3080)">51:20</a></p>
        <MathFormula display tex="\begin{aligned}\lim_{x\to0^+}x^2\ln x&=\lim_{x\to0^+}\frac{\ln x}{x^{-2}}\\[3pt]&=\lim_{x\to0^+}\frac{\frac1x}{-\frac2{x^3}}\\[3pt]&=\lim_{x\to0^+}\left(-\frac{x^2}2\right)=0.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="difference" data-group="其他未定式">
    <h2>例 12、13 · 两个无穷大相减</h2>
    <PurposeCard ask="两个无穷大相减，结果是零吗？">不一定。先通分或有理化，把差变成一个商，才能看清抵消后还剩什么。</PurposeCard>
    <p>两个同号无穷大相减，或者两个异号无穷大相加，可能发生抵消。先把它们放在同一个分数中，保留相减后的差，再检查商的形式。 <a class="tc" :href="replay(3140)">52:20</a></p>
    <MathFormula display tex="f\pm g=\frac{\frac1g\pm\frac1f}{\frac1f\cdot\frac1g}." />
    <p>当两个函数的绝对值都趋于无穷大时，上式分子、分母均趋于零。具体计算通常直接通分更短。</p>
    <LessonExample label="例 12 · 两个倒数的差">
      <p>求下列极限。 <a class="tc" :href="replay(3168)">52:48</a></p>
      <MathFormula display tex="\lim_{x\to0}\left(\frac1x-\frac1{e^x-1}\right)." />
      <template #solution>
        <p>两个倒数各自都没有有限极限，不能先把极限拆开。通分得 <a class="tc" :href="replay(3310)">55:10</a></p>
        <MathFormula display tex="\frac1x-\frac1{e^x-1}=\frac{e^x-1-x}{x(e^x-1)}." />
        <p>分母中的因子 <MathFormula tex="e^x-1\sim x" />，可把分母整体换成 <MathFormula tex="x^2" />。分子里的 <MathFormula tex="e^x-1" /> 与 <MathFormula tex="x" /> 正在相减，要保留差值。 <a class="tc" :href="replay(3370)">56:10</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0}\frac{e^x-1-x}{x^2}\\[3pt]={}&\lim_{x\to0}\frac{e^x-1}{2x}=\frac12.\end{aligned}" />
        <p>第一步用了定理 1，最后再用一次 <MathFormula tex="e^x-1\sim x" />。 <a class="tc" :href="replay(3388)">56:28</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 13 · 正割与正切的差">
      <p>求 <MathFormula tex="\displaystyle\lim_{x\to\frac\pi2}(\sec x-\tan x)" />。 <a class="tc" :href="replay(3403)">56:43</a></p>
      <template #solution>
        <p>两项分别写成正弦、余弦的商，分母相同。 <a class="tc" :href="replay(3430)">57:10</a></p>
        <MathFormula display tex="\sec x-\tan x=\frac1{\cos x}-\frac{\sin x}{\cos x}=\frac{1-\sin x}{\cos x}." />
        <p>此时是零比零型，分母的导数 <MathFormula tex="-\sin x" /> 在目标点附近非零。由定理 1， <a class="tc" :href="replay(3490)">58:10</a></p>
        <MathFormula display tex="\lim_{x\to\frac\pi2}\frac{1-\sin x}{\cos x}=\lim_{x\to\frac\pi2}\frac{-\cos x}{-\sin x}=0." />
      </template>
    </LessonExample>
  </section>

  <section id="powers" data-group="幂指式">
    <h2>例 14 · 用对数把指数移下来</h2>
    <PurposeCard ask="底数和指数同时变化的未定式，怎样处理？">取对数，把指数变成乘积，再化成商。求出的是对数的极限，最后要还原。</PurposeCard>
    <p>幂指式常见的三种未定式是 <MathFormula tex="0^0" />、<MathFormula tex="1^\infty" /> 和 <MathFormula tex="\infty^0" />。在底数 <MathFormula tex="u>0" /> 的范围内，利用恒等式 <a class="tc" :href="replay(3522)">58:42</a> <a class="tc" :href="replay(3550)">59:10</a></p>
    <MathFormula display tex="u^v=e^{v\ln u}." />
    <p>先求 <MathFormula tex="v\ln u" /> 的极限。若它趋于有限值 <MathFormula tex="L" />，则由指数函数的连续性，原式趋于 <MathFormula tex="e^L" />。若它趋于 <MathFormula tex="-\infty" /> 或 <MathFormula tex="+\infty" />，原式分别趋于 <MathFormula tex="0" /> 或 <MathFormula tex="+\infty" />。</p>
    <LessonExample label="例 14 · 底数与指数都趋于零">
      <p>求 <MathFormula tex="\displaystyle\lim_{x\to0^+}x^{\sin x}" />。 <a class="tc" :href="replay(3590)">59:50</a></p>
      <template #solution>
        <p>写成 <MathFormula tex="e^{\sin x\ln x}" />。由于 <MathFormula tex="\sin x\sim x" />，可以先在乘积中把它替换为 <MathFormula tex="x" />。 <a class="tc" :href="replay(3645)">60:45</a></p>
        <MathFormula display tex="\begin{aligned}\lim_{x\to0^+}x\ln x&=\lim_{x\to0^+}\frac{\ln x}{\frac1x}\\[3pt]&=\lim_{x\to0^+}\frac{\frac1x}{-\frac1{x^2}}\\[3pt]&=\lim_{x\to0^+}(-x)=0.\end{aligned}" />
        <p>中间的无穷比无穷型用了定理 2。因此 <MathFormula tex="\sin x\ln x\to0" />，原式趋于 <MathFormula tex="e^0=1" />。 <a class="tc" :href="replay(3704)">61:44</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 自身作指数">
      <p>求 <MathFormula tex="\displaystyle\lim_{x\to0^+}x^x" />。 <a class="tc" :href="replay(3735)">62:15</a></p>
      <template #solution>
        <p>用同一个指数极限 <MathFormula tex="x\ln x\to0" />，得到 <MathFormula tex="\lim_{x\to0^+}e^{x\ln x}=1" />。这只说明该趋近过程的结果，其他 <MathFormula tex="0^0" /> 型极限仍要单独判断。 <a class="tc" :href="replay(3780)">63:00</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="one-power" data-group="幂指式">
    <h2>例 15 · 重要极限与趋近方向</h2>
    <LessonExample label="例 15 · 一加增量的变指数幂">
      <p>求下列极限，分别使用第二重要极限和取对数的方法。 <a class="tc" :href="replay(3820)">63:40</a></p>
      <MathFormula display tex="\lim_{x\to0}(1+x)^{\frac1{\sin x}}." />
      <template #solution>
        <p><strong>配成重要极限。</strong>把增量和它的倒数配在一起。 <a class="tc" :href="replay(3870)">64:30</a></p>
        <MathFormula display tex="(1+x)^{\frac1{\sin x}}=\left[(1+x)^{\frac1x}\right]^{\frac{x}{\sin x}}." />
        <p>方括号内趋于 <MathFormula tex="e" />，外层指数趋于 <MathFormula tex="1" />，所以原式趋于 <MathFormula tex="e" />。</p>
        <p><strong>取对数。</strong>底数在零点附近为正。原式的自然对数为 <MathFormula tex="\frac{\ln(1+x)}{\sin x}" />，由 <MathFormula tex="\ln(1+x)\sim x" /> 和 <MathFormula tex="\sin x\sim x" /> 知其极限为 <MathFormula tex="1" />。还原后得到 <MathFormula tex="e^1=e" />。 <a class="tc" :href="replay(3895)">64:55</a></p>
      </template>
    </LessonExample>
    <LessonExample label="板书对照 · 相同的式子换一个趋近过程">
      <p>分别求下面四个极限。在哪些情形下能直接使用第二重要极限？ <a class="tc" :href="replay(3975)">66:15</a> <a class="tc" :href="replay(4005)">66:45</a></p>
      <MathFormula display tex="\begin{aligned}&(1)\ \lim_{x\to0}(1+x)^{\frac1x},\\[3pt]&(2)\ \lim_{x\to\infty}\left(1+\frac1x\right)^x,\\[3pt]&(3)\ \lim_{x\to+\infty}(1+x)^{\frac1x},\\[3pt]&(4)\ \lim_{x\to0^+}\left(1+\frac1x\right)^x.\end{aligned}" />
      <template #solution>
        <p>前两式的底数都能写成 <MathFormula tex="1+u" />，其中 <MathFormula tex="u\to0" />，指数恰为 <MathFormula tex="\frac1u" />，所以都趋于 <MathFormula tex="e" />。</p>
        <p>第三式中 <MathFormula tex="x\to+\infty" />。取对数后得到无穷比无穷型，使用定理 2。 <a class="tc" :href="replay(4110)">68:30</a></p>
        <MathFormula display tex="\lim_{x\to+\infty}\frac{\ln(1+x)}x=\lim_{x\to+\infty}\frac1{1+x}=0." />
        <p>所以第三式趋于 <MathFormula tex="e^0=1" />。第四式令 <MathFormula tex="t=\frac1x" />，则 <MathFormula tex="t\to+\infty" />，原式变成 <MathFormula tex="(1+t)^{\frac1t}" />，由第三式知极限也是 <MathFormula tex="1" />。</p>
      </template>
    </LessonExample>
  </section>

  <section id="infinite-power" data-group="幂指式">
    <h2>例 16 · 无穷大的零次幂型</h2>
    <LessonExample label="例 16 · 对数作底数">
      <p>求下列极限。 <a class="tc" :href="replay(4135)">68:55</a></p>
      <MathFormula display tex="\lim_{x\to0^+}\left(\ln\frac1x\right)^x." />
      <template #solution>
        <p>当 <MathFormula tex="0<x<1" /> 时，底数 <MathFormula tex="\ln\frac1x" /> 为正。对整个幂取自然对数后还有一层对数。 <a class="tc" :href="replay(4180)">69:40</a></p>
        <MathFormula display tex="x\ln\left(\ln\frac1x\right)=\frac{\ln(-\ln x)}{\frac1x}." />
        <p>分子、分母都趋于正无穷。分子用链式法则求导，得到 <MathFormula tex="\frac{-\frac1x}{-\ln x}" />。由定理 2， <a class="tc" :href="replay(4220)">70:20</a></p>
        <MathFormula display tex="\begin{aligned}&\lim_{x\to0^+}\frac{\ln(-\ln x)}{\frac1x}\\[3pt]={}&\lim_{x\to0^+}\frac{\frac1{x\ln x}}{-\frac1{x^2}}\\[3pt]={}&\lim_{x\to0^+}\frac{x}{-\ln x}=0.\end{aligned}" />
        <p>最后分子趋于零、分母趋于正无穷，直接判断即可。上面求出的是对数的极限，原式极限为 <MathFormula tex="e^0=1" />。 <a class="tc" :href="replay(4320)">72:00</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="drag" data-group="程序应用">
    <h2>程序应用 · 阻力为零时怎样计算位移</h2>
    <LessonExample label="程序题 · 给运动模拟补上无阻力情形">
      <p>在直线运动模拟中，物体初速度 <MathFormula tex="v_0=10" /> 米每秒。采用线性阻力模型，衰减系数为 <MathFormula tex="k>0" /> 时，经过 <MathFormula tex="t" /> 秒的位移为</p>
      <MathFormula display tex="s(k)=v_0\frac{1-e^{-kt}}k." />
      <p>程序允许把阻力调到零。固定 <MathFormula tex="t=5" />，用洛必达法则确定 <MathFormula tex="k=0" /> 时应返回的位移。写一个 Python 函数，测试 <MathFormula tex="k=0.1" />、<MathFormula tex="10^{-12}" /> 和 <MathFormula tex="0" />，并尽量减少小阻力下的计算误差。</p>
      <template #solution>
        <p>阻力系数从右侧趋于零时，分子和分母都趋于零。对 <MathFormula tex="k" /> 求导时，时间和初速度保持不变。分母导数为 <MathFormula tex="1" />，用定理 1 的右极限形式得</p>
        <MathFormula display tex="\begin{aligned}\lim_{k\to0^+}s(k)&=v_0\lim_{k\to0^+}\frac{te^{-kt}}1\\&=v_0t=50.\end{aligned}" />
        <p>零阻力时返回匀速直线运动的位移。阻力很小时，直接用两个接近一的数相减容易损失精度。用 <code>expm1(z)</code> 计算 <MathFormula tex="e^z-1" />，再调整符号。</p>
        <pre><code>from math import expm1

def distance(v, t, k):
    if k == 0:
        return v * t
    return -v * expm1(-k * t) / k

for k in (0.1, 1e-12, 0):
    print(k, distance(10, 5, k))</code></pre>
        <p>三次位移依次约为 <MathFormula tex="39.347" /> 米、接近 <MathFormula tex="50" /> 米和恰好 <MathFormula tex="50" /> 米。法则给出了零点的连续延拓值，<code>expm1</code> 则改善了接近零时的数值精度。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.lhopital :deep(mtable[columnalign="right left"] mtd:first-child){text-align:right;padding-right:0}
.lhopital :deep(mtable[columnalign="right left"] mtd:last-child){text-align:left;padding-left:0}
.lhopital li+li{margin-top:.5em}
@media(max-width:480px){
  .lhopital .lesson-example,.lhopital .theorem{padding-inline:10px}
  .lhopital :deep(.solution-body){padding-inline:8px}
  .lhopital :deep(.display-formula){font-size:15px}
  .lhopital ol{padding-left:1.4em}
  .reader-content .lhopital pre{padding-inline:6px;font-size:13px}
}
</style>
