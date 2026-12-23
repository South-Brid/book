<script setup>
import PurposeCard from './PurposeCard.vue'
import TrigDerivativeCycle from './TrigDerivativeCycle.vue'
import LeibnizTriangle from './LeibnizTriangle.vue'

const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=13&t=' + seconds
</script>

<template>
<article class="lesson-body higher-derivatives">
  <section id="second" data-group="高阶导数的概念">
    <h2>定义 · 二阶导数</h2>
    <p>一阶导数给出函数值的变化率。这个变化率本身也可能在变。比如用时间表示一辆车的位置，对时间求一次导数得到速度，继续对时间求导就得到加速度。</p>
    <PurposeCard ask="怎样描述“变化率本身的变化”？">位置的变化率是速度，速度的变化率是加速度。再求一次导就得到二阶导数，它也反映曲线怎样弯曲。</PurposeCard>
    <div class="definition">
      <p>设 <MathFormula tex="y=f(x)" />。若一阶导函数 <MathFormula tex="y'=f'(x)" /> 仍然可导，它的导数就叫作 <MathFormula tex="y" /> 的<strong>二阶导数</strong>。 <a class="tc" :href="replay(3)">00:03</a></p>
      <MathFormula display tex="y''=(y')',\qquad f''(x)=[f'(x)]'." />
      <MathFormula display tex="\frac{d^2y}{dx^2}=\frac{d}{dx}\left(\frac{dy}{dx}\right)." />
    </div>
    <p><strong>记号怎么读？</strong>把括号里的 <MathFormula tex="\frac{dy}{dx}" /> 当作新的函数，外层的 <MathFormula tex="\frac{d}{dx}" /> 表示对它再求一次导数。写成紧凑形式时，分子中的 <MathFormula tex="2" /> 写在 <MathFormula tex="d" /> 上，分母中的 <MathFormula tex="2" /> 写在 <MathFormula tex="x" /> 上。 <a class="tc" :href="replay(63)">01:03</a> <a class="tc" :href="replay(93)">01:33</a></p>
    <MathFormula display tex="\frac{d\left(\dfrac{dy}{dx}\right)}{dx}=\frac{d^2y}{dx^2}." />
    <p>这里做的是连续两次求导。若要把一阶导数平方，写作 <MathFormula tex="\left(\frac{dy}{dx}\right)^2" />，这两种运算通常给出不同的结果。</p>
  </section>

  <section id="orders" data-group="高阶导数的概念">
    <h2>定义 · 从三阶到任意阶</h2>
    <p>二阶导函数再求一次导数得到三阶导数，三阶导函数再求一次导数得到四阶导数。从四阶起，常在右上角用带圆括号的数字标出阶数。 <a class="tc" :href="replay(99)">01:39</a> <a class="tc" :href="replay(135)">02:15</a></p>
    <MathFormula display tex="\begin{aligned}y'''&=f'''(x)=\frac{d^3y}{dx^3},\\[5pt]y^{(4)}&=f^{(4)}(x)=\frac{d^4y}{dx^4}.\end{aligned}" />
    <PurposeCard ask="求很多次导数，怎样记录？">给每一阶统一的记号和递推的定义。泰勒公式的各项系数就由各阶导数构成。</PurposeCard>
    <div class="definition">
      <p>设 <MathFormula tex="n\ge2" /> 为整数。若 <MathFormula tex="f^{(n-1)}" /> 在所考察的点可导，则称它在该点的导数为 <MathFormula tex="f" /> 的 <strong><MathFormula tex="n" /> 阶导数</strong>。二阶及二阶以上的导数统称为<strong>高阶导数</strong>。 <a class="tc" :href="replay(159)">02:39</a></p>
      <MathFormula display tex="\begin{aligned}y^{(n)}&=f^{(n)}(x)=\frac{d^ny}{dx^n}\\[4pt]&=\left[f^{(n-1)}(x)\right]'.\end{aligned}" />
    </div>
    <p>每升一阶都要检查前一阶导函数能否继续求导。只知道函数在某点可导，还不能断定它在该点有二阶导数。</p>
  </section>

  <section id="evaluate" data-group="高阶导数的概念">
    <h2>例 1–3 · 二阶导函数与指定点的值</h2>
    <LessonExample label="例 1 · 一次函数">
      <p>设 <MathFormula tex="y=2x+5" />，求 <MathFormula tex="y''" />。 <a class="tc" :href="replay(165)">02:45</a></p>
      <template #solution>
        <p>第一次求导，常数项消失。第二次求导，剩下的常数也变为零。 <a class="tc" :href="replay(177)">02:57</a></p>
        <MathFormula display tex="y'=(2x+5)'=2,\qquad y''=(2)'=0." />
        <p>函数值随 <MathFormula tex="x" /> 增大而增大，但变化率始终是 <MathFormula tex="2" />，因此变化率的变化率是 <MathFormula tex="0" />。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 2 · 对六次幂连续求导">
      <p>设 <MathFormula tex="f(x)=(x+10)^6" />，求 <MathFormula tex="f''(0)" />。 <a class="tc" :href="replay(183)">03:03</a></p>
      <template #solution>
        <p>保留自变量，先求两次导数。两次都用链式法则，内层 <MathFormula tex="x+10" /> 的导数都是 <MathFormula tex="1" />。 <a class="tc" :href="replay(207)">03:27</a></p>
        <MathFormula display tex="\begin{aligned}f'(x)&=6(x+10)^5\cdot1,\\ f''(x)&=6\cdot5(x+10)^4\cdot1\\&=30(x+10)^4.\end{aligned}" />
        <p>最后才在二阶导函数中代入 <MathFormula tex="x=0" />。若先求 <MathFormula tex="f(0)" />，得到的是一个常数，原函数在附近如何变化的信息就丢失了。 <a class="tc" :href="replay(243)">04:03</a></p>
        <MathFormula display tex="f''(0)=30\cdot10^4=300\,000." />
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 正切函数在指定角度求值">
      <p>已知 <MathFormula tex="y=\tan x" />，角度用弧度表示，求 <MathFormula tex="\left.y''\right|_{x=\frac\pi4}" />。 <a class="tc" :href="replay(249)">04:09</a></p>
      <template #solution>
        <p>在 <MathFormula tex="\cos x\ne0" /> 处，<MathFormula tex="y'=\sec^2x" />。把它看成 <MathFormula tex="(\sec x)^2" />，先对平方求导，再乘正割的导数。 <a class="tc" :href="replay(261)">04:21</a> <a class="tc" :href="replay(291)">04:51</a></p>
        <MathFormula display tex="\begin{aligned}y''&=2\sec x\cdot(\sec x)'\\&=2\sec x\cdot\sec x\,\tan x\\&=2\sec^2x\,\tan x.\end{aligned}" />
        <p>由 <MathFormula tex="\sec x=\frac1{\cos x}" />，在指定点有 <MathFormula tex="\sec^2\frac\pi4=2" /> 和 <MathFormula tex="\tan\frac\pi4=1" />。 <a class="tc" :href="replay(327)">05:27</a></p>
        <MathFormula display tex="\left.y''\right|_{x=\frac\pi4}=\frac{2\tan\frac\pi4}{\cos^2\frac\pi4}=4." />
      </template>
    </LessonExample>
  </section>

  <section id="exponential" data-group="常用函数的高阶导数">
    <h2>例 4 · 指数函数</h2>
    <p>要求任意阶导数，可以先写前几阶，找出从上一阶到下一阶的变化规律，再验证它对每一阶都成立。</p>
    <LessonExample label="例 4 · 自然指数函数">
      <p>设 <MathFormula tex="y=e^x" />，<MathFormula tex="n" /> 为正整数，求 <MathFormula tex="y^{(n)}" />。 <a class="tc" :href="replay(333)">05:33</a></p>
      <template #solution>
        <MathFormula display tex="y'=e^x,\qquad y''=(e^x)'=e^x." />
        <p>若第 <MathFormula tex="k" /> 阶导数等于 <MathFormula tex="e^x" />，那么再求一次导数仍得到 <MathFormula tex="e^x" />。由第一阶出发，逐阶得到 <a class="tc" :href="replay(363)">06:03</a></p>
        <MathFormula display tex="y^{(n)}=e^x." />
        <p>注意右上角的圆括号。<MathFormula tex="y^{(n)}" /> 表示对 <MathFormula tex="y" /> 求 <MathFormula tex="n" /> 次导数，而 <MathFormula tex="y^n=(e^x)^n=e^{nx}" /> 表示乘方。 <a class="tc" :href="replay(369)">06:09</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="phase" data-group="常用函数的高阶导数">
    <h2>例 5 · 正弦与余弦</h2>
    <LessonExample label="例 5 · 用同一种函数写出每一阶">
      <p>设 <MathFormula tex="n" /> 为正整数，角度用弧度表示。分别求 <MathFormula tex="y=\sin x" /> 与 <MathFormula tex="y=\cos x" /> 的 <MathFormula tex="n" /> 阶导数。 <a class="tc" :href="replay(375)">06:15</a></p>
      <template #solution>
        <p><strong>先看正弦。</strong>第一次求导得到余弦。用诱导公式把它改写成正弦，这样每一阶都可以比较括号里的角。 <a class="tc" :href="replay(423)">07:03</a></p>
        <MathFormula display tex="(\sin x)'=\cos x=\sin\left(x+\frac\pi2\right)." />
        <p>下一次求导时，正弦的输入变成了一个整体。对于可导的 <MathFormula tex="u=u(x)" />，由链式法则有 <a class="tc" :href="replay(513)">08:33</a></p>
        <MathFormula display tex="[\sin u]'=\cos u\cdot u'=\sin\left(u+\frac\pi2\right)u'." />
        <p>取 <MathFormula tex="u=x+\frac\pi2" />，内层导数为 <MathFormula tex="1" />，因此只需把角再增加 <MathFormula tex="\frac\pi2" />。第三次求导同理。 <a class="tc" :href="replay(573)">09:33</a> <a class="tc" :href="replay(633)">10:33</a></p>
        <MathFormula display tex="\begin{aligned}(\sin x)''&=\sin\left(x+\frac\pi2+\frac\pi2\right)\cdot1\\&=\sin(x+\pi)=-\sin x,\\[3pt](\sin x)'''&=\sin\left(x+\frac{3\pi}2\right)=-\cos x.\end{aligned}" />
        <p>若第 <MathFormula tex="k" /> 阶的角是 <MathFormula tex="x+\frac{k\pi}2" />，它对 <MathFormula tex="x" /> 的导数仍为 <MathFormula tex="1" />。再求一次导数，角就变成 <MathFormula tex="x+\frac{(k+1)\pi}2" />。这给出正弦的通式。 <a class="tc" :href="replay(657)">10:57</a></p>
        <MathFormula display tex="(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}2\right)." />
        <p><strong>再看余弦。</strong>第一次求导就可以写成 <MathFormula tex="(\cos x)'=-\sin x=\cos\left(x+\frac\pi2\right)" />。每次求导同样增加 <MathFormula tex="\frac\pi2" />。 <a class="tc" :href="replay(675)">11:15</a></p>
        <MathFormula display tex="(\cos x)^{(n)}=\cos\left(x+\frac{n\pi}2\right)." />
        <TrigDerivativeCycle />
        <p>求导四次时，角恰好增加 <MathFormula tex="2\pi" />。所以求很高阶的导数时，把阶数除以 <MathFormula tex="4" />，按余数选原式、一阶、二阶或三阶的结果即可。</p>
      </template>
    </LessonExample>
  </section>

  <section id="logarithm" data-group="常用函数的高阶导数">
    <h2>例 6 · 自然对数</h2>
    <LessonExample label="例 6 · 追踪负号与系数">
      <p>设 <MathFormula tex="y=\ln x" />，<MathFormula tex="x>0" />，<MathFormula tex="n" /> 为正整数，求 <MathFormula tex="y^{(n)}" />。 <a class="tc" :href="replay(681)">11:21</a></p>
      <template #solution>
        <p>第一阶导数是倒数。把分母写成负整数次幂，往后每一步都可以直接用幂函数的求导公式。 <a class="tc" :href="replay(717)">11:57</a></p>
        <MathFormula display tex="\begin{aligned}y'&=x^{-1}=\frac1x,\\[4pt]y''&=(-1)x^{-2}=-\frac1{x^2},\\[4pt]y'''&=(-1)(-2)x^{-3}=\frac2{x^3}.\end{aligned}" />
        <p>从第一阶到第 <MathFormula tex="n" /> 阶，只需再求导 <MathFormula tex="n-1" /> 次。对 <MathFormula tex="x^{-k}" /> 求导会把 <MathFormula tex="-k" /> 乘到系数中，同时把分母的次数增加一。于是当 <MathFormula tex="n\ge2" /> 时， <a class="tc" :href="replay(759)">12:39</a></p>
        <MathFormula display tex="y^{(n)}=\frac{(-1)(-2)\cdots[-(n-1)]}{x^n}." />
        <p>把每个因子中的负号提出，剩下的正整数连乘就是 <MathFormula tex="(n-1)!" />。约定 <MathFormula tex="0!=1" />，通式也包含第一阶。 <a class="tc" :href="replay(777)">12:57</a></p>
        <MathFormula display tex="(\ln x)^{(n)}=\frac{(-1)^{n-1}(n-1)!}{x^n}." />
        <p>检查符号时可以看阶数的奇偶。由于 <MathFormula tex="x>0" />，奇数阶导数为正，偶数阶导数为负。</p>
      </template>
    </LessonExample>
  </section>

  <section id="linearity" data-group="高阶导数的运算法则">
    <h2>法则 1、2 · 和差与常数倍</h2>
    <PurposeCard ask="和差式的高阶导数，能不能分开算？">能，常数因子也可以提出来。先把式子拆成简单的几项，再套用已知的高阶导数。</PurposeCard>
    <div class="theorem">
      <h3>和差可以逐项求导，常数因子可以提出</h3>
      <p>设 <MathFormula tex="n" /> 为正整数，<MathFormula tex="u=u(x)" />、<MathFormula tex="v=v(x)" /> 在所考察的点都具有 <MathFormula tex="n" /> 阶导数，<MathFormula tex="C" /> 为常数。则和、差与常数倍也都具有 <MathFormula tex="n" /> 阶导数。 <a class="tc" :href="replay(783)">13:03</a></p>
      <MathFormula display tex="\begin{aligned}(1)\quad (u\pm v)^{(n)}&=u^{(n)}\pm v^{(n)},\\[4pt](2)\quad (Cu)^{(n)}&=Cu^{(n)}.\end{aligned}" />
    </div>
    <p>和的一阶导数仍是两个函数的和，再求一次导数，仍可逐项求导。 <a class="tc" :href="replay(813)">13:33</a> <a class="tc" :href="replay(837)">13:57</a></p>
    <MathFormula display tex="\begin{aligned}(u+v)'&=u'+v',\\(u+v)''&=(u'+v')'=u''+v''.\end{aligned}" />
    <p>重复以上步骤就得到法则（1），减法同理。常数 <MathFormula tex="C" /> 不随 <MathFormula tex="x" /> 变化，每求一次导数都保留同一个因子 <MathFormula tex="C" />，所以有法则（2）。 <a class="tc" :href="replay(843)">14:03</a></p>
  </section>

  <section id="leibniz" data-group="高阶导数的运算法则">
    <h2>法则 3 · 莱布尼茨公式</h2>
    <PurposeCard ask="两个函数的乘积要求五十次导，怎样避免逐次计算？">公式一次给出全部的项，系数与二项式展开相同。若其中一个因子是低次多项式，多数项都为零，计算量很小。</PurposeCard>
    <div class="theorem">
      <h3>莱布尼茨公式 · 两个函数乘积的高阶导数</h3>
      <p>设 <MathFormula tex="n" /> 为正整数。若 <MathFormula tex="u,v" /> 在所考察的点都具有 <MathFormula tex="n" /> 阶导数，则乘积 <MathFormula tex="uv" /> 在该点也具有 <MathFormula tex="n" /> 阶导数，且 <a class="tc" :href="replay(855)">14:15</a></p>
      <MathFormula display tex="(uv)^{(n)}=\sum_{k=0}^{n}C_n^k\,u^{(n-k)}v^{(k)}." />
      <p>约定零阶导数就是原函数，即 <MathFormula tex="u^{(0)}=u" />，<MathFormula tex="v^{(0)}=v" />。每一项中，两个因子的求导阶数之和都是 <MathFormula tex="n" />。</p>
    </div>
    <p>一阶乘积法则 <MathFormula tex="(uv)'=u'v+uv'" /> 把求导分成两种选择。若总共求导 <MathFormula tex="n" /> 次，其中 <MathFormula tex="k" /> 次对 <MathFormula tex="v" /> 求导，其余 <MathFormula tex="n-k" /> 次就对 <MathFormula tex="u" /> 求导。 <a class="tc" :href="replay(873)">14:33</a></p>
    <p>选出这 <MathFormula tex="k" /> 次有 <MathFormula tex="C_n^k" /> 种方法，每种都给出同一个乘积 <MathFormula tex="u^{(n-k)}v^{(k)}" />。把它们合并，系数就是组合数。再把所有可能的 <MathFormula tex="k" /> 加起来，就得到莱布尼茨公式。</p>
    <MathFormula display tex="\begin{aligned}C_n^k&=\frac{n!}{k!(n-k)!}\\[4pt]&=\frac{n(n-1)\cdots(n-k+1)}{k!}\quad(1\le k\le n).\end{aligned}" />
    <p>两端各只有一种选法，<MathFormula tex="C_n^0=C_n^n=1" />。两端对应把所有求导都放在同一个因子上。</p>
  </section>

  <section id="coefficients" data-group="高阶导数的运算法则">
    <h2>从乘积的前几阶读出系数</h2>
    <p><strong>二阶。</strong>把一阶导数里的两个乘积分别求导。两项都产生了 <MathFormula tex="u'v'" />，所以合并后它的系数是 <MathFormula tex="2" />。 <a class="tc" :href="replay(909)">15:09</a> <a class="tc" :href="replay(939)">15:39</a></p>
    <MathFormula display tex="\begin{aligned}(uv)''&=(u'v+uv')'\\&=(u''v+u'v')+(u'v'+uv'')\\&=u''v+2u'v'+uv''.\end{aligned}" />
    <p><strong>三阶。</strong>上一步的三项各产生两项。把 <MathFormula tex="u''v'" /> 的系数 <MathFormula tex="1" /> 和 <MathFormula tex="2" /> 相加，再把 <MathFormula tex="u'v''" /> 的系数 <MathFormula tex="2" /> 和 <MathFormula tex="1" /> 相加。 <a class="tc" :href="replay(969)">16:09</a> <a class="tc" :href="replay(999)">16:39</a></p>
    <MathFormula display tex="\begin{aligned}(uv)'''&=(u''v+2u'v'+uv'')'\\&=u'''v+u''v'\\&\quad+2u''v'+2u'v''\\&\quad+u'v''+uv'''\\&=u'''v+3u''v'+3u'v''+uv'''.\end{aligned}" />
    <p>从一阶到三阶，系数依次排成杨辉三角的各行。行内两端的零阶表示保留相应的原函数。 <a class="tc" :href="replay(1029)">17:09</a> <a class="tc" :href="replay(1071)">17:51</a></p>
    <LeibnizTriangle />
    <LessonExample label="板书补例 · 展开乘积的四阶导数">
      <p>设 <MathFormula tex="u=u(x)" />、<MathFormula tex="v=v(x)" /> 都四阶可导。用莱布尼茨公式展开 <MathFormula tex="(uv)^{(4)}" />，并算出每一项的系数。 <a class="tc" :href="replay(1095)">18:15</a></p>
      <template #solution>
        <p>在法则（3）中取 <MathFormula tex="n=4" />，让 <MathFormula tex="v" /> 的求导阶数从 <MathFormula tex="0" /> 逐项增加到 <MathFormula tex="4" />，同时让 <MathFormula tex="u" /> 的求导阶数从 <MathFormula tex="4" /> 降到 <MathFormula tex="0" />。 <a class="tc" :href="replay(1119)">18:39</a> <a class="tc" :href="replay(1149)">19:09</a></p>
        <MathFormula display tex="\begin{aligned}(uv)^{(4)}&=C_4^0u^{(4)}v+C_4^1u'''v'\\&\quad+C_4^2u''v''+C_4^3u'v'''\\&\quad+C_4^4uv^{(4)}.\end{aligned}" />
        <p>由 <MathFormula tex="C_4^1=C_4^3=4" />，<MathFormula tex="C_4^2=\frac{4\cdot3}{2}=6" />，得到</p>
        <MathFormula display tex="\begin{aligned}(uv)^{(4)}&=u^{(4)}v+4u'''v'+6u''v''\\&\quad+4u'v'''+uv^{(4)}.\end{aligned}" />
        <p>把五个系数与杨辉三角上一行对照，中间的 <MathFormula tex="6" /> 正好来自 <MathFormula tex="3+3" />。 <a class="tc" :href="replay(1155)">19:15</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="double-angle" data-group="复合函数与乘积求导">
    <h2>例 8 · 二倍角正弦的高阶导数</h2>
    <LessonExample label="例 8 · 正弦的二倍角">
      <p>已知 <MathFormula tex="y=\sin 2x" />，<MathFormula tex="n" /> 为正整数，求 <MathFormula tex="y^{(n)}" />。 <a class="tc" :href="replay(1167)">19:27</a></p>
      <template #solution>
        <p>例 5 中，正弦每求导一次，角增加 <MathFormula tex="\frac\pi2" />。现在角是 <MathFormula tex="2x" />，根据链式法则，还要乘内层导数 <MathFormula tex="(2x)'=2" />。 <a class="tc" :href="replay(1191)">19:51</a> <a class="tc" :href="replay(1221)">20:21</a></p>
        <MathFormula display tex="\begin{aligned}y'&=2\sin\left(2x+\frac\pi2\right),\\[4pt]y''&=2\cdot2\sin\left(2x+\frac{2\pi}2\right)\\&=-4\sin 2x.\end{aligned}" />
        <p>每增加一阶，原来的常数因子保留，新的内层导数又贡献一个 <MathFormula tex="2" />。求导 <MathFormula tex="n" /> 次后共有 <MathFormula tex="n" /> 个这样的因子。 <a class="tc" :href="replay(1245)">20:45</a> <a class="tc" :href="replay(1257)">20:57</a></p>
        <MathFormula display tex="y^{(n)}=2^n\sin\left(2x+\frac{n\pi}2\right)." />
        <p>对照例 5，四阶后角增加了 <MathFormula tex="2\pi" />，但前面的系数变为 <MathFormula tex="2^4" />。所以 <MathFormula tex="y^{(4)}=16\sin 2x" />。按四阶循环化简时，只能把角中的整周期去掉。</p>
      </template>
    </LessonExample>
  </section>

  <section id="polynomial-product" data-group="复合函数与乘积求导">
    <h2>例 9 · 多项式与三角函数相乘</h2>
    <LessonExample label="例 9 · 求乘积的五十阶导数">
      <p>设 <MathFormula tex="y=x^2\sin 2x" />，求 <MathFormula tex="y^{(50)}" />，并把结果化为只含 <MathFormula tex="\sin 2x" />、<MathFormula tex="\cos 2x" /> 和多项式系数的形式。 <a class="tc" :href="replay(1263)">21:03</a></p>
      <template #solution>
        <p><strong>第一步，判断哪些项为零。</strong>先看多项式因子。 <a class="tc" :href="replay(1287)">21:27</a></p>
        <MathFormula display tex="(x^2)'=2x,\; (x^2)''=2,\; (x^2)'''=0." />
        <p>令 <MathFormula tex="u=x^2" />，<MathFormula tex="v=\sin 2x" />。为了从多项式的低阶导数开始写，把乘积按 <MathFormula tex="vu" /> 排列。这样莱布尼茨公式里的 <MathFormula tex="k" /> 就表示对 <MathFormula tex="u" /> 求导的次数。 <a class="tc" :href="replay(1335)">22:15</a> <a class="tc" :href="replay(1371)">22:51</a></p>
        <MathFormula display tex="y^{(50)}=\sum_{k=0}^{50}C_{50}^k\,v^{(50-k)}u^{(k)}." />
        <p>当 <MathFormula tex="k\ge3" /> 时，<MathFormula tex="u^{(k)}=0" />。原来共有 <MathFormula tex="51" /> 项，只需计算 <MathFormula tex="k=0,1,2" /> 的三项。 <a class="tc" :href="replay(1407)">23:27</a></p>
        <MathFormula display tex="\begin{aligned}y^{(50)}&=C_{50}^0v^{(50)}u\\&\quad+C_{50}^1v^{(49)}u'\\&\quad+C_{50}^2v^{(48)}u''.\end{aligned}" />
        <p><strong>第二步，回到例 8 的通式。</strong>取 <MathFormula tex="v^{(m)}=2^m\sin\left(2x+\frac{m\pi}2\right)" />，分别代入三个所需的阶数。 <a class="tc" :href="replay(1431)">23:51</a> <a class="tc" :href="replay(1437)">23:57</a></p>
        <MathFormula display tex="\begin{aligned}v^{(50)}&=2^{50}\sin(2x+25\pi)\\&=-2^{50}\sin 2x,\\[4pt]v^{(49)}&=2^{49}\sin\left(2x+24\pi+\frac\pi2\right)\\&=2^{49}\cos 2x,\\[4pt]v^{(48)}&=2^{48}\sin(2x+24\pi)\\&=2^{48}\sin 2x.\end{aligned}" />
        <p><MathFormula tex="24\pi" /> 正好是十二个整周期。去掉它以后，三项多出的角依次为 <MathFormula tex="\pi" />、<MathFormula tex="\frac\pi2" /> 和 <MathFormula tex="0" />，所以只有第一项的正弦变号。 <a class="tc" :href="replay(1491)">24:51</a></p>
        <p><strong>第三步，代入系数并合并。</strong>由 <MathFormula tex="C_{50}^0=1" />、<MathFormula tex="C_{50}^1=50" /> 及 <MathFormula tex="C_{50}^2=\frac{50\cdot49}{2}=1225" />，得到 <a class="tc" :href="replay(1521)">25:21</a></p>
        <MathFormula display tex="\begin{aligned}y^{(50)}&=-2^{50}x^2\sin 2x\\&\quad+50\cdot2^{49}\cdot2x\cos 2x\\&\quad+1225\cdot2^{48}\cdot2\sin 2x.\end{aligned}" />
        <p>第三项里的 <MathFormula tex="2" /> 来自 <MathFormula tex="u''" />，与 <MathFormula tex="2^{48}" /> 相乘后也有因子 <MathFormula tex="2^{49}" />。提出公因子，最后得到 <a class="tc" :href="replay(1545)">25:45</a></p>
        <MathFormula display tex="\begin{aligned}y^{(50)}=2^{49}\big[&(1225-2x^2)\sin 2x\\&+100x\cos 2x\big].\end{aligned}" />
        <p><strong>推广。</strong>若乘积中的一个因子是 <MathFormula tex="m" /> 次多项式，把它放在第二个位置，对它求导超过 <MathFormula tex="m" /> 次的项都为零。求 <MathFormula tex="n" /> 阶导数时，只需保留 <MathFormula tex="k=0" /> 到 <MathFormula tex="k=\min(m,n)" /> 的项。</p>
      </template>
    </LessonExample>
  </section>

  <section id="motion" data-group="程序应用">
    <h2>程序应用 · 从位移计算速度与加速度</h2>
    <LessonExample label="程序题 · 运动模拟中的速度与加速度">
      <p>在一维运动模拟中，物体在时刻 <MathFormula tex="t\ge0" /> 的位置为 <MathFormula tex="s(t)=t^2\sin(2t)" />，时间以秒计，位置以米计。用 Python 写一个函数，输入非负整数阶数 <MathFormula tex="n" /> 和时间 <MathFormula tex="t" />，返回 <MathFormula tex="s^{(n)}(t)" />。</p>
      <p>用它计算 <MathFormula tex="t=\frac\pi4" /> 秒时的速度和加速度，判断此刻物体向哪个方向运动，速率是在增大还是减小。</p>
      <template #solution>
        <p>速度是位置的一阶导数，加速度是位置的二阶导数。位置函数和例 9 的乘积结构相同，先把多项式的零、一、二阶导数存成一列，再按莱布尼茨公式累加。</p>
        <MathFormula display tex="p_0=t^2,\qquad p_1=2t,\qquad p_2=2." />
        <p>若多项式分到 <MathFormula tex="k" /> 次求导，正弦就分到 <MathFormula tex="m=n-k" /> 次。代码中的 <code>comb(n, k)</code> 计算组合数 <MathFormula tex="C_n^k" />。用 <code>min(n, 2)</code> 限制求和上界，求一阶导数时也不会多算。</p>
        <p>用 <code>m % 4</code> 去掉相位中的整周期。正弦前的系数仍是 <MathFormula tex="2^m" />，这里要保留完整的阶数。</p>
        <pre><code>from math import comb, pi, sin

