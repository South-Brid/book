<script setup>
import PurposeCard from './PurposeCard.vue'
import SignTable from './SignTable.vue'
import TangentSweep from './TangentSweep.vue'

const m = String.raw
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=19&t=' + seconds

const signs = {
  cubic: [
    ['$x$', m`$(-\infty,-1)$`, '$-1$', '$(-1,1)$', '$1$', m`$(1,+\infty)$`],
    [m`$f'(x)$`, '$+$', '$0$', '$-$', '$0$', '$+$'],
    ['$f(x)$', '↗', '$2$', '↘', '$-2$', '↗'],
  ],
  fractional: [
    ['$x$', m`$(-\infty,-1)$`, '$-1$', '$(-1,0)$', '$0$', '$(0,1)$', '$1$', m`$(1,+\infty)$`],
    [m`$f'(x)$`, '$+$', '$0$', '$-$', '不存在', '$-$', '$0$', '$+$'],
    ['$f(x)$', '↗', m`$\frac23$`, '↘', '$0$', '↘', m`$-\frac23$`, '↗'],
  ],
  xexp: [
    ['$x$', m`$(-\infty,2)$`, '$2$', m`$(2,+\infty)$`],
    [m`$y''$`, '$-$', '$0$', '$+$'],
    ['曲线', '凸', m`拐点 $(2,2e^{-2})$`, '凹'],
  ],
  quartic: [
    ['$x$', m`$(-\infty,0)$`, '$0$', '$(0,1)$', '$1$', m`$(1,+\infty)$`],
    [m`$f''(x)$`, '$+$', '$0$', '$-$', '$0$', '$+$'],
    ['曲线', '凹', '拐点 $(0,1)$', '凸', '拐点 $(1,0)$', '凹'],
  ],
  fiveThirds: [
    ['$x$', m`$(-\infty,0)$`, '$0$', m`$(0,\frac14)$`, m`$\frac14$`, m`$(\frac14,+\infty)$`],
    [m`$f''(x)$`, '$+$', '不存在', '$-$', '$0$', '$+$'],
    ['曲线', '凹', '拐点', '凸', '拐点', '凹'],
  ],
}
</script>

