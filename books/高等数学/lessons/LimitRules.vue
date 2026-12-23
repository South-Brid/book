<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=6&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="arithmetic" data-group="四则运算法则">
    <h2>定理 1 · 极限的四则运算</h2>
    <PurposeCard ask="复杂式子的极限，能不能拆开一部分一部分地求？">可以，前提是每一部分的极限都存在，且分母的极限不为零。有了它，就不必每道题都回到定义。</PurposeCard>
    <div class="theorem"><h3>四则运算法则</h3>
          <p>在同一趋近过程中，先确认 <MathFormula tex="\lim f(x)=A" />、<MathFormula tex="\lim g(x)=B" /> 都存在且有限。此时可以分别求极限，再做下列运算。<a class="tc" :href="replay(79)">01:19</a></p>
          <p>和与差　<MathFormula tex="\lim(f\pm g)=A\pm B" /></p>
          <p>积　<MathFormula tex="\lim(fg)=AB" /></p>
          <p>商　<MathFormula tex="\lim\frac{f}{g}=\frac{A}{B}" />，另须 <MathFormula tex="B\ne0" />。</p>
        </div>
    <LessonExample label="板书辨析">
      <p>能否对 <MathFormula tex="\lim_{x\to0}(\frac1x-\frac1{\sin x})" /> 直接使用差的极限法则？说明理由。</p>
      <small><a class="tc" :href="replay(256)">04:16</a></small>
      <template #solution>
        <p>为什么先检查条件？当 <MathFormula tex="x\to0" /> 时，<MathFormula tex="\frac1x" /> 和 <MathFormula tex="\frac1{\sin x}" /> 都没有有限极限。因此求 <MathFormula tex="\lim_{x\to0}\left(\frac1x-\frac1{\sin x}\right)" /> 时，不能拆成两个极限相减。即使只从右边靠近，<MathFormula tex="+\infty-(+\infty)" /> 也无法决定差值。<a class="tc" :href="replay(256)">04:16</a></p>
      </template>
    </LessonExample>
    <h3>推论 1、2 · 常数、乘方与开方</h3>
    <p><b>常数因子。</b> 对固定常数 <MathFormula tex="k" />，有 <MathFormula tex="\lim(kf)=kA" />。这是乘积法则，因为常数本身的极限就是 <MathFormula tex="k" />。</p>
    <p><b>正整数次幂与根式。</b> 若 <MathFormula tex="n\in\mathbb N^+" />，则 <MathFormula tex="\lim f^n=A^n" />；在实数根式有定义的范围内，<MathFormula tex="\lim\sqrt[n]{f}=\sqrt[n]{A}" />。偶次根要求被开方数非负。例如立方就是三个相同因子的积。<a class="tc" :href="replay(439)">07:19</a></p>
  </section>

  <section id="substitution" data-group="四则运算法则">
    <h2>例 1–3 · 什么时候可以直接代入？</h2>
    <LessonExample label="例 1">
      <p>用幂与根式的极限法则证明正有理数幂的代入公式，并分别求 <MathFormula tex="\lim_{x\to3}x^4" />、<MathFormula tex="\lim_{x\to4}\sqrt{x}" />、<MathFormula tex="\lim_{x\to1}x^{\frac32}" />。</p>
      <small><a class="tc" :href="replay(507)">08:27</a></small>
      <template #solution>
        <p>由 <MathFormula tex="\lim_{x\to x_0}x=x_0" /> 和幂、根式推论，在相应实数定义域内得到 <MathFormula tex="\lim_{x\to x_0}x^\alpha=x_0^\alpha" />（这里 <MathFormula tex="\alpha" /> 是正有理数）。若 <MathFormula tex="\alpha=\frac pq" />，就先开 <MathFormula tex="q" /> 次方，再取 <MathFormula tex="p" /> 次幂。原例分别代入：<a class="tc" :href="replay(507)">08:27</a></p>
        <p><MathFormula tex="\lim_{x\to3}x^4=81" />，<MathFormula tex="\lim_{x\to4}\sqrt{x}=2" />，<MathFormula tex="\lim_{x\to1}x^{3/2}=1" />。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 2">
      <p>设 <MathFormula tex="P" /> 是多项式，证明 <MathFormula tex="\lim_{x\to x_0}P(x)=P(x_0)" />。再计算 <MathFormula tex="\lim_{x\to4}(x^2+x+2)" /> 和 <MathFormula tex="\lim_{x\to-1}(x^3-6x)" />。</p>
      <small><a class="tc" :href="replay(615)">10:15</a></small>
      <template #solution>
        <p>每一项都能取极限，再用有限项的和法则，所以对多项式 <MathFormula tex="P" />，有 <MathFormula tex="\lim_{x\to x_0}P(x)=P(x_0)" />。例如 <MathFormula tex="\lim_{x\to4}(x^2+x+2)=16+4+2=22" />；<MathFormula tex="\lim_{x\to-1}(x^3-6x)=-1+6=5" />。<a class="tc" :href="replay(615)">10:15</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 3">
      <p>求 <MathFormula tex="\lim_{x\to1}\frac{2x^2-x+3}{x+1}" />。</p>
      <small><a class="tc" :href="replay(678)">11:18</a></small>
      <template #solution>
        <p>先算分母在 <MathFormula tex="x=1" /> 时等于 <MathFormula tex="2" />，满足商法则。分子和分母分别代入：<a class="tc" :href="replay(678)">11:18</a></p>
        <MathFormula display tex="\lim_{x\to1}\frac{2x^2-x+3}{x+1}=\frac{2\cdot1^2-1+3}{1+1}=\frac42=2" />
        <p>一般地，若 <MathFormula tex="P,Q" /> 为多项式且 <MathFormula tex="Q(x_0)\ne0" />，则 <MathFormula tex="\lim_{x\to x_0}\frac{P(x)}{Q(x)}=\frac{P(x_0)}{Q(x_0)}" />。分母在该点为零时，转看下面两题。<a class="tc" :href="replay(718)">11:58</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="factoring" data-group="未定式的变形">
    <h2>例 4、5 · 同一个分母</h2>
    <LessonExample label="例 4">
      <p>求 <MathFormula tex="\lim_{x\to1}\frac{2x-3}{x^2-5x+4}" />，并分别说明从左右两侧靠近时的情形。</p>
      <small><a class="tc" :href="replay(838)">13:58</a></small>
      <template #solution>
        <p>展开 <MathFormula tex="(x+m)(x+n)=x^2+(m+n)x+mn" />。本题要找和为 <MathFormula tex="-5" />、积为 <MathFormula tex="4" /> 的两个数，就是 <MathFormula tex="-1" /> 和 <MathFormula tex="-4" />。所以 <MathFormula tex="x^2-5x+4=(x-1)(x-4)" />。代入 <MathFormula tex="x=1" /> 得零，也提示 <MathFormula tex="x-1" /> 是一个因子。</p>
        <p>分子趋于 <MathFormula tex="-1" />，没有因子 <MathFormula tex="x-1" /> 可约。倒过来看，<MathFormula tex="\frac{x^2-5x+4}{2x-3}\to0" />；由无穷小与倒数的关系，原式的绝对值趋于 <MathFormula tex="+\infty" />。<a class="tc" :href="replay(838)">13:58</a></p>
        <p>再定符号。在 <MathFormula tex="1" /> 附近，<MathFormula tex="\frac{2x-3}{x-4}\to\frac13&gt;0" />，原式还乘着 <MathFormula tex="\frac1{x-1}" />。因此左极限是 <MathFormula tex="-\infty" />，右极限是 <MathFormula tex="+\infty" />。按上一课的记法可说原式是无穷大；它没有有限双侧极限。</p>
        <figure class="example-plot"><img src="../assets/plots/limit-rules-pole.svg" alt="靠近竖直虚线 x=1 时，例 4 的左支向下、右支向上无限延伸。"><figcaption>例 4　从左右靠近虚线，曲线分别向下和向上无限延伸。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 5">
      <p>求 <MathFormula tex="\lim_{x\to1}\frac{x-1}{x^2-5x+4}" />。</p>
      <small><a class="tc" :href="replay(900)">15:00</a></small>
      <template #solution>
        <p>因为 <MathFormula tex="(-1)+(-4)=-5" />，<MathFormula tex="(-1)(-4)=4" />，所以 <MathFormula tex="x^2-5x+4=(x-1)(x-4)" />。</p>
        <p>趋近过程中 <MathFormula tex="x\ne1" />，所以才能约去非零的公因子，再用商法则。<a class="tc" :href="replay(900)">15:00</a></p>
        <MathFormula display tex="\lim_{x\to1}\frac{x-1}{(x-1)(x-4)}=\lim_{x\to1}\frac1{x-4}=-\frac13" />
        <figure class="example-plot"><img src="../assets/plots/limit-rules-hole.svg" alt="例 5 的两侧曲线趋于同一个空心点，横坐标为 1，纵坐标为负三分之一。"><figcaption>例 5　空心点是 <MathFormula tex="(1,-\frac13)" />。两侧趋于同一高度，原式在这一点没有定义。<a class="tc" :href="replay(1020)">17:00</a></figcaption></figure>
        <table><thead><tr><th>多项式之商在有限点的情形</th><th>下一步</th></tr></thead><tbody>
              <tr><td><MathFormula tex="Q(x_0)\ne0" /></td><td>直接代入，见例 3。</td></tr>
              <tr><td><MathFormula tex="Q(x_0)=0,\ P(x_0)\ne0" /></td><td>绝对值趋于无穷，再分左右定符号，见例 4。</td></tr>
              <tr><td><MathFormula tex="Q(x_0)=P(x_0)=0" /></td><td>寻找公因子，约去后重新检查分母，见例 5。<a class="tc" :href="replay(1077)">17:57</a></td></tr>
            </tbody></table>
      </template>
    </LessonExample>
  </section>

  <section id="conjugate" data-group="未定式的变形">
    <h2>例 6 · 根式的商</h2>
    <LessonExample label="例 6">
      <p>求 <MathFormula tex="\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}" />。</p>
      <small><a class="tc" :href="replay(1140)">19:00</a></small>
      <template #solution>
        <p>代入得到 <MathFormula tex="\frac00" /> 型。想得到因子 <MathFormula tex="x" />，可以用平方差公式：根号差乘对应的和，得到 <MathFormula tex="(\sqrt{1+x}-1)(\sqrt{1+x}+1)=(1+x)-1=x" />。<a class="tc" :href="replay(1140)">19:00</a></p>
        <p>分子和分母同乘 <MathFormula tex="\sqrt{1+x}+1" />。在 <MathFormula tex="x\ne0" /> 的邻域内约去 <MathFormula tex="x" />，剩下的分母趋于 <MathFormula tex="2" />，这时才可代入。<a class="tc" :href="replay(1197)">19:57</a></p>
        <MathFormula display tex="\frac{\sqrt{1+x}-1}{x}=\frac{x}{x(\sqrt{1+x}+1)}=\frac1{\sqrt{1+x}+1}\ \longrightarrow\ \frac12" />
      </template>
    </LessonExample>
  </section>

  <section id="leading-terms" data-group="未定式的变形">
    <h2>例 7 · 无穷远处的有理函数</h2>
    <LessonExample label="例 7">
      <p>分别求下列三个有理函数在 <MathFormula tex="x\to+\infty" /> 时的极限。</p><ol><li><MathFormula tex="\frac{x^3+4x^2+2}{5x^2-1}" /></li><li><MathFormula tex="\frac{3x^2-2x-1}{x^3-x^2+5}" /></li><li><MathFormula tex="\frac{3x^2+4x+2}{7x^2+5x-3}" /></li></ol>
      <small><a class="tc" :href="replay(1379)">22:59</a></small>
      <template #solution>
        <p>下面三问都取 <MathFormula tex="x\to+\infty" />。把分子、分母同除以适当的 <MathFormula tex="x" /> 的幂，低次项就变成趋于零的项。</p>
        <table><thead><tr><th>原式</th><th>化简后怎样判断</th></tr></thead><tbody>
              <tr><td><MathFormula tex="\frac{x^3+4x^2+2}{5x^2-1}" /></td><td>同除以 <MathFormula tex="x^3" />，分子趋于 <MathFormula tex="1" />，分母 <MathFormula tex="\frac5x-\frac1{x^3}\to0^+" />，故趋于 <MathFormula tex="+\infty" />。<a class="tc" :href="replay(1379)">22:59</a></td></tr>
              <tr><td><MathFormula tex="\frac{3x^2-2x-1}{x^3-x^2+5}" /></td><td>同除以 <MathFormula tex="x^3" />，分子趋于 <MathFormula tex="0" />，分母趋于 <MathFormula tex="1" />，商趋于 <MathFormula tex="0" />。<a class="tc" :href="replay(1453)">24:13</a></td></tr>
              <tr><td><MathFormula tex="\frac{3x^2+4x+2}{7x^2+5x-3}" /></td><td>同除以 <MathFormula tex="x^2" />，分子趋于 <MathFormula tex="3" />，分母趋于 <MathFormula tex="7" />，商趋于 <MathFormula tex="\frac37" />。<a class="tc" :href="replay(1539)">25:39</a></td></tr>
            </tbody></table>
        <p>一般地，设分子、分母的次数分别为 <MathFormula tex="n,m" />，首项系数为 <MathFormula tex="a,b" />。比值的主要部分是 <MathFormula tex="\frac ab x^{n-m}" />：同次取首项系数比；分子次数低，趋于 <MathFormula tex="0" />；分子次数高，绝对值趋于无穷，再看符号。<a class="tc" :href="replay(1596)">26:36</a></p>
        <details><summary>同样的方法用到数列，以及它的适用范围</summary>
              <p>取 <MathFormula tex="n\to\infty" />，三个对照是 <MathFormula tex="\frac{n^2+n}{2n^2-6}\to\frac12" />、<MathFormula tex="\frac{n^3}{n+5}\to+\infty" />、<MathFormula tex="\frac{2n-1}{n^2+n}\to0" />。<a class="tc" :href="replay(1779)">29:39</a></p>
              <p>若 <MathFormula tex="x\to1" />，<MathFormula tex="\frac{x^2+x}{2x^2-x+8}\to\frac29" />，这时要把所有项代入。若 <MathFormula tex="x\to+\infty" />，<MathFormula tex="\frac{x}{x^2+5}\to0" />，这时才能用次数比较。<a class="tc" :href="replay(1898)">31:38</a></p>
            </details>
      </template>
    </LessonExample>
  </section>

  <section id="growing-sum" data-group="未定式的变形">
    <h2>例 8 · 数列求和</h2>
    <LessonExample label="例 8">
      <p>求 <MathFormula tex="\lim_{n\to\infty}\left(\frac1{n^2}+\frac2{n^2}+\cdots+\frac n{n^2}\right)" />。</p>
      <small><a class="tc" :href="replay(1955)">32:35</a></small>
      <template #solution>
        <p>先提出公共因子，把分子认成前 <MathFormula tex="n" /> 个正整数的和。<a class="tc" :href="replay(1955)">32:35</a></p>
        <MathFormula display tex="\frac1{n^2}\sum_{k=1}^n k=\frac{n(n+1)}{2n^2}=\frac12+\frac1{2n}\ \longrightarrow\ \frac12" />
        <p>固定 <MathFormula tex="k" /> 时，<MathFormula tex="\frac{k}{n^2}\to0" />，可是项数也在增加。四则法则只保证固定有限项可以逐项取极限；本题先求和，得到的极限为 <MathFormula tex="\frac12" />。<a class="tc" :href="replay(2075)">34:35</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="radical-difference" data-group="未定式的变形">
    <h2>例 9 · 两个根式的差</h2>
    <LessonExample label="例 9">
      <p>求 <MathFormula tex="x\to+\infty" /> 时 <MathFormula tex="\sqrt{x^2+x+1}-\sqrt{x^2-x+1}" /> 的极限。</p>
      <small><a class="tc" :href="replay(2178)">36:18</a></small>
      <template #solution>
        <p>两项都趋于 <MathFormula tex="+\infty" />，先乘除以共轭和。分子里的平方项和常数项抵消，只剩 <MathFormula tex="2x" />。<a class="tc" :href="replay(2178)">36:18</a></p>
        <MathFormula display tex="\frac{(x^2+x+1)-(x^2-x+1)}{\sqrt{x^2+x+1}+\sqrt{x^2-x+1}}=\frac{2x}{\sqrt{x^2+x+1}+\sqrt{x^2-x+1}}" />
        <p>再同除以 <MathFormula tex="x" />。由于此处最终 <MathFormula tex="x&gt;0" />，有 <MathFormula tex="\sqrt{x^2}=|x|=x" />。分母两项除以 <MathFormula tex="x" /> 后都趋于 <MathFormula tex="1" />，所以极限为 <MathFormula tex="\frac{2}{1+1}=1" />。<a class="tc" :href="replay(2297)">38:17</a></p>
        <p>若改为 <MathFormula tex="x\to-\infty" />，开出根号得到的是 <MathFormula tex="|x|=-x" />。分子除以 <MathFormula tex="|x|" /> 就得到 <MathFormula tex="-2" />，同一个根式差此时趋于 <MathFormula tex="-1" />。<a class="tc" :href="replay(2360)">39:20</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="parameters" data-group="未定式的变形">
    <h2>例 10 · 从有限极限反求参数</h2>
    <LessonExample label="例 10">
      <p>已知 <MathFormula tex="\lim_{x\to3}\frac{x^2-2x+k}{x-3}=l" />，求常数 <MathFormula tex="k,l" />。</p>
      <small><a class="tc" :href="replay(2417)">40:17</a></small>
      <template #solution>
        <p>分母趋于零，商却趋于有限值。根据乘积法则，分子等于“商乘分母”，所以它必须趋于 <MathFormula tex="l\cdot0=0" />。<a class="tc" :href="replay(2417)">40:17</a></p>
        <p>先定 <MathFormula tex="k" />：多项式直接代入，<MathFormula tex="9-6+k=0" />，解得 <MathFormula tex="k=-3" />。再定 <MathFormula tex="l" />：<MathFormula tex="x^2-2x-3=(x-3)(x+1)" />，在 <MathFormula tex="x\ne3" /> 时约分得到 <MathFormula tex="x+1" />，故 <MathFormula tex="l=4" />。<a class="tc" :href="replay(2656)">44:16</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="composition" data-group="复合函数的极限">
    <h2>定理 2 · 复合函数的极限与例 11</h2>
    <PurposeCard ask="函数套着函数，极限怎样求？">先求里层趋于多少，再看外层在那里的极限。换元求极限的依据就是它。</PurposeCard>
    <div class="theorem"><h3>复合函数的极限运算法则</h3>
          <p>设复合式在趋近过程中有定义。若内层 <MathFormula tex="g(x)\to u_0" />、外层 <MathFormula tex="\lim_{u\to u_0}f(u)=A" />，并且在充分靠近目标时内层始终满足 <MathFormula tex="g(x)\ne u_0" />，则 <MathFormula tex="f(g(x))\to A" />。最后一个条件保证内层的输出落在外层极限检查的去心邻域里。<a class="tc" :href="replay(2719)">45:19</a></p>
        </div>
    <LessonExample label="例 11">
      <p>求 <MathFormula tex="\lim_{x\to+\infty}\sin\frac1{x+1}" />。</p>
      <small><a class="tc" :href="replay(2788)">46:28</a></small>
      <template #solution>
        <p>令 <MathFormula tex="u=\frac1{x+1}" />。当 <MathFormula tex="x\to+\infty" /> 时，<MathFormula tex="u\to0^+" /> 且始终非零；外层有 <MathFormula tex="\lim_{u\to0}\sin u=0" />。按定理 2，原极限等于 <MathFormula tex="0" />。<a class="tc" :href="replay(2788)">46:28</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="programming" data-group="程序应用">
    <h2>程序应用 · 根号差的浮点计算</h2>
    <LessonExample label="程序题">
      <p>当 <MathFormula tex="x=10^{-16}" /> 时，用双精度浮点数计算 <MathFormula tex="\frac{\sqrt{1+x}-1}{x}" />。试写一个数值稳定的版本，并与直接计算比较。</p>
      <template #solution>
        <p>程序要在很小的 <MathFormula tex="x" /> 处计算例 6 的商。若直接计算，<MathFormula tex="1+x" /> 可能被舍入为 <MathFormula tex="1" />，两个接近的数相减就会丢掉想要的差值。例 6 的有理化同时给出了更稳定的算法。</p>
        <details><summary>运行 Python，对比两种写法</summary>
              <pre><code>from math import sqrt

x = 1e-16
direct = (sqrt(1 + x) - 1) / x
stable = 1 / (sqrt(1 + x) + 1)
print(direct, stable)</code></pre>
              <p>在通常的双精度浮点计算中，输出为 <code>0.0 0.5</code>。原式在 <MathFormula tex="x=0" /> 无定义；如果接口需要补上这个点，可以按已经证明的极限取 <MathFormula tex="\frac12" />。</p>
            </details>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
section { padding: 22px 0; border-bottom: 1px solid var(--line); }
h2 { font-size: 25px; line-height: 1.4; margin: 0 0 10px; }
p { margin: 8px 0; }
table { width: 100%; border-collapse: collapse; margin: 12px 0; }
th, td { text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); padding: 8px; }
thead, figure, pre { background: var(--panel); }
figure { margin: 10px 0; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
figcaption { padding: 4px 10px 8px; font-size: .9em; color: var(--muted); }
.plot-pair { display: grid; max-width: 590px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 10px; }
a { font-size: .88em; white-space: nowrap; }
summary { cursor: pointer; color: var(--accent); }
pre { padding: 12px; overflow-x: auto; }
</style>