def rate(n, t):
    p = (t*t, 2*t, 2)
    total = 0
    for k in range(min(n, 2)+1):
        m = n - k
        phase = (m % 4)*pi/2
        v = 2**m*sin(2*t + phase)
        total += comb(n, k)*v*p[k]
    return total

for n in (1, 2):
    print(round(rate(n, pi/4), 6))</code></pre>
        <p>用一阶和二阶的乘积求导法则核对程序结果。</p>
        <MathFormula display tex="\begin{aligned}s'(t)&=2t\sin(2t)+2t^2\cos(2t),\\[4pt]s''(t)&=(2-4t^2)\sin(2t)\\&\quad+8t\cos(2t).\end{aligned}" />
        <p>当 <MathFormula tex="t=\frac\pi4" /> 时，<MathFormula tex="\sin(2t)=1" />，<MathFormula tex="\cos(2t)=0" />。两式中含余弦的项都为零，所以</p>
        <MathFormula display tex="\begin{aligned}s'\left(\frac\pi4\right)&=\frac\pi2\approx1.570796,\\[5pt]s''\left(\frac\pi4\right)&=2-\frac{\pi^2}{4}\approx-0.467401.\end{aligned}" />
        <p>程序依次输出速度（米每秒）和加速度（米每二次方秒）。速度为正，加速度为负，物体沿正方向运动，此刻速率正在减小。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.higher-derivatives :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.higher-derivatives :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
@media (max-width: 480px) {
  .higher-derivatives .lesson-example, .higher-derivatives .theorem, .higher-derivatives .definition { padding-inline: 10px; }
  .higher-derivatives :deep(.solution-body) { padding-inline: 8px; }
  .higher-derivatives :deep(.display-formula) { font-size: 15px; }
  .reader-content .higher-derivatives pre { padding-inline: 6px; font-size: 13px; }
}
</style>