<template>
<article class="lesson-body shape">
  <section id="monotone" data-group="函数的单调性">
    <h2>定理 1 · 用导数判断单调性</h2>
    <p>函数在区间上单调增加，是指任取 <MathFormula tex="x_1<x_2" /> 都有 <MathFormula tex="f(x_1)<f(x_2)" />。单调减少则是 <MathFormula tex="f(x_1)>f(x_2)" />。按定义判断要比较无穷多对点，很不方便。 <a class="tc" :href="replay(35)">00:35</a></p>
    <PurposeCard ask="怎样不逐点比较，就知道函数在哪里上升、哪里下降？">看导数的正负。求一次导数，解一个不等式，就能知道整段区间的升降。后面求极值、证明不等式都要用它。</PurposeCard>
    <div class="theorem">
      <h3>单调性的判定法</h3>
      <p><strong>条件。</strong><MathFormula tex="f(x)" /> 在 <MathFormula tex="[a,b]" /> 上连续，在 <MathFormula tex="(a,b)" /> 内可导。 <a class="tc" :href="replay(42)">00:42</a> <a class="tc" :href="replay(84)">01:24</a></p>
      <p><strong>结论。</strong></p>
      <ol>
        <li>若在 <MathFormula tex="(a,b)" /> 内 <MathFormula tex="f'(x)>0" />，则 <MathFormula tex="f(x)" /> 在 <MathFormula tex="[a,b]" /> 上单调增加。</li>
        <li>若在 <MathFormula tex="(a,b)" /> 内 <MathFormula tex="f'(x)<0" />，则 <MathFormula tex="f(x)" /> 在 <MathFormula tex="[a,b]" /> 上单调减少。</li>
      </ol>
    </div>
    <p>导数只需在开区间内考察，结论却包括两个端点。端点能算进来，靠的是闭区间上的连续性。</p>
    <h3>证明 · 拉格朗日中值定理把导数和函数值连起来</h3>
    <p>只证（1）。任取 <MathFormula tex="x_1,x_2\in[a,b]" />，且 <MathFormula tex="x_1<x_2" />。在 <MathFormula tex="[x_1,x_2]" /> 上用拉格朗日中值定理，存在 <MathFormula tex="\xi\in(x_1,x_2)" />，使 <a class="tc" :href="replay(95)">01:35</a> <a class="tc" :href="replay(125)">02:05</a></p>
    <MathFormula display tex="f'(\xi)=\frac{f(x_1)-f(x_2)}{x_1-x_2}>0." />
    <p>分母 <MathFormula tex="x_1-x_2" /> 为负，商为正，所以分子也为负。 <a class="tc" :href="replay(185)">03:05</a></p>
    <MathFormula display tex="f(x_1)-f(x_2)<0\quad\Longrightarrow\quad f(x_1)<f(x_2)." />
    <p>两点是任取的，因此 <MathFormula tex="f(x)" /> 在 <MathFormula tex="[a,b]" /> 上单调增加。（2）的证明只需把商的符号改为负。 <a class="tc" :href="replay(215)">03:35</a></p>
  </section>

  <section id="monotone-notes" data-group="函数的单调性">
    <h2>定理 1 的两点推广</h2>
    <PurposeCard ask="导数在个别点等于零，还能说函数单调吗？">可以。只要这样的点只有有限个，两侧的导数同号，函数就仍然单调。做题时不必因为一个零点就把区间拆开。</PurposeCard>
    <div class="theorem">
      <h3>可以放宽的条件</h3>
      <ol>
        <li>把闭区间换成其他区间，包括无限区间，结论仍成立。 <a class="tc" :href="replay(228)">03:48</a></li>
        <li>把 <MathFormula tex="f'(x)>0" /> 换成 <MathFormula tex="f'(x)\ge0" />，把 <MathFormula tex="f'(x)<0" /> 换成 <MathFormula tex="f'(x)\le0" />，只要等号仅在有限个点处成立，结论仍成立。 <a class="tc" :href="replay(240)">04:00</a></li>
      </ol>
    </div>
    <p>第（2）条的理由是，用这有限个点把区间分段，每一段都满足定理 1。相邻两段共用一个端点，所以能连成一整段单调区间。</p>
    <LessonExample label="板书例 · 立方函数">
      <p>函数 <MathFormula tex="y=x^3" /> 在 <MathFormula tex="x=0" /> 处导数为零。它在 <MathFormula tex="(-\infty,+\infty)" /> 上单调增加吗？ <a class="tc" :href="replay(270)">04:30</a></p>
      <template #solution>
        <MathFormula display tex="y'=3x^2\ge0,\qquad y'|_{x=0}=0." />
        <p>等号只在 <MathFormula tex="x=0" /> 一点成立，由推广（2），函数在 <MathFormula tex="(-\infty,+\infty)" /> 上单调增加。 <a class="tc" :href="replay(305)">05:05</a></p>
        <figure><img src="../assets/plots/shape-cube-monotone.svg" alt="立方曲线始终上升，在原点处切线水平"><figcaption>从左往右看，曲线一直上升。绿色线段是原点处的水平切线，曲线穿过它继续向上。</figcaption></figure>
        <p>这也说明定理 1 的逆命题不成立。函数单调增加，导数未必处处为正。</p>
      </template>
    </LessonExample>
  </section>

  <section id="ex-sin" data-group="函数的单调性">
    <h2>例 1 · 导数在一点为零</h2>
    <LessonExample label="例 1 · x 减正弦">
      <p>判断函数 <MathFormula tex="y=x-\sin\,x" /> 在 <MathFormula tex="[-\pi,\pi]" /> 上的单调性。 <a class="tc" :href="replay(340)">05:40</a></p>
      <template #solution>
        <p>函数在 <MathFormula tex="[-\pi,\pi]" /> 上连续，在区间内可导。因为 <MathFormula tex="\cos\,x\le1" />，所以 <a class="tc" :href="replay(365)">06:05</a></p>
        <MathFormula display tex="y'=1-\cos\,x\ge0." />
        <p>在 <MathFormula tex="(-\pi,\pi)" /> 内，等号只在 <MathFormula tex="x=0" /> 处成立。由定理 1 的推广（2），函数在 <MathFormula tex="[-\pi,\pi]" /> 上单调增加。 <a class="tc" :href="replay(395)">06:35</a></p>
        <figure><img src="../assets/plots/shape-x-minus-sin.svg" alt="曲线从负 π 上升到 π，经过原点时切线水平"><figcaption>两端点是 <MathFormula tex="(-\pi,-\pi)" /> 和 <MathFormula tex="(\pi,\pi)" />。原点附近曲线变平，但没有回头。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="boundary" data-group="函数的单调性">
    <h2>例 2–3 · 分界点从哪里来</h2>
    <p>题目没有给区间时，先写定义域。同一个函数可以在一段上升，在另一段下降，要找到转折的位置。</p>
    <LessonExample label="例 2 · 分界点处导数为零">
      <p>讨论函数 <MathFormula tex="f(x)=x-e^x" /> 的单调性。 <a class="tc" :href="replay(412)">06:52</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />，<MathFormula tex="f'(x)=1-e^x" />。 <a class="tc" :href="replay(425)">07:05</a></p>
        <ul>
          <li><MathFormula tex="x<0" /> 时 <MathFormula tex="e^x<1" />，<MathFormula tex="f'(x)>0" />。 <a class="tc" :href="replay(485)">08:05</a></li>
          <li><MathFormula tex="x=0" /> 时 <MathFormula tex="f'(0)=0" />。</li>
          <li><MathFormula tex="x>0" /> 时 <MathFormula tex="e^x>1" />，<MathFormula tex="f'(x)<0" />。</li>
        </ul>
        <p>由定理 1，函数在 <MathFormula tex="(-\infty,0]" /> 上单调增加，在 <MathFormula tex="[0,+\infty)" /> 上单调减少。函数在 <MathFormula tex="x=0" /> 处连续，所以两个区间都可以包括它。 <a class="tc" :href="replay(545)">09:05</a> <a class="tc" :href="replay(575)">09:35</a></p>
        <figure><img src="../assets/plots/shape-x-minus-exp.svg" alt="曲线先上升到点（0，−1），再下降，最高点处切线水平"><figcaption>蓝色段上升，红色段下降，在 <MathFormula tex="(0,-1)" /> 处转折，此处的切线水平。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 分界点处导数不存在">
      <p>讨论函数 <MathFormula tex="y=\sqrt[3]{x^2}" /> 的单调性。 <a class="tc" :href="replay(682)">11:22</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。写成 <MathFormula tex="y=x^{\frac23}" />，当 <MathFormula tex="x\ne0" /> 时 <a class="tc" :href="replay(725)">12:05</a></p>
        <MathFormula display tex="y'=\frac23x^{-\frac13}=\frac{2}{3\sqrt[3]{x}}." />
        <p>立方根与 <MathFormula tex="x" /> 同号，因此 <MathFormula tex="x<0" /> 时 <MathFormula tex="y'<0" />，<MathFormula tex="x>0" /> 时 <MathFormula tex="y'>0" />。函数在 <MathFormula tex="x=0" /> 处连续，由定理 1，它在 <MathFormula tex="(-\infty,0]" /> 上单调减少，在 <MathFormula tex="[0,+\infty)" /> 上单调增加。 <a class="tc" :href="replay(755)">12:35</a> <a class="tc" :href="replay(785)">13:05</a></p>
        <figure><img src="../assets/plots/shape-cusp.svg" alt="曲线从左侧下降到原点，再向右上升，原点处是尖点"><figcaption>红色段下降，蓝色段上升。原点是尖点，导数不存在，升降却在这里改变。 <a class="tc" :href="replay(800)">13:20</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="monotone-steps" data-group="函数的单调性">
    <h2>方法 · 求单调区间的三步</h2>
    <p>例 2 的分界点满足 <MathFormula tex="f'(x)=0" />，例 3 的分界点处导数不存在。升降的转折只可能出现在这两类点上。 <a class="tc" :href="replay(822)">13:42</a></p>
    <div class="definition">
      <p>使 <MathFormula tex="f'(x_0)=0" /> 的点 <MathFormula tex="x=x_0" /> 称为函数的<strong>驻点</strong>。 <a class="tc" :href="replay(845)">14:05</a></p>
    </div>
    <PurposeCard ask="一个函数有升有降，怎样把每一段都找全？">先找出所有可能转折的点，用它们切开定义域。每一小段内导数的符号不变，逐段判断就不会遗漏。</PurposeCard>
    <div class="theorem">
      <h3>判断单调性的步骤</h3>
      <ol>
        <li>确定函数的定义域。 <a class="tc" :href="replay(862)">14:22</a></li>
        <li>求 <MathFormula tex="f'(x)" />，找出 <MathFormula tex="f'(x)=0" /> 的点和 <MathFormula tex="f'(x)" /> 不存在的点。</li>
        <li>用这些点把定义域分成小区间，在每个小区间上讨论 <MathFormula tex="f'(x)" /> 的符号，得出单调性。</li>
      </ol>
    </div>
    <p>这些点只是候选。<MathFormula tex="y=x^3" /> 在驻点两侧都上升，<MathFormula tex="x=0" /> 就不是单调区间的分界点。</p>
  </section>

  <section id="ex-cubic" data-group="函数的单调性">
    <h2>例 4 · 列表讨论符号</h2>
    <LessonExample label="例 4 · 三次函数">
      <p>讨论函数 <MathFormula tex="f(x)=x^3-3x" /> 的单调性。 <a class="tc" :href="replay(886)">14:46</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。把导数写成因式相乘，便于判断符号。 <a class="tc" :href="replay(935)">15:35</a></p>
        <MathFormula display tex="f'(x)=3x^2-3=3(x+1)(x-1)." />
        <p>令 <MathFormula tex="f'(x)=0" />，得驻点 <MathFormula tex="x=-1" /> 和 <MathFormula tex="x=1" />。它们把定义域分成三段。 <a class="tc" :href="replay(965)">16:05</a> <a class="tc" :href="replay(1055)">17:35</a></p>
        <SignTable :rows="signs.cubic" caption="例 4 的符号表" />
        <p>由定理 1，函数在 <MathFormula tex="[-1,1]" /> 上单调减少，在 <MathFormula tex="(-\infty,-1]" /> 和 <MathFormula tex="[1,+\infty)" /> 上分别单调增加。 <a class="tc" :href="replay(1205)">20:05</a> <a class="tc" :href="replay(1235)">20:35</a></p>
        <figure><img src="../assets/plots/shape-cubic.svg" alt="曲线上升到（−1，2），下降到（1，−2），再上升"><figcaption>从左往右依次是上升、下降、上升。两个转折点处的绿色切线都水平。 <a class="tc" :href="replay(1536)">25:36</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="union" data-group="函数的单调性">
    <h2>易错 · 单调区间不能随意取并集</h2>
    <p>例 4 有两个单调增加的区间，应当用逗号或“和”连接，不能写成 <MathFormula tex="(-\infty,-1]\cup[1,+\infty)" /> 上单调增加。单调性要求在整个集合里任取两点都满足不等式，两点可以分别落在两段中。 <a class="tc" :href="replay(1295)">21:35</a> <a class="tc" :href="replay(1325)">22:05</a></p>
    <LessonExample label="板书例 · 反比例函数">
      <p>函数 <MathFormula tex="y=\frac1x" /> 在 <MathFormula tex="(-\infty,0)" /> 和 <MathFormula tex="(0,+\infty)" /> 上都单调减少。能否说它在 <MathFormula tex="(-\infty,0)\cup(0,+\infty)" /> 上单调减少？ <a class="tc" :href="replay(1350)">22:30</a> <a class="tc" :href="replay(1428)">23:48</a></p>
      <template #solution>
        <p>不能。取 <MathFormula tex="x_1<0<x_2" />，则 <a class="tc" :href="replay(1475)">24:35</a> <a class="tc" :href="replay(1505)">25:05</a></p>
        <MathFormula display tex="x_1<x_2,\qquad f(x_1)=\frac1{x_1}<0<\frac1{x_2}=f(x_2)." />
        <p>自变量变大，函数值也变大，与单调减少矛盾。 <a class="tc" :href="replay(1512)">25:12</a></p>
        <figure><img src="../assets/plots/shape-reciprocal.svg" alt="反比例函数的左右两支，左支上一点低于右支上一点"><figcaption>单看任何一支，曲线都在下降。从左支的 <MathFormula tex="x_1" /> 跳到右支的 <MathFormula tex="x_2" />，函数值反而升高。</figcaption></figure>
        <p>例 4 也可以这样检验。<MathFormula tex="-1<1" />，而 <MathFormula tex="f(-1)=2>f(1)=-2" />，所以在并集上不是单调增加。</p>
      </template>
    </LessonExample>
  </section>

  <section id="ex-fractional" data-group="函数的单调性">
    <h2>例 5 · 两类候选点同时出现</h2>
    <LessonExample label="例 5 · 含分数次幂">
      <p>求函数 <MathFormula tex="f(x)=x-\frac53x^{\frac35}" /> 的单调区间。 <a class="tc" :href="replay(1548)">25:48</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。当 <MathFormula tex="x\ne0" /> 时， <a class="tc" :href="replay(1595)">26:35</a></p>
        <MathFormula display tex="f'(x)=1-x^{-\frac25}=\frac{\sqrt[5]{x^2}-1}{\sqrt[5]{x^2}}." />
        <p>令分子为零，得 <MathFormula tex="\sqrt[5]{x^2}=1" />，即 <MathFormula tex="x=\pm1" />。当 <MathFormula tex="x=0" /> 时导数不存在。 <a class="tc" :href="replay(1625)">27:05</a></p>
        <p>分母恒为正，只看分子。<MathFormula tex="|x|>1" /> 时导数为正，<MathFormula tex="0<|x|<1" /> 时导数为负。 <a class="tc" :href="replay(1745)">29:05</a></p>
        <SignTable :rows="signs.fractional" caption="例 5 的符号表" />
        <p>函数在 <MathFormula tex="(-\infty,-1]" /> 和 <MathFormula tex="[1,+\infty)" /> 上单调增加。在 <MathFormula tex="x=0" /> 两侧都单调减少，且函数在该点连续，所以 <MathFormula tex="[-1,0]" /> 与 <MathFormula tex="[0,1]" /> 可以连成 <MathFormula tex="[-1,1]" />，函数在其上单调减少。 <a class="tc" :href="replay(1775)">29:35</a> <a class="tc" :href="replay(1895)">31:35</a></p>
        <figure><img src="../assets/plots/shape-vertical-tangent.svg" alt="曲线上升到横坐标 −1 处，下降经过原点直到横坐标 1 处，再上升"><figcaption>曲线经过原点时一直在下降，绿色竖线是该点的竖直切线。 <a class="tc" :href="replay(1798)">29:58</a> <a class="tc" :href="replay(1835)">30:35</a></figcaption></figure>
        <p>这里能合并，是因为两段共用端点 <MathFormula tex="x=0" />。反比例函数的两段没有公共点，所以不能合并。</p>
      </template>
    </LessonExample>
  </section>

  <section id="ex-log" data-group="函数的单调性">
    <h2>例 6 · 用单调性证明不等式</h2>
    <PurposeCard ask="怎样证明一个不等式对无穷多个数都成立？">把两边相减，得到一个函数。只要它从零出发，一路上升，后面的值就都大于零。</PurposeCard>
    <div class="theorem">
      <h3>作差函数法</h3>
      <p><strong>条件。</strong><MathFormula tex="f(x)" /> 在 <MathFormula tex="[a,+\infty)" /> 上连续，在 <MathFormula tex="(a,+\infty)" /> 内 <MathFormula tex="f'(x)>0" />，且 <MathFormula tex="f(a)\ge0" />。</p>
      <p><strong>结论。</strong>当 <MathFormula tex="x>a" /> 时，<MathFormula tex="f(x)>f(a)\ge0" />。</p>
    </div>
    <LessonExample label="例 6 · 对数不等式">
      <p>证明当 <MathFormula tex="x>0" /> 时，<MathFormula tex="\ln(1+x)>x-\frac{x^2}2" />。 <a class="tc" :href="replay(1942)">32:22</a></p>
      <template #solution>
        <p>把右边移到左边，令 <a class="tc" :href="replay(1985)">33:05</a></p>
        <MathFormula display tex="f(x)=\ln(1+x)-x+\frac{x^2}2." />
        <p><MathFormula tex="f(x)" /> 在 <MathFormula tex="[0,+\infty)" /> 上连续，在 <MathFormula tex="(0,+\infty)" /> 内可导。 <a class="tc" :href="replay(2015)">33:35</a></p>
        <MathFormula display tex="f'(x)=\frac1{1+x}-1+x=\frac{x^2}{1+x}." />
        <p><MathFormula tex="x>0" /> 时 <MathFormula tex="f'(x)>0" />。由定理 1，<MathFormula tex="f(x)" /> 在 <MathFormula tex="[0,+\infty)" /> 上单调增加。 <a class="tc" :href="replay(2045)">34:05</a></p>
        <p>所以当 <MathFormula tex="x>0" /> 时，<MathFormula tex="f(x)>f(0)=0" />，即 <a class="tc" :href="replay(2135)">35:35</a></p>
        <MathFormula display tex="\ln(1+x)>x-\frac{x^2}2." />
        <p>区间必须取到 <MathFormula tex="x=0" />，并确认函数在该点连续，才能把 <MathFormula tex="f(x)" /> 与 <MathFormula tex="f(0)" /> 比较。 <a class="tc" :href="replay(2165)">36:05</a></p>
        <figure><img src="../assets/plots/shape-log-inequality.svg" alt="对数曲线与抛物线从原点一同出发，之后对数曲线始终在上方"><figcaption>两条曲线都从原点出发。绿色竖线是 <MathFormula tex="x=2" /> 处的高度差 <MathFormula tex="f(2)" />，越往右差距越大。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="concavity" data-group="曲线的凹凸性">
    <h2>定义 1 · 曲线的凹与凸</h2>
    <p>知道上升和下降，还不足以画出曲线。同样是上升，可以越升越快，也可以越升越慢，区别在于弯曲的方向。 <a class="tc" :href="replay(2218)">36:58</a> <a class="tc" :href="replay(2255)">37:35</a></p>
    <figure class="wide"><img src="../assets/plots/shape-four-arcs.svg" alt="四段弧线，依次为上升的凹弧、下降的凹弧、上升的凸弧、下降的凸弧"><figcaption>前两段向上弯，是凹弧。后两段向下弯，是凸弧。升降由 <MathFormula tex="f'" /> 的符号决定，弯曲方向由 <MathFormula tex="f''" /> 的符号决定，两者互不影响。 <a class="tc" :href="replay(2560)">42:40</a></figcaption></figure>
    <PurposeCard ask="怎样用式子说清楚曲线往哪边弯？">在曲线上取两点连成弦，比较弦的中点和曲线的高低。弦在上方，曲线就向下凹陷。</PurposeCard>
    <div class="definition">
      <p>设 <MathFormula tex="f(x)" /> 在区间 <MathFormula tex="I" /> 上连续，对 <MathFormula tex="I" /> 上任意两点 <MathFormula tex="x_1\ne x_2" />， <a class="tc" :href="replay(2262)">37:42</a> <a class="tc" :href="replay(2362)">39:22</a></p>
      <ul>
        <li>若恒有 <MathFormula tex="f\left(\frac{x_1+x_2}2\right)<\frac{f(x_1)+f(x_2)}2" />，则称 <MathFormula tex="f(x)" /> 在 <MathFormula tex="I" /> 上的图形是<strong>凹的</strong>。</li>
        <li>若恒有 <MathFormula tex="f\left(\frac{x_1+x_2}2\right)>\frac{f(x_1)+f(x_2)}2" />，则称 <MathFormula tex="f(x)" /> 在 <MathFormula tex="I" /> 上的图形是<strong>凸的</strong>。</li>
      </ul>
    </div>
    <p>可以借字形记忆。“凹”字中间低，“凸”字中间高。 <a class="tc" :href="replay(2285)">38:05</a> <a class="tc" :href="replay(2315)">38:35</a></p>
    <div class="pair">
      <figure><img src="../assets/plots/shape-chord-concave.svg" alt="凹弧上连接两点的弦在曲线上方，弦中点 M 高于弧上的点 P"><figcaption>凹弧。弦的中点 <MathFormula tex="M" /> 在上，曲线上的点 <MathFormula tex="P" /> 在下。 <a class="tc" :href="replay(2405)">40:05</a> <a class="tc" :href="replay(2435)">40:35</a></figcaption></figure>
      <figure><img src="../assets/plots/shape-chord-convex.svg" alt="凸弧上连接两点的弦在曲线下方，弦中点 M 低于弧上的点 P"><figcaption>凸弧。弦的中点 <MathFormula tex="M" /> 在下，曲线上的点 <MathFormula tex="P" /> 在上。</figcaption></figure>
    </div>
    <p>在图中，<MathFormula tex="P" /> 的高度是 <MathFormula tex="f\left(\frac{x_1+x_2}2\right)" />。<MathFormula tex="M" /> 的高度是梯形的中位线长，等于上底与下底的平均值 <MathFormula tex="\frac{f(x_1)+f(x_2)}2" />。 <a class="tc" :href="replay(2465)">41:05</a> <a class="tc" :href="replay(2495)">41:35</a></p>
    <p>补充：各类教材的名称并不统一。英文和优化算法中的 convex function（凸函数），对应这里图形为凹的情形。读其他资料时，先看它的不等号方向。</p>
  </section>

  <section id="second-derivative" data-group="曲线的凹凸性">
    <h2>定理 2 · 用二阶导数判断凹凸</h2>
    <PurposeCard ask="怎样不画弦，就知道曲线往哪边弯？">看二阶导数的正负。它反映切线斜率在增大还是减小，而斜率的变化方向就是曲线弯曲的方向。</PurposeCard>
    <div class="theorem">
      <h3>凹凸性的判定法</h3>
      <p><strong>条件。</strong><MathFormula tex="f(x)" /> 在区间 <MathFormula tex="I" /> 内的二阶导数存在。 <a class="tc" :href="replay(2584)">43:04</a> <a class="tc" :href="replay(2615)">43:35</a></p>
      <p><strong>结论。</strong></p>
      <ol>
        <li>若在 <MathFormula tex="I" /> 内 <MathFormula tex="f''(x)>0" />，则曲线在 <MathFormula tex="I" /> 上是凹的。</li>
        <li>若在 <MathFormula tex="I" /> 内 <MathFormula tex="f''(x)<0" />，则曲线在 <MathFormula tex="I" /> 上是凸的。</li>
      </ol>
    </div>
    <p>简记为<strong>正凹负凸</strong>。若区间带有端点，只要函数在端点处连续，二阶导数的符号只需在区间内部考察。 <a class="tc" :href="replay(2825)">47:05</a></p>
    <p>把定理 1 用在 <MathFormula tex="f'(x)" /> 上，就能看出原因。<MathFormula tex="f''(x)>0" /> 时 <MathFormula tex="f'(x)" /> 单调增加，切线的斜率从左到右不断变大，曲线随之向上弯。<MathFormula tex="f''(x)<0" /> 时 <MathFormula tex="f'(x)" /> 单调减少，曲线向下弯。 <a class="tc" :href="replay(2675)">44:35</a> <a class="tc" :href="replay(2705)">45:05</a> <a class="tc" :href="replay(2765)">46:05</a></p>
    <TangentSweep>补充图解。曲线是 <MathFormula tex="y=x^3-3x" />。从左往右拖动切点，在红色的凸弧上切线顺时针转，在蓝色的凹弧上切线逆时针转。留意 <MathFormula tex="x=-1" /> 和 <MathFormula tex="x=1" />，斜率为零，弯曲方向并没有改变。</TangentSweep>
    <h3>补充证明 · 两次用中值定理</h3>
    <p>只证（1）。任取 <MathFormula tex="I" /> 上两点 <MathFormula tex="x_1<x_2" />，记中点 <MathFormula tex="c=\frac{x_1+x_2}2" />，半长 <MathFormula tex="h=\frac{x_2-x_1}2" />。在左右两半上分别用拉格朗日中值定理，存在 <MathFormula tex="\xi_1\in(x_1,c)" />、<MathFormula tex="\xi_2\in(c,x_2)" />，使</p>
    <MathFormula display tex="\begin{aligned}f(x_2)-f(c)&=f'(\xi_2)h,\\f(c)-f(x_1)&=f'(\xi_1)h.\end{aligned}" />
    <p>两式相减，得</p>
    <MathFormula display tex="f(x_1)+f(x_2)-2f(c)=\left[f'(\xi_2)-f'(\xi_1)\right]h." />
    <p>由 <MathFormula tex="f''(x)>0" /> 和定理 1，<MathFormula tex="f'(x)" /> 单调增加。又因为 <MathFormula tex="\xi_1<\xi_2" />，右边为正，所以 <MathFormula tex="f(c)<\frac{f(x_1)+f(x_2)}2" />。这正是定义 1 中凹的条件。</p>
  </section>

  <section id="ex-concavity" data-group="曲线的凹凸性">
    <h2>例 7–9 · 求二阶导数，看符号</h2>
    <LessonExample label="例 7 · 对数曲线">
      <p>讨论曲线 <MathFormula tex="y=\ln\,x" /> 的凹凸性。 <a class="tc" :href="replay(2972)">49:32</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(0,+\infty)" />。 <a class="tc" :href="replay(3005)">50:05</a></p>
        <MathFormula display tex="y'=\frac1x,\qquad y''=-\frac1{x^2}<0." />
        <p>由定理 2，曲线在 <MathFormula tex="(0,+\infty)" /> 上是凸的。 <a class="tc" :href="replay(3035)">50:35</a></p>
        <figure><img src="../assets/plots/shape-log.svg" alt="对数曲线上三个点处的切线，从左到右越来越平缓"><figcaption>从左往右看三条绿色切线，斜率始终为正，但越来越小。曲线一直在上升，升得越来越慢。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 8 · 立方曲线">
      <p>讨论曲线 <MathFormula tex="y=x^3" /> 的凹凸性。 <a class="tc" :href="replay(3042)">50:42</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。 <a class="tc" :href="replay(3095)">51:35</a></p>
        <MathFormula display tex="y'=3x^2,\qquad y''=6x." />
        <p><MathFormula tex="x<0" /> 时 <MathFormula tex="y''<0" />，<MathFormula tex="x>0" /> 时 <MathFormula tex="y''>0" />。由定理 2，曲线在 <MathFormula tex="(-\infty,0]" /> 上是凸的，在 <MathFormula tex="[0,+\infty)" /> 上是凹的。 <a class="tc" :href="replay(3125)">52:05</a></p>
        <p>函数在 <MathFormula tex="x=0" /> 处连续，两个区间可以包括端点。写成开区间也正确。 <a class="tc" :href="replay(3155)">52:35</a> <a class="tc" :href="replay(3185)">53:05</a></p>
        <figure><img src="../assets/plots/shape-cube-bend.svg" alt="立方曲线在原点左侧为凸弧，右侧为凹弧"><figcaption>左侧红色弧向下弯，右侧蓝色弧向上弯，在原点处交接。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 9 · 立方根曲线">
      <p>讨论曲线 <MathFormula tex="y=\sqrt[3]x" /> 的凹凸性。 <a class="tc" :href="replay(3196)">53:16</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。当 <MathFormula tex="x\ne0" /> 时， <a class="tc" :href="replay(3245)">54:05</a> <a class="tc" :href="replay(3275)">54:35</a></p>
        <MathFormula display tex="y'=\frac13x^{-\frac23},\qquad y''=-\frac{2}{9\sqrt[3]{x^5}}." />
        <p><MathFormula tex="x<0" /> 时 <MathFormula tex="\sqrt[3]{x^5}<0" />，所以 <MathFormula tex="y''>0" />。<MathFormula tex="x>0" /> 时 <MathFormula tex="y''<0" />。由定理 2，曲线在 <MathFormula tex="(-\infty,0]" /> 上是凹的，在 <MathFormula tex="[0,+\infty)" /> 上是凸的。 <a class="tc" :href="replay(3335)">55:35</a> <a class="tc" :href="replay(3395)">56:35</a></p>
        <p><MathFormula tex="x=0" /> 时一阶和二阶导数都不存在，但函数有定义且连续，所以两个区间仍可包括端点。 <a class="tc" :href="replay(3365)">56:05</a></p>
        <figure><img src="../assets/plots/shape-cbrt-bend.svg" alt="立方根曲线在原点左侧为凹弧，右侧为凸弧"><figcaption>与例 8 正好相反，左侧蓝色弧是凹的，右侧红色弧是凸的。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="inflection" data-group="拐点">
    <h2>定义 2 · 拐点</h2>
    <PurposeCard ask="曲线从一种弯法变成另一种弯法，分界在哪里？">这个分界点叫拐点。例如用户数先加速增长、后减速增长，转折的时刻就对应一个拐点。</PurposeCard>
    <div class="definition">
      <p>设 <MathFormula tex="y=f(x)" /> 在区间 <MathFormula tex="I" /> 上连续，<MathFormula tex="x_0" /> 是 <MathFormula tex="I" /> 内的点。如果曲线 <MathFormula tex="y=f(x)" /> 经过点 <MathFormula tex="(x_0,f(x_0))" /> 时凹凸性发生了改变，则称点 <MathFormula tex="(x_0,f(x_0))" /> 是该曲线的<strong>拐点</strong>。 <a class="tc" :href="replay(3400)">56:40</a></p>
    </div>
    <p>例 8、例 9 的曲线都在 <MathFormula tex="(0,0)" /> 处改变凹凸性，<MathFormula tex="(0,0)" /> 就是它们的拐点。 <a class="tc" :href="replay(3425)">57:05</a> <a class="tc" :href="replay(3455)">57:35</a></p>
    <p><strong>拐点要写成坐标。</strong>应写“<MathFormula tex="(0,0)" /> 是拐点”，不能写“<MathFormula tex="x=0" /> 是拐点”。零点、驻点、极值点和最值点说的都是自变量的值，写成 <MathFormula tex="x=x_0" />。 <a class="tc" :href="replay(3515)">58:35</a> <a class="tc" :href="replay(3575)">59:35</a> <a class="tc" :href="replay(3605)">1:00:05</a></p>
  </section>

  <section id="inflection-necessary" data-group="拐点">
    <h2>定理 3 · 拐点的必要条件</h2>
    <PurposeCard ask="拐点可能藏在哪些地方？">只可能在二阶导数为零或不存在的地方。它把要检查的点缩小到几个，但每个点还要看两侧才能确定。</PurposeCard>
    <div class="theorem">
      <h3>拐点处的二阶导数</h3>
      <p><strong>条件。</strong>点 <MathFormula tex="(x_0,f(x_0))" /> 是曲线 <MathFormula tex="y=f(x)" /> 的拐点。 <a class="tc" :href="replay(3616)">1:00:16</a></p>
      <p><strong>结论。</strong><MathFormula tex="f''(x_0)=0" />，或 <MathFormula tex="f''(x_0)" /> 不存在。</p>
    </div>
    <p>凹弧对应 <MathFormula tex="f''(x)>0" />，凸弧对应 <MathFormula tex="f''(x)<0" />。从正变到负，中间要么经过零，要么在该点没有二阶导数。例 8 属于前一种，例 9 属于后一种。 <a class="tc" :href="replay(3665)">1:01:05</a> <a class="tc" :href="replay(3695)">1:01:35</a></p>
    <p><strong>逆命题不成立。</strong>满足 <MathFormula tex="f''(x_0)=0" /> 或 <MathFormula tex="f''(x_0)" /> 不存在的点，未必是拐点。 <a class="tc" :href="replay(3712)">1:01:52</a></p>
    <LessonExample label="板书例 · 两个反例">
      <p>考察曲线 <MathFormula tex="y=x^4" /> 和 <MathFormula tex="y=x^{\frac23}" /> 在 <MathFormula tex="x=0" /> 处的二阶导数，并判断 <MathFormula tex="(0,0)" /> 是否为拐点。 <a class="tc" :href="replay(3725)">1:02:05</a> <a class="tc" :href="replay(3802)">1:03:22</a></p>
      <template #solution>
        <p><strong>二阶导数为零，不是拐点。</strong> <a class="tc" :href="replay(3755)">1:02:35</a> <a class="tc" :href="replay(3796)">1:03:16</a></p>
        <MathFormula display tex="y=x^4,\quad y'=4x^3,\quad y''=12x^2,\quad y''(0)=0." />
        <p><MathFormula tex="x<0" /> 和 <MathFormula tex="x>0" /> 时都有 <MathFormula tex="y''>0" />，两侧都是凹的，<MathFormula tex="(0,0)" /> 不是拐点。</p>
        <p><strong>二阶导数不存在，也不是拐点。</strong>当 <MathFormula tex="x\ne0" /> 时， <a class="tc" :href="replay(3845)">1:04:05</a> <a class="tc" :href="replay(3856)">1:04:16</a></p>
        <MathFormula display tex="y=x^{\frac23},\quad y'=\frac23x^{-\frac13},\quad y''=-\frac{2}{9\sqrt[3]{x^4}}<0." />
        <p><MathFormula tex="x=0" /> 处二阶导数不存在。两侧都是凸的，<MathFormula tex="(0,0)" /> 也不是拐点。</p>
        <div class="pair">
          <figure><img src="../assets/plots/shape-fourth-power.svg" alt="四次幂曲线在原点两侧都是凹弧"><figcaption><MathFormula tex="y=x^4" />。原点附近很平，但左右两侧都向上弯。</figcaption></figure>
          <figure><img src="../assets/plots/shape-cusp-bend.svg" alt="三分之二次幂曲线在原点有尖点，两侧都是凸弧"><figcaption><MathFormula tex="y=x^{\frac23}" />。原点是尖点，左右两侧都向下弯。</figcaption></figure>
        </div>
      </template>
    </LessonExample>
  </section>

  <section id="inflection-steps" data-group="拐点">
    <h2>方法 · 求凹凸区间和拐点的三步</h2>
    <PurposeCard ask="怎样把凹弧、凸弧和拐点一次找全？">步骤与求单调区间相同，只是把一阶导数换成二阶导数，最后多写一步拐点的坐标。</PurposeCard>
    <div class="theorem">
      <h3>判断凹凸性与拐点的步骤</h3>
      <ol>
        <li>确定函数的定义域。 <a class="tc" :href="replay(3875)">1:04:35</a></li>
        <li>求 <MathFormula tex="f''(x)" />，找出 <MathFormula tex="f''(x)=0" /> 的点和 <MathFormula tex="f''(x)" /> 不存在的点。</li>
        <li>用这些点把定义域分成小区间，在每个小区间上讨论 <MathFormula tex="f''(x)" /> 的符号，得出凹、凸区间和拐点。 <a class="tc" :href="replay(3905)">1:05:05</a></li>
      </ol>
    </div>
    <p>若某点两侧的 <MathFormula tex="f''(x)" /> 异号，且函数在该点连续，它对应的曲线上的点就是拐点。</p>
  </section>

  <section id="ex-xexp" data-group="拐点">
    <h2>例 10 · 一个拐点</h2>
    <LessonExample label="例 10 · 多项式乘指数函数">
      <p>求曲线 <MathFormula tex="y=xe^{-x}" /> 的拐点。 <a class="tc" :href="replay(3910)">1:05:10</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。 <a class="tc" :href="replay(3965)">1:06:05</a> <a class="tc" :href="replay(3995)">1:06:35</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^{-x}-xe^{-x},\\y''&=(x-2)e^{-x}=\frac{x-2}{e^x}.\end{aligned}" />
        <p>令 <MathFormula tex="y''=0" />，得 <MathFormula tex="x=2" />。分母恒为正，只看 <MathFormula tex="x-2" /> 的符号。 <a class="tc" :href="replay(4025)">1:07:05</a></p>
        <SignTable :rows="signs.xexp" caption="例 10 的符号表" />
        <p>由定理 2，曲线在 <MathFormula tex="(-\infty,2]" /> 上是凸的，在 <MathFormula tex="[2,+\infty)" /> 上是凹的。两侧凹凸性不同，拐点为 <MathFormula tex="(2,2e^{-2})" />。 <a class="tc" :href="replay(4175)">1:09:35</a> <a class="tc" :href="replay(4205)">1:10:05</a> <a class="tc" :href="replay(4235)">1:10:35</a></p>
        <figure><img src="../assets/plots/shape-x-exp.svg" alt="曲线上升后下降，在横坐标 2 处由凸变凹，之后贴近横轴"><figcaption>红色凸弧越过最高点后继续下降，到标出的点处转为蓝色凹弧。拐点在下降途中，不是最高点。 <a class="tc" :href="replay(4238)">1:10:38</a> <a class="tc" :href="replay(4250)">1:10:50</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="ex-quartic" data-group="拐点">
    <h2>例 11 · 两个拐点</h2>
    <LessonExample label="例 11 · 四次多项式">
      <p>求曲线 <MathFormula tex="f(x)=x^4-2x^3+1" /> 的凹、凸区间和拐点。 <a class="tc" :href="replay(4265)">1:11:05</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。 <a class="tc" :href="replay(4295)">1:11:35</a> <a class="tc" :href="replay(4325)">1:12:05</a></p>
        <MathFormula display tex="\begin{aligned}f'(x)&=4x^3-6x^2,\\f''(x)&=12x^2-12x=12x(x-1).\end{aligned}" />
        <p>令 <MathFormula tex="f''(x)=0" />，得 <MathFormula tex="x=0" /> 和 <MathFormula tex="x=1" />。 <a class="tc" :href="replay(4355)">1:12:35</a></p>
        <SignTable :rows="signs.quartic" caption="例 11 的符号表" />
        <p>由定理 2，曲线在 <MathFormula tex="(-\infty,0]" /> 和 <MathFormula tex="[1,+\infty)" /> 上是凹的，在 <MathFormula tex="[0,1]" /> 上是凸的。拐点为 <MathFormula tex="(0,1)" /> 和 <MathFormula tex="(1,0)" />。 <a class="tc" :href="replay(4475)">1:14:35</a> <a class="tc" :href="replay(4505)">1:15:05</a> <a class="tc" :href="replay(4580)">1:16:20</a></p>
        <figure><img src="../assets/plots/shape-quartic.svg" alt="曲线下降，依次经过凹弧、凸弧、凹弧，两个拐点为（0，1）和（1，0）"><figcaption>颜色依次为蓝、红、蓝，在 <MathFormula tex="(0,1)" /> 和 <MathFormula tex="(1,0)" /> 两处变化。两个拐点都在下降途中。 <a class="tc" :href="replay(4595)">1:16:35</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="ex-five-thirds" data-group="拐点">
    <h2>例 12 · 二阶导数不存在的拐点</h2>
    <LessonExample label="例 12 · 含分数次幂的曲线">
      <p>求曲线 <MathFormula tex="f(x)=(x-1)x^{\frac53}" /> 的凹、凸区间和拐点。 <a class="tc" :href="replay(4612)">1:16:52</a></p>
      <template #solution>
        <p>定义域为 <MathFormula tex="(-\infty,+\infty)" />。先展开成 <MathFormula tex="f(x)=x^{\frac83}-x^{\frac53}" />，再求导。 <a class="tc" :href="replay(4655)">1:17:35</a> <a class="tc" :href="replay(4685)">1:18:05</a></p>
        <MathFormula display tex="\begin{aligned}f'(x)&=\frac83x^{\frac53}-\frac53x^{\frac23},\\[3pt]f''(x)&=\frac{40}9x^{\frac23}-\frac{10}9x^{-\frac13}\\[3pt]&=\frac{10}9\cdot\frac{4x-1}{\sqrt[3]x}\quad(x\ne0).\end{aligned}" />
        <p><MathFormula tex="x=\frac14" /> 时 <MathFormula tex="f''(x)=0" />，<MathFormula tex="x=0" /> 时 <MathFormula tex="f''(x)" /> 不存在。 <a class="tc" :href="replay(4745)">1:19:05</a></p>
        <SignTable :rows="signs.fiveThirds" caption="例 12 的符号表" />
        <p>判断符号时，分子和分母都要看。<MathFormula tex="x<0" /> 时两者都为负，商为正。 <a class="tc" :href="replay(4805)">1:20:05</a></p>
        <p>曲线在 <MathFormula tex="(-\infty,0]" /> 和 <MathFormula tex="\left[\frac14,+\infty\right)" /> 上是凹的，在 <MathFormula tex="\left[0,\frac14\right]" /> 上是凸的。 <a class="tc" :href="replay(4865)">1:21:05</a></p>
        <p>再算拐点的纵坐标。 <a class="tc" :href="replay(4905)">1:21:45</a></p>
        <MathFormula display tex="f\left(\frac14\right)=-\frac34\left(\frac14\right)^{\frac53}=-\frac{3\sqrt[3]4}{64}." />
        <p>拐点为 <MathFormula tex="(0,0)" /> 和 <MathFormula tex="\left(\frac14,-\frac{3\sqrt[3]4}{64}\right)" />。</p>
        <figure><img src="../assets/plots/shape-five-thirds.svg" alt="曲线在原点和四分之一处改变弯曲方向，中间一小段是凸弧"><figcaption>红色凸弧夹在 <MathFormula tex="x=0" /> 与 <MathFormula tex="x=\frac14" /> 之间，很短，单靠目测容易漏掉。 <a class="tc" :href="replay(4936)">1:22:16</a> <a class="tc" :href="replay(4948)">1:22:28</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="ex-convex-inequality" data-group="拐点">
    <h2>例 13 · 用凹凸性证明不等式</h2>
    <PurposeCard ask="含有两个变量的不等式，怎样只用一个函数证明？">若式子里出现两数的平均值，就试着对照凹凸性的定义。找到合适的函数，验证它的二阶导数即可。</PurposeCard>
    <div class="theorem">
      <h3>由凹凸性得到不等式</h3>
      <p><strong>条件。</strong>在区间 <MathFormula tex="I" /> 内 <MathFormula tex="f''(t)>0" />，<MathFormula tex="x,y\in I" /> 且 <MathFormula tex="x\ne y" />。</p>
      <p><strong>结论。</strong></p>
      <MathFormula display tex="\frac{f(x)+f(y)}2>f\left(\frac{x+y}2\right)." />
      <p>若 <MathFormula tex="f''(t)<0" />，不等号反向。</p>
    </div>
    <LessonExample label="例 13 · 两个变量的对数不等式">
      <p>设 <MathFormula tex="x>0" />，<MathFormula tex="y>0" />，且 <MathFormula tex="x\ne y" />。证明 <a class="tc" :href="replay(4956)">1:22:36</a></p>
      <MathFormula display tex="x\,\ln\,x+y\,\ln\,y>(x+y)\ln\,\frac{x+y}2." />
      <template #solution>
        <p><strong>找函数。</strong>右边含有 <MathFormula tex="\frac{x+y}2" />，与定义 1 对照，两边同除以 2。 <a class="tc" :href="replay(4985)">1:23:05</a> <a class="tc" :href="replay(5045)">1:24:05</a></p>
        <MathFormula display tex="\frac{x\,\ln\,x+y\,\ln\,y}2>\frac{x+y}2\,\ln\,\frac{x+y}2." />
        <p>左边是两个函数值的平均，右边是平均值处的函数值，所以设 <MathFormula tex="f(t)=t\,\ln\,t" />，<MathFormula tex="t\in(0,+\infty)" />。 <a class="tc" :href="replay(5060)">1:24:20</a></p>
        <p><strong>判断凹凸。</strong> <a class="tc" :href="replay(5105)">1:25:05</a></p>
        <MathFormula display tex="f'(t)=1+\ln\,t,\qquad f''(t)=\frac1t>0." />
        <p>由定理 2，曲线在 <MathFormula tex="(0,+\infty)" /> 上是凹的。由定义 1，对任意不相等的正数 <MathFormula tex="x,y" />， <a class="tc" :href="replay(5135)">1:25:35</a> <a class="tc" :href="replay(5165)">1:26:05</a></p>
        <MathFormula display tex="\frac{f(x)+f(y)}2>f\left(\frac{x+y}2\right)." />
        <p>代入 <MathFormula tex="f(t)=t\,\ln\,t" />，两边同乘以 2，就得到要证的不等式。 <a class="tc" :href="replay(5190)">1:26:30</a></p>
        <figure><img src="../assets/plots/shape-t-log.svg" alt="凹曲线 t ln t 上连接两点的弦，弦中点 M 高于曲线上的点 P"><figcaption><MathFormula tex="M" /> 的高度是 <MathFormula tex="\frac{x\,\ln\,x+y\,\ln\,y}2" />，<MathFormula tex="P" /> 的高度是 <MathFormula tex="\frac{x+y}2\,\ln\,\frac{x+y}2" />。弦在曲线上方，所以 <MathFormula tex="M" /> 高于 <MathFormula tex="P" />。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="programming" data-group="程序应用">
    <h2>程序应用 · 动画会不会倒退，何时开始减速</h2>
    <LessonExample label="程序题 · 检查缓动曲线">
      <p>界面动画用 <MathFormula tex="p(t)" /> 表示时刻 <MathFormula tex="t" /> 的完成比例，<MathFormula tex="0\le t\le1" />，<MathFormula tex="p(0)=0" />，<MathFormula tex="p(1)=1" />。现有两条候选曲线。</p>
      <MathFormula display tex="p_1(t)=3t^2-2t^3,\qquad p_2(t)=3t^3-2t^2." />
      <p>进度条要求动画始终向前。写一段 Python 程序，对形如 <MathFormula tex="p(t)=at^3+bt^2+ct" />（<MathFormula tex="a\ne0" />）的曲线，输出它在 <MathFormula tex="[0,1]" /> 上的前进和倒退区间，以及速度由增转减或由减转增的时刻。判断哪一条可以用于进度条。</p>
      <template #solution>
        <p>位置是否前进，看 <MathFormula tex="p'(t)" /> 的符号。速度增大还是减小，看 <MathFormula tex="p''(t)" /> 的符号，转变的时刻就是拐点的横坐标。</p>
        <MathFormula display tex="p'(t)=3at^2+2bt+c,\qquad p''(t)=6at+2b." />
        <p>程序照求单调区间的三步进行。定义域是 <MathFormula tex="[0,1]" />。求出 <MathFormula tex="p'(t)" /> 在内部的零点，用它们分段。每段内符号不变，只需检查中点。<MathFormula tex="p''(t)" /> 是一次函数，在 <MathFormula tex="t=-\frac{b}{3a}" /> 处变号。</p>
        <pre><code>from math import sqrt

def inspect(a, b, c=0):
    q = b*b - 3*a*c
    roots = {(-b + s*sqrt(q)) / (3*a)
             for s in (-1, 1)} if q >= 0 else set()
    cuts = [0, *sorted(t for t in roots if 0 &lt; t &lt; 1), 1]
    for left, right in zip(cuts, cuts[1:]):
        t = (left + right) / 2
        speed = 3*a*t*t + 2*b*t + c
        word = "前进" if speed > 0 else "倒退"
        print(f"{left:.3f} 到 {right:.3f} {word}")
    turn = -b / (3*a)
    if 0 &lt; turn &lt; 1:
        word = "先加速后减速" if a &lt; 0 else "速度先减后增"
        print(f"拐点 t={turn:.3f}，{word}")

inspect(-2, 3)
inspect(3, -2)</code></pre>
        <p>第一条曲线在整段上前进，在 <MathFormula tex="t=0.5" /> 处由加速转为减速，适合用作进度条。第二条在 <MathFormula tex="0" /> 到 <MathFormula tex="\frac49" /> 之间倒退，之后才前进，会让进度变成负数。它适合表现“先后撤再冲出”的效果。</p>
        <figure><img src="../assets/plots/shape-easing.svg" alt="蓝色实线从 0 平稳上升到 1，红色虚线先降到横轴下方再上升到 1"><figcaption>蓝色实线是 <MathFormula tex="p_1" />，<MathFormula tex="A" /> 是拐点 <MathFormula tex="\left(\frac12,\frac12\right)" />。红色虚线是 <MathFormula tex="p_2" />，<MathFormula tex="B" /> 是最低点，横坐标 <MathFormula tex="\frac49" /> 是倒退与前进的分界。</figcaption></figure>
        <p>逐帧采样也能发现倒退，但采样太稀时可能漏掉很短的一段。用导数的零点分段，就不会遗漏。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.shape :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.shape :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
.shape figure:not(.tangent-sweep) { width: min(100%, 280px); margin: 1em 0; }
.shape figure.wide:has(> img) { width: 100%; max-width: 560px; }
.shape img { display: block; width: 100%; height: auto; }
.shape figure:not(.tangent-sweep) figcaption { margin-top: 2px; padding: 0 8px 8px; color: var(--muted); font-size: 14px; line-height: 1.65; }
.shape li + li { margin-top: .4em; }
.shape .theorem > p + p { margin-top: .45em; }
.shape .theorem > ol, .shape .definition > ul { margin: .4em 0 0; }
.shape .definition > p { margin: 0; }
.pair { display: flex; flex-wrap: wrap; gap: 0 24px; }
.pair figure { flex: 0 1 280px; }
@media (max-width: 480px) {
  .shape .lesson-example, .shape .theorem, .shape .definition { padding-inline: 10px; }
  .shape :deep(.solution-body) { padding-inline: 8px; }
  .shape :deep(.display-formula) { font-size: 15px; }
  .shape ol, .shape ul { padding-left: 1.4em; }
  .reader-content .shape pre { padding-inline: 6px; font-size: 13px; }
}
</style>
