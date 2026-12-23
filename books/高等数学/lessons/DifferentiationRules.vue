<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=12&t=' + seconds
</script>

<template>
<article class="lesson-body differentiation-rules">
  <section id="arithmetic" data-group="和、差、积、商">
    <h2>定理 1 · 四则运算的求导法则</h2>
    <p>求导时，先看得到函数值的最后一步运算。两个函数相加，可以分别求导再相加。两个函数相乘时，每个因子的变化都会影响乘积，因此要保留两项。</p>
    <PurposeCard ask="复杂式子求导，每次都要回到定义吗？">不用。先分别求各部分的导数，再按法则组合。要特别记住，乘积的导数不等于导数的乘积。</PurposeCard>
    <div class="theorem">
      <h3>定理 1 · 两个函数在同一点可导</h3>
      <p>若 <MathFormula tex="u=u(x)" /> 和 <MathFormula tex="v=v(x)" /> 都在点 <MathFormula tex="x" /> 处可导，则它们的和、差、积在该点可导。若还有 <MathFormula tex="v(x)\ne0" />，商也在该点可导。 <a class="tc" :href="replay(5)">00:05</a></p>
      <MathFormula display tex="\begin{aligned}(1)\quad(u\pm v)'&=u'\pm v',\\[4pt](2)\quad(uv)'&=u'v+uv',\\[4pt](3)\quad\left(\frac uv\right)'&=\frac{u'v-uv'}{v^2}.\end{aligned}" />
    </div>
    <p><strong>和、差法则的证明。</strong>记 <MathFormula tex="\Delta u=u(x+h)-u(x)" />，<MathFormula tex="\Delta v=v(x+h)-v(x)" />。和的增量恰好等于两个增量的和。对 <MathFormula tex="h\ne0" />，先拆差商，再取极限。 <a class="tc" :href="replay(85)">01:25</a></p>
    <MathFormula display tex="\begin{aligned}&\frac{[u(x+h)+v(x+h)]-[u(x)+v(x)]}{h}\\[4pt]={}&\frac{\Delta u}{h}+\frac{\Delta v}{h}.\end{aligned}" />
    <p>两项的极限都存在，因此可以用极限的加法法则。把加号换成减号，同样成立。 <a class="tc" :href="replay(175)">02:55</a></p>
    <MathFormula display tex="(u\pm v)'=\lim_{h\to0}\frac{\Delta u}{h}\pm\lim_{h\to0}\frac{\Delta v}{h}=u'\pm v'." />
    <LessonExample label="例 1 · 幂函数与指数函数的和差">
      <p>设 <MathFormula tex="y=5x^3-2^x+3e^x" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(185)">03:05</a></p>
      <template #solution>
        <p>用定理 1 逐项求导。常数倍可以提出，因为 <MathFormula tex="(Cu)'=0\cdot u+Cu'=Cu'" />。第一项的指数固定，后两项的底数固定。</p>
        <MathFormula display tex="\begin{aligned}y'&=5(x^3)'-(2^x)'+3(e^x)'\\&=5\cdot3x^2-2^x\ln2+3e^x\\&=15x^2-2^x\ln2+3e^x.\end{aligned}" />
        <p>这里先用指数函数求导公式，例 8 会从对数函数的导数推出它。 <a class="tc" :href="replay(235)">03:55</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="product-quotient" data-group="和、差、积、商">
    <h2>例 2、3 · 积的两项与商的减号</h2>
    <p>乘积法则 <MathFormula tex="(uv)'=u'v+uv'" /> 中的两项，分别来自两个因子的变化。 <a class="tc" :href="replay(255)">04:15</a></p>
    <p><strong>补充证明。</strong>先保持第二个因子不动，让第一个因子改变，再让第二个因子改变。两次变化加起来，恰好是乘积的增量。</p>
    <MathFormula display tex="\Delta(uv)=v\,\Delta u+(u+\Delta u)\,\Delta v." />
    <p>两边除以 <MathFormula tex="h" /> 后取极限。由可导必连续，<MathFormula tex="\Delta u\to0" />，两项分别趋于 <MathFormula tex="vu'" /> 和 <MathFormula tex="uv'" />。这就说明了乘积法则中为什么每项只对一个因子求导。</p>
    <LessonExample label="板书补例 · 正弦与指数相乘">
      <p>求 <MathFormula tex="y=\sin x\cdot e^x" /> 的导数。 <a class="tc" :href="replay(285)">04:45</a></p>
      <template #solution>
        <MathFormula display tex="\begin{aligned}y'&=(\sin x)'e^x+\sin x\,(e^x)'\\&=e^x\cos x+e^x\sin x.\end{aligned}" />
        <p>若把两个导数直接相乘，只得到 <MathFormula tex="e^x\cos x" />，漏掉了指数因子变化产生的第二项。 <a class="tc" :href="replay(335)">05:35</a></p>
      </template>
    </LessonExample>
    <p><strong>商法则的顺序。</strong>先写分子的导数乘原分母，再减去原分子乘分母的导数，最后除以原分母的平方。交换相减的次序会使结果变号。 <a class="tc" :href="replay(365)">06:05</a> <a class="tc" :href="replay(425)">07:05</a></p>
    <LessonExample label="例 2 · 乘积在指定点的导数">
      <p>设 <MathFormula tex="f(x)=x\cos x" />，求 <MathFormula tex="f'\left(\frac\pi2\right)" />。 <a class="tc" :href="replay(475)">07:55</a></p>
      <template #solution>
        <p>先用乘积法则求导函数，再代入指定点。若一开始就代入，只能得到函数值。</p>
        <MathFormula display tex="\begin{aligned}f'(x)&=(x)'\cos x+x(\cos x)'\\&=\cos x-x\sin x,\\[3pt]f'\left(\frac\pi2\right)&=0-\frac\pi2\cdot1=-\frac\pi2.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 余弦作分子">
      <p>设 <MathFormula tex="y=\frac{\cos x}{x}" />，<MathFormula tex="x\ne0" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(525)">08:45</a></p>
      <template #solution>
        <p>现在 <MathFormula tex="u=\cos x" />，<MathFormula tex="v=x" />。商法则里的减号要保留，余弦求导又带来一个负号。</p>
        <MathFormula display tex="\begin{aligned}y'&=\frac{(\cos x)'x-\cos x\cdot(x)'}{x^2}\\[3pt]&=\frac{-x\sin x-\cos x}{x^2}.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="trig-quotients" data-group="和、差、积、商">
    <h2>例 4、5 · 由商法则推出三角函数的导数</h2>
    <p>角度均用弧度表示。先把正切、余切写成正弦与余弦的商，把正割、余割写成倒数。</p>
    <LessonExample label="例 4 · 正切与余切">
      <p>求 <MathFormula tex="y=\tan x" /> 在 <MathFormula tex="\cos x\ne0" /> 处的导数，再用同样的方法求 <MathFormula tex="\cot x" /> 在 <MathFormula tex="\sin x\ne0" /> 处的导数。 <a class="tc" :href="replay(575)">09:35</a> <a class="tc" :href="replay(665)">11:05</a></p>
      <template #solution>
        <p>在定理 1 的商法则中取分子为正弦、分母为余弦。分子里的两个负号相消。</p>
        <MathFormula display tex="\begin{aligned}(\tan x)'&=\left(\frac{\sin x}{\cos x}\right)'\\[4pt]&=\frac{\cos^2x-\sin x(-\sin x)}{\cos^2x}\\[4pt]&=\frac{1}{\cos^2x}=\sec^2x.\end{aligned}" />
        <p>交换正弦与余弦的位置，分子的两项都带负号。</p>
        <MathFormula display tex="\begin{aligned}(\cot x)'&=\frac{-\sin^2x-\cos^2x}{\sin^2x}\\[3pt]&=-\frac1{\sin^2x}=-\csc^2x.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 5 · 正割与余割">
      <p>已知 <MathFormula tex="\sec x=\frac1{\cos x}" />、<MathFormula tex="\csc x=\frac1{\sin x}" />。在各自分母非零处，先求正割的导数，再推导余割的导数。 <a class="tc" :href="replay(675)">11:15</a> <a class="tc" :href="replay(775)">12:55</a></p>
      <template #solution>
        <p>分子是常数，商法则第一项为零。把分母的平方拆开，分别配出两个三角函数。</p>
        <MathFormula display tex="\begin{aligned}(\sec x)'&=\frac{0\cdot\cos x-1\cdot(-\sin x)}{\cos^2 x}\\[4pt]&=\frac1{\cos x}\cdot\frac{\sin x}{\cos x}\\[4pt]&=\sec x\tan x.\end{aligned}" />
        <MathFormula display tex="\begin{aligned}(\csc x)'&=-\frac{\cos x}{\sin^2 x}\\[4pt]&=-\frac1{\sin x}\cdot\frac{\cos x}{\sin x}\\[4pt]&=-\csc x\cot x.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="inverse" data-group="反函数的求导法则">
    <h2>定理 2 · 对应点处的导数互为倒数</h2>
    <PurposeCard ask="反函数的式子不好处理，怎样求它的导数？">借用原函数的导数，取倒数即可。反三角函数的导数就是这样得到的。</PurposeCard>
    <div class="theorem">
      <h3>定理 2 · 反函数求导</h3>
      <p>设 <MathFormula tex="x=f(y)" /> 在区间 <MathFormula tex="I_y" /> 内严格单调、可导，且 <MathFormula tex="f'(y)\ne0" />。那么反函数 <MathFormula tex="y=f^{-1}(x)" /> 在对应的区间 <MathFormula tex="I_x=f(I_y)" /> 内也可导，且有式 <MathFormula tex="(2\text{-}1)" />。 <a class="tc" :href="replay(785)">13:05</a></p>
      <MathFormula display tex="\begin{aligned}(f^{-1})'(x)&=\frac1{f'(y)}=\frac1{f'(f^{-1}(x))},\\[5pt]\frac{dy}{dx}&=\frac1{\dfrac{dx}{dy}}.\end{aligned}" />
    </div>
    <p><strong>补充证明 · 为什么取倒数？</strong>固定一对相互对应的值 <MathFormula tex="x=f(y)" />。若 <MathFormula tex="\Delta x\ne0" />，反函数给出的改变量 <MathFormula tex="\Delta y" /> 也非零。严格单调且连续的函数有连续的反函数，所以 <MathFormula tex="\Delta x\to0" /> 时 <MathFormula tex="\Delta y\to0" />。</p>
    <MathFormula display tex="\frac{\Delta y}{\Delta x}=\frac1{\dfrac{f(y+\Delta y)-f(y)}{\Delta y}}\longrightarrow\frac1{f'(y)}." />
    <p>分母极限非零，才能用倒数的极限法则。求反函数对 <MathFormula tex="x" /> 的导数时，先把 <MathFormula tex="x=f(y)" /> 对 <MathFormula tex="y" /> 求导，得到 <MathFormula tex="f'(y)" />，再取倒数。注意 <MathFormula tex="f^{-1}" /> 表示反函数，<MathFormula tex="\frac1f" /> 才表示函数值的倒数。 <a class="tc" :href="replay(895)">14:55</a> <a class="tc" :href="replay(935)">15:35</a></p>
  </section>

  <section id="inverse-trig" data-group="反函数的求导法则">
    <h2>例 6、7 · 从三角函数推到反三角函数</h2>
    <LessonExample label="例 6 · 反正弦与反余弦">
      <p>把 <MathFormula tex="x=\sin y" /> 限制在 <MathFormula tex="y\in[-\frac\pi2,\frac\pi2]" />，其反函数是 <MathFormula tex="y=\arcsin x" />。求它在 <MathFormula tex="-1<x<1" /> 上的导数，再求同一区间内 <MathFormula tex="\arccos x" /> 的导数。 <a class="tc" :href="replay(965)">16:05</a> <a class="tc" :href="replay(1115)">18:35</a></p>
      <template #solution>
        <p>区间内部 <MathFormula tex="\cos y>0" />。由定理 2，把正弦对 <MathFormula tex="y" /> 的导数取倒数。 <a class="tc" :href="replay(1035)">17:15</a></p>
        <MathFormula display tex="\frac{dy}{dx}=\frac1{\dfrac{d}{dy}\sin y}=\frac1{\cos y}." />
        <figure>
          <img src="../assets/plots/rules-arcsin.svg" alt="锐角 y 的对边为 x，斜边为 1，邻边为一减 x 平方的平方根">
          <figcaption>当 <MathFormula tex="0<x<1" /> 时，从角 <MathFormula tex="y" /> 看，斜边长为 <MathFormula tex="1" />，对边长为 <MathFormula tex="x" />。由勾股定理读出邻边长，也就得到 <MathFormula tex="\cos y" />。 <a class="tc" :href="replay(1105)">18:25</a></figcaption>
        </figure>
        <p>对整个开区间，恒等式 <MathFormula tex="\cos^2y=1-\sin^2y" /> 都成立。主值范围保证余弦取正根，即使 <MathFormula tex="x<0" /> 也一样。</p>
        <MathFormula display tex="(\arcsin x)'=\frac1{\sqrt{1-x^2}}." />
        <p>对 <MathFormula tex="y=\arccos x" />，有 <MathFormula tex="x=\cos y" /> 且 <MathFormula tex="0<y<\pi" />。这时 <MathFormula tex="\sin y>0" />，直接函数的导数是 <MathFormula tex="-\sin y" />，所以</p>
        <MathFormula display tex="(\arccos x)'=-\frac1{\sin y}=-\frac1{\sqrt{1-x^2}}." />
        <p>在 <MathFormula tex="x=\pm1" /> 处，两个直接函数在对应点的导数都为零。两个反函数在端点有值，但没有有限的单侧导数。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 7 · 反正切与反余切">
      <p>已知 <MathFormula tex="x=\tan y" />，<MathFormula tex="-\frac\pi2<y<\frac\pi2" />。求反函数 <MathFormula tex="y=\arctan x" /> 的导数，再求取值在 <MathFormula tex="(0,\pi)" /> 内的反余切函数 <MathFormula tex="y=\operatorname{arccot}x" /> 的导数。 <a class="tc" :href="replay(1135)">18:55</a> <a class="tc" :href="replay(1255)">20:55</a></p>
      <template #solution>
        <p>由例 4，正切对 <MathFormula tex="y" /> 的导数为 <MathFormula tex="\sec^2y" />，恒为正。用定理 2 得</p>
        <MathFormula display tex="(\arctan x)'=\frac1{\sec^2y}=\cos^2y." />
        <figure>
          <img src="../assets/plots/rules-arctan.svg" alt="锐角 y 的邻边为 1，对边为 x，斜边为一加 x 平方的平方根">
          <figcaption>当 <MathFormula tex="x>0" /> 时，取角 <MathFormula tex="y" /> 的邻边长为 <MathFormula tex="1" />，对边长为 <MathFormula tex="x" />。斜边长是 <MathFormula tex="\sqrt{1+x^2}" />，由邻边与斜边之比读出余弦。 <a class="tc" :href="replay(1235)">20:35</a></figcaption>
        </figure>
        <p>用 <MathFormula tex="\sec^2y=1+\tan^2y" /> 消去角度，所得公式对任意实数 <MathFormula tex="x" /> 都成立。反余切同理，利用 <MathFormula tex="(\cot y)'=-\csc^2 y" />。</p>
        <MathFormula display tex="\begin{aligned}(\arctan x)'&=\frac1{1+\tan^2y}\\[4pt]&=\frac1{1+x^2},\\[6pt](\operatorname{arccot}x)'&=-\frac1{1+\cot^2y}\\[4pt]&=-\frac1{1+x^2}.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="exponential" data-group="反函数的求导法则">
    <h2>例 8 · 由对数求指数函数的导数</h2>
    <LessonExample label="例 8 · 反函数法与定义法">
      <p>设 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" />。已知 <MathFormula tex="x=\log_a y" /> 的反函数为 <MathFormula tex="y=a^x" />。先用反函数求导法则求 <MathFormula tex="y'" />，写出 <MathFormula tex="e^x" />、<MathFormula tex="2^x" /> 的导数，再用定义验证一般公式。 <a class="tc" :href="replay(1265)">21:05</a></p>
      <template #solution>
        <p><strong>反函数法。</strong>在 <MathFormula tex="y>0" /> 上，对数函数严格单调，且 <MathFormula tex="\frac{dx}{dy}=\frac1{y\ln a}\ne0" />。由定理 2， <a class="tc" :href="replay(1315)">21:55</a></p>
        <MathFormula display tex="\frac{dy}{dx}=\frac1{\dfrac1{y\ln a}}=y\ln a=a^x\ln a." />
        <p>分别代入 <MathFormula tex="a=e" /> 和 <MathFormula tex="a=2" />，就得到例 1 中用过的两个公式。 <a class="tc" :href="replay(1365)">22:45</a></p>
        <MathFormula display tex="(e^x)'=e^x,\qquad(2^x)'=2^x\ln2." />
        <p><strong>定义法。</strong>固定 <MathFormula tex="x" />，把与增量无关的因子 <MathFormula tex="a^x" /> 提出。 <a class="tc" :href="replay(1385)">23:05</a></p>
        <MathFormula display tex="\begin{aligned}(a^x)'&=\lim_{h\to0}\frac{a^{x+h}-a^x}{h}\\[4pt]&=a^x\lim_{h\to0}\frac{a^h-1}{h}=a^x\ln a.\end{aligned}" />
        <p>最后一步用到 <MathFormula tex="h\to0" /> 时的等价无穷小 <MathFormula tex="a^h-1\sim h\ln a" />。若另取 <MathFormula tex="a=1" />，直接对常函数求导即可。 <a class="tc" :href="replay(1465)">24:25</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="corresponding-point" data-group="反函数的求导法则">
    <h2>例 9 · 只知道原函数时怎样找对应点</h2>
    <LessonExample label="例 9 · 反函数在给定点的导数">
      <p>已知 <MathFormula tex="f(x)=e^x+2x" />，求 <MathFormula tex="(f^{-1})'(1)" />。 <a class="tc" :href="replay(1495)">24:55</a></p>
      <template #solution>
        <p>写成 <MathFormula tex="y=f(x)" /> 后，反函数是 <MathFormula tex="x=f^{-1}(y)" />。例如 <MathFormula tex="y=2x+9" /> 反解得 <MathFormula tex="x=\frac{y-9}{2}" />，原来的输出成了新的输入。 <a class="tc" :href="replay(1575)">26:15</a></p>
        <p>题中的 <MathFormula tex="1" /> 就是原函数的输出。先找出满足 <MathFormula tex="f(x)=1" /> 的输入。 <a class="tc" :href="replay(1635)">27:15</a></p>
        <MathFormula display tex="e^x+2x=1,\qquad f(0)=e^0+0=1." />
        <p>指数函数和一次函数都严格递增，和也严格递增，所以这个解唯一。再求原函数在该点的导数。</p>
        <MathFormula display tex="f'(x)=e^x+2>0,\qquad f'(0)=3." />
        <p>现在可以用定理 2。若直接把 <MathFormula tex="1" /> 代入 <MathFormula tex="f'" />，就会用错对应点。 <a class="tc" :href="replay(1725)">28:45</a></p>
        <MathFormula display tex="(f^{-1})'(1)=\frac1{f'(f^{-1}(1))}=\frac1{f'(0)}=\frac13." />
      </template>
    </LessonExample>
  </section>

  <section id="chain" data-group="复合函数的求导法则">
    <h2>定理 3 · 链式法则</h2>
    <PurposeCard ask="函数一层套一层，怎样求导？">从外到内逐层求导，再全部相乘。它解决了绝大多数实际函数的求导，也是神经网络反向传播的数学依据。</PurposeCard>
    <div class="theorem">
      <h3>定理 3 · 每一层都在对应的输入处可导</h3>
      <p>若 <MathFormula tex="u=g(x)" /> 在点 <MathFormula tex="x" /> 处可导，<MathFormula tex="y=f(u)" /> 在 <MathFormula tex="u=g(x)" /> 处可导，则复合函数 <MathFormula tex="y=f(g(x))" /> 在点 <MathFormula tex="x" /> 处可导。由式 <MathFormula tex="(2\text{-}7)" />， <a class="tc" :href="replay(1745)">29:05</a></p>
      <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=f'(g(x))\,g'(x)\\[3pt]&=\frac{dy}{du}\cdot\frac{du}{dx}.\end{aligned}" />
    </div>
    <p>求函数值时，从里向外算。求导时，从最外层开始，保留它的完整输入，再乘这个输入对下一层变量的导数。中间变量可以帮助核对每一步求导的对象。 <a class="tc" :href="replay(1825)">30:25</a></p>
    <p><strong>推广到多层。</strong>设 <MathFormula tex="y=f(u)" />，<MathFormula tex="u=\varphi(v)" />，<MathFormula tex="v=\psi(x)" />，各层在相应点都可导。连续两次应用定理 3，便得到三个因子。 <a class="tc" :href="replay(1875)">31:15</a></p>
    <MathFormula display tex="\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dv}\cdot\frac{dv}{dx}." />
    <p>把复合函数想成一层层的洋葱。每剥开一层，就写下这一层的导数，一直写到对 <MathFormula tex="x" /> 求导为止。 <a class="tc" :href="replay(1935)">32:15</a></p>
  </section>

  <section id="chain-start" data-group="复合函数的求导法则">
    <h2>例 10、11 · 先找最外层运算</h2>
    <LessonExample label="例 10 · 多项式的五次方">
      <p>设 <MathFormula tex="y=(1+2x+3x^2)^5" />，求 <MathFormula tex="\left.\frac{dy}{dx}\right|_{x=0}" />。 <a class="tc" :href="replay(1955)">32:35</a></p>
      <template #solution>
        <p>设 <MathFormula tex="u=1+2x+3x^2" />，则 <MathFormula tex="y=u^5" />。外层对 <MathFormula tex="u" /> 求导得 <MathFormula tex="5u^4" />，内层对 <MathFormula tex="x" /> 求导得 <MathFormula tex="2+6x" />。定理 3 把两个因子相乘。</p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=5u^4\frac{du}{dx}\\&=5(1+2x+3x^2)^4(2+6x).\end{aligned}" />
        <p>代入 <MathFormula tex="x=0" /> 时，内层的值是 <MathFormula tex="1" />，内层导数是 <MathFormula tex="2" />。 <a class="tc" :href="replay(2085)">34:45</a></p>
        <MathFormula display tex="\left.\frac{dy}{dx}\right|_{x=0}=5\cdot1^4\cdot2=10." />
      </template>
    </LessonExample>
    <LessonExample label="例 11 · 正弦的自然对数">
      <p>设 <MathFormula tex="y=\ln(\sin x)" />，在 <MathFormula tex="\sin x>0" /> 处求 <MathFormula tex="\frac{dy}{dx}" />。 <a class="tc" :href="replay(2095)">34:55</a></p>
      <template #solution>
        <p>令 <MathFormula tex="u=\sin x" />，则 <MathFormula tex="y=\ln u" />。由定理 3，</p>
        <MathFormula display tex="\frac{dy}{dx}=\frac1u\cdot\cos x=\frac{\cos x}{\sin x}=\cot x." />
        <p>化简后仍要保留对数真数为正的限制。仅要求余切有定义，会多收进 <MathFormula tex="\sin x<0" /> 的点。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 余弦的自然对数">
      <p>设 <MathFormula tex="y=\ln(\cos x)" />，在 <MathFormula tex="\cos x>0" /> 处求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(2175)">36:15</a></p>
      <template #solution>
        <p>这次真数的导数带负号。</p>
        <MathFormula display tex="y'=\frac{1}{\cos x}(\cos x)'=\frac{-\sin x}{\cos x}=-\tan x." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 自然对数的平方">
      <p>设 <MathFormula tex="y=\ln^2 x" />，<MathFormula tex="x>0" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(2245)">37:25</a></p>
      <template #solution>
        <p>先把 <MathFormula tex="\ln^2x" /> 写成 <MathFormula tex="(\ln x)^2" />。最外层是平方，对数是内层。</p>
        <MathFormula display tex="y'=2\ln x\cdot(\ln x)'=\frac{2\ln x}{x}." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 余弦作正弦的输入">
      <p>设 <MathFormula tex="y=\sin(\cos x)" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(2305)">38:25</a></p>
      <template #solution>
        <p>外层正弦求导时，括号内的 <MathFormula tex="\cos x" /> 原样保留。</p>
        <MathFormula display tex="\begin{aligned}y'&=\cos(\cos x)\cdot(\cos x)'\\&=-\cos(\cos x)\sin x.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 指数、正弦和一次式">
      <p>设 <MathFormula tex="y=e^{\sin(6x+1)}" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(2355)">39:15</a></p>
      <template #solution>
        <p>从外到内依次是指数、正弦、一次式。最后一个因子来自 <MathFormula tex="(6x+1)'" />。 <a class="tc" :href="replay(2415)">40:15</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^{\sin(6x+1)}\cos(6x+1)\cdot6\\&=6e^{\sin(6x+1)}\cos(6x+1).\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="chain-layers" data-group="复合函数的求导法则">
    <h2>例 12–15 · 根式、指数和多层复合</h2>
    <LessonExample label="例 12 · 根号内有二次式">
      <p>设 <MathFormula tex="y=\sqrt{1-x^2}" />，求 <MathFormula tex="\frac{dy}{dx}" />，并指出导数的适用范围。 <a class="tc" :href="replay(2425)">40:25</a></p>
      <template #solution>
        <p>平方根的导数要求输入为正。令 <MathFormula tex="u=1-x^2" />，在 <MathFormula tex="-1<x<1" /> 上使用定理 3。</p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=\frac1{2\sqrt{1-x^2}}\cdot(1-x^2)'\\[4pt]&=\frac{-2x}{2\sqrt{1-x^2}}=-\frac{x}{\sqrt{1-x^2}}.\end{aligned}" />
        <p>函数在两个端点都有值。以右端点为例，从左侧取差商得到 <MathFormula tex="-\sqrt{\frac{1+x}{1-x}}" />，它在 <MathFormula tex="x\to1^-" /> 时趋于负无穷。左端点同理，单侧差商趋于正无穷。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 13 · 指数里有正弦">
      <p>设 <MathFormula tex="y=e^{\sin x}" />，求 <MathFormula tex="\frac{dy}{dx}" />。 <a class="tc" :href="replay(2505)">41:45</a></p>
      <template #solution>
        <p>指数函数对其输入求导后保持原式，接着乘指数 <MathFormula tex="\sin x" /> 对 <MathFormula tex="x" /> 的导数。</p>
        <MathFormula display tex="\frac{dy}{dx}=e^{\sin x}(\sin x)'=e^{\sin x}\cos x." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 四层复合">
      <p>设 <MathFormula tex="y=\sin\left(e^{\sqrt{2x+x^2}}\right)" />，求定义域内部的导数。 <a class="tc" :href="replay(2555)">42:35</a></p>
      <template #solution>
        <p>记 <MathFormula tex="q=2x+x^2" />，<MathFormula tex="r=\sqrt q" />，<MathFormula tex="s=e^r" />，于是 <MathFormula tex="y=\sin s" />。当 <MathFormula tex="x<-2" /> 或 <MathFormula tex="x>0" /> 时，<MathFormula tex="q>0" />，四层均可导。</p>
        <MathFormula display tex="\begin{aligned}y'&=\frac{dy}{ds}\cdot\frac{ds}{dr}\cdot\frac{dr}{dq}\cdot\frac{dq}{dx}\\[5pt]&=\cos s\cdot e^r\cdot\frac1{2r}\cdot(2+2x)\\[5pt]&=\frac{(1+x)e^r\cos(e^r)}{r}.\end{aligned}" />
        <p>逐个检查四个因子，它们依次来自正弦、指数、平方根和二次式。 <a class="tc" :href="replay(2615)">43:35</a> <a class="tc" :href="replay(2625)">43:45</a></p>
      </template>
    </LessonExample>
    <LessonExample label="例 14 · 正切的对数">
      <p>设 <MathFormula tex="y=\ln\left(\tan\frac x2\right)" />，在 <MathFormula tex="\tan\frac x2>0" /> 处求 <MathFormula tex="\frac{dy}{dx}" />。 <a class="tc" :href="replay(2635)">43:55</a></p>
      <template #solution>
        <p>记 <MathFormula tex="t=\frac x2" />。依次对对数、正切和一次式求导，再用正弦的倍角公式。 <a class="tc" :href="replay(2725)">45:25</a></p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=\frac1{\tan t}\cdot\sec^2t\cdot\frac12\\[4pt]&=\frac{\cos t}{\sin t}\cdot\frac1{2\cos^2t}\\[4pt]&=\frac1{2\sin t\cos t}=\frac1{\sin x}=\csc x.\end{aligned}" />
        <p>最内层的导数 <MathFormula tex="\frac12" /> 使分母恰好凑成 <MathFormula tex="2\sin t\cos t=\sin(2t)" />。化简为余割以后，仍须满足原题对正切的限制。</p>
      </template>
    </LessonExample>
    <LessonExample label="例 15 · 正弦里有倒数">
      <p>设 <MathFormula tex="y=e^{\sin\frac1x}" />，<MathFormula tex="x\ne0" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(2735)">45:35</a></p>
      <template #solution>
        <p>与例 13 相比，正弦的输入换成了 <MathFormula tex="\frac1x" />。多出的一层给出负号和平方分母。 <a class="tc" :href="replay(2785)">46:25</a></p>
        <MathFormula display tex="\begin{aligned}y'&=e^{\sin\frac1x}\cos\frac1x\left(-\frac1{x^2}\right)\\[4pt]&=-\frac{e^{\sin\frac1x}\cos\frac1x}{x^2}.\end{aligned}" />
      </template>
    </LessonExample>
  </section>

  <section id="powers" data-group="基本求导法则与导数公式">
    <h2>公式 1、2 · 常数与幂函数</h2>
    <PurposeCard ask="最常见的函数，导数能不能直接写出来？">可以。把用定义推过的结果整理成公式，再配合四则法则和链式法则，就能求出常见函数的导数。</PurposeCard>
    <p>设 <MathFormula tex="C" /> 和 <MathFormula tex="\mu" /> 均为常数。对任意实数指数，幂函数公式在 <MathFormula tex="x>0" /> 时统一成立。具体指数还可能允许负数或零。 <a class="tc" :href="replay(2795)">46:35</a></p>
    <div class="formula-pairs">
      <MathFormula display tex="(1)\quad(C)'=0" />
      <MathFormula display tex="(2)\quad(x^\mu)'=\mu x^{\mu-1}" />
    </div>
    <LessonExample label="板书补例 · 先代入还是先求导">
      <p>分别对 <MathFormula tex="5" />、<MathFormula tex="e" />、<MathFormula tex="\ln5" /> 关于 <MathFormula tex="x" /> 求导。再求 <MathFormula tex="\left.(\ln x)'\right|_{x=5}" />，说明最后两个结果为何不同。 <a class="tc" :href="replay(2815)">46:55</a> <a class="tc" :href="replay(2845)">47:25</a></p>
      <template #solution>
        <p>前三个量都不随 <MathFormula tex="x" /> 改变，即使常数写成对数的形式也是如此。 <a class="tc" :href="replay(2855)">47:35</a></p>
        <MathFormula display tex="(5)'=(e)'=(\ln5)'=0." />
        <p>先对函数求导再代入，得到的是导函数在指定点的值。</p>
        <MathFormula display tex="\left.(\ln x)'\right|_{x=5}=\left.\frac1x\right|_{x=5}=\frac15." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 幂、根式和倒数">
      <p>用幂函数公式，分别求 <MathFormula tex="x" />、<MathFormula tex="x^2" />、<MathFormula tex="\frac1x" />、<MathFormula tex="\sqrt x" />、<MathFormula tex="\sqrt[3]x" /> 和 <MathFormula tex="\frac1{\sqrt x}" /> 的导数，并注明适用范围。 <a class="tc" :href="replay(2865)">47:45</a> <a class="tc" :href="replay(2905)">48:25</a> <a class="tc" :href="replay(2935)">48:55</a></p>
      <template #solution>
        <p>前两个函数在全体实数上可导。倒数要求分母非零。</p>
        <MathFormula display tex="\begin{aligned}(x)'&=1,\qquad (x^2)'=2x,\\[4pt]\left(\frac1x\right)'&=(x^{-1})'=-\frac1{x^2},\quad x\ne0.\end{aligned}" />
        <p>把根式改为分数次幂，先把指数乘到前面，再将指数减一。</p>
        <MathFormula display tex="\begin{aligned}(\sqrt x)'&=\frac1{2\sqrt x},\quad x>0,\\[5pt](\sqrt[3]x)'&=\frac1{3\sqrt[3]{x^2}},\quad x\ne0,\\[5pt]\left(\frac1{\sqrt x}\right)'&=\left(x^{-\frac12}\right)'=-\frac1{2x^{\frac32}},\quad x>0.\end{aligned}" />
        <p>对负数可写 <MathFormula tex="\sqrt[3]x=-\sqrt[3]{-x}" />，用链式法则也得到上面的立方根公式。原点的立方根差商没有有限极限。</p>
      </template>
    </LessonExample>
  </section>

  <section id="exp-review" data-group="基本求导法则与导数公式">
    <h2>公式 3、4 · 指数函数与切线斜率</h2>
    <p>底数 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" />。底数取 <MathFormula tex="e" /> 时，因子 <MathFormula tex="\ln e=1" />，导函数与原函数相同。 <a class="tc" :href="replay(2935)">48:55</a></p>
    <div class="formula-pairs">
      <MathFormula display tex="(3)\quad(a^x)'=a^x\ln a" />
      <MathFormula display tex="(4)\quad(e^x)'=e^x" />
    </div>
    <LessonExample label="板书补例 · 两个互为倒数的底数">
      <p>分别求 <MathFormula tex="2^x" /> 与 <MathFormula tex="\left(\frac12\right)^x" /> 的导数，再将第二个函数写成 <MathFormula tex="2^{-x}" />，用链式法则核对结果。 <a class="tc" :href="replay(2945)">49:05</a> <a class="tc" :href="replay(2965)">49:25</a></p>
      <template #solution>
        <p>先直接代入公式。两个底数的自然对数互为相反数。</p>
        <MathFormula display tex="\begin{aligned}(2^x)'&=2^x\ln2,\\[4pt]\left[\left(\frac12\right)^x\right]'&=\left(\frac12\right)^x\ln\frac12=-\frac{\ln2}{2^x}.\end{aligned}" />
        <p>改写指数以后，负号来自内层 <MathFormula tex="-x" /> 的导数。 <a class="tc" :href="replay(3015)">50:15</a></p>
        <MathFormula display tex="(2^{-x})'=2^{-x}\ln2\cdot(-1)=-\frac{\ln2}{2^x}." />
      </template>
    </LessonExample>
    <p><strong>图解 · 从切线读导函数。</strong>对每个横坐标，取原函数在该处的切线斜率，用这个数作纵坐标，就得到导函数的图像。下面统一取 <MathFormula tex="x=1" /> 对照。 <a class="tc" :href="replay(3105)">51:45</a> <a class="tc" :href="replay(3165)">52:45</a></p>
    <div class="pair">
      <figure>
        <img src="../assets/plots/rules-exp.svg" alt="指数曲线经过点 (1,e)，该点的切线过原点，斜率为 e">
        <figcaption>蓝线在 <MathFormula tex="(1,e)" /> 处的红色虚线是切线 <MathFormula tex="y=e\cdot x" />。它的斜率是 <MathFormula tex="e" />，恰好等于此处的函数值。每一点都有这个性质，所以导函数与蓝线重合。</figcaption>
      </figure>
      <figure>
        <img src="../assets/plots/rules-square.svg" alt="抛物线在 (1,1) 的切线斜率是 2，绿色的导函数图像经过 (1,2)">
        <figcaption>蓝色抛物线在 <MathFormula tex="(1,1)" /> 处的切线是 <MathFormula tex="y=2x-1" />。把斜率 <MathFormula tex="2" /> 标在同一横坐标上，得到绿线上的 <MathFormula tex="(1,2)" />。绿线 <MathFormula tex="y=2x" /> 给出各点的斜率。</figcaption>
      </figure>
    </div>
  </section>

  <section id="log-review" data-group="基本求导法则与导数公式">
    <h2>公式 5、6 · 对数的真数与底数</h2>
    <p>真数 <MathFormula tex="x>0" />，底数 <MathFormula tex="a>0" /> 且 <MathFormula tex="a\ne1" />。 <a class="tc" :href="replay(3175)">52:55</a></p>
    <div class="formula-pairs">
      <MathFormula display tex="(5)\quad(\log_a x)'=\frac1{x\ln a}" />
      <MathFormula display tex="(6)\quad(\ln x)'=\frac1x" />
    </div>
    <LessonExample label="板书补例 · 负半轴上的对数">
      <p>设 <MathFormula tex="x<0" />，求 <MathFormula tex="y=\ln(-x)" /> 的导数。结合正半轴上的公式，写出 <MathFormula tex="\ln|x|" /> 在 <MathFormula tex="x\ne0" /> 处的导数。 <a class="tc" :href="replay(3185)">53:05</a></p>
      <template #solution>
        <p>此时真数 <MathFormula tex="-x>0" />。外层求导保留整个真数，再乘内层导数。</p>
        <MathFormula display tex="[\ln(-x)]'=\frac1{-x}\cdot(-1)=\frac1x." />
        <p>正半轴上 <MathFormula tex="\ln|x|=\ln x" />，负半轴上 <MathFormula tex="\ln|x|=\ln(-x)" />。所以两边都有 <MathFormula tex="(\ln|x|)'=\frac1x" />。反过来看，在每个不包含零的区间上有 <a class="tc" :href="replay(3235)">53:55</a></p>
        <MathFormula display tex="\int\frac1x\,dx=\ln|x|+C." />
        <p>两个半轴上的积分常数可以分别选取。</p>
      </template>
    </LessonExample>
    <p><strong>换底验证公式 5。</strong>底数固定，<MathFormula tex="\ln a" /> 就是非零常数。利用换底公式和常数倍法则， <a class="tc" :href="replay(3255)">54:15</a></p>
    <MathFormula display tex="(\log_a x)'=\left(\frac{\ln x}{\ln a}\right)'=\frac1{\ln a}\cdot\frac1x=\frac1{x\ln a}." />
  </section>

  <section id="trig-review" data-group="基本求导法则与导数公式">
    <h2>公式 7–16 · 三角函数与反三角函数</h2>
    <p>角度用弧度表示。每一对中，中文名带“余”的函数求导后，公式最前面都有一个负号。这个记法帮助检查符号，导数的实际正负还取决于各因子的值。 <a class="tc" :href="replay(3285)">54:45</a> <a class="tc" :href="replay(3335)">55:35</a></p>
    <div class="formula-pairs">
      <MathFormula display tex="(7)\quad(\sin x)'=\cos x" />
      <MathFormula display tex="(8)\quad(\cos x)'=-\sin x" />
      <MathFormula display tex="(9)\quad(\tan x)'=\sec^2 x" />
      <MathFormula display tex="(10)\quad(\cot x)'=-\csc^2 x" />
      <MathFormula display tex="(11)\quad(\sec x)'=\sec x\tan x" />
      <MathFormula display tex="(12)\quad(\csc x)'=-\csc x\cot x" />
    </div>
    <p>正切与正割要求 <MathFormula tex="\cos x\ne0" />，余切与余割要求 <MathFormula tex="\sin x\ne0" />。反正弦与反余弦的导数只在 <MathFormula tex="-1<x<1" /> 上成立。反正切与反余切的导数适用于全体实数。</p>
    <div class="formula-pairs">
      <MathFormula display tex="(13)\quad(\arcsin x)'=\frac1{\sqrt{1-x^2}}" />
      <MathFormula display tex="(14)\quad(\arccos x)'=-\frac1{\sqrt{1-x^2}}" />
      <MathFormula display tex="(15)\quad(\arctan x)'=\frac1{1+x^2}" />
      <MathFormula display tex="(16)\quad(\operatorname{arccot}x)'=-\frac1{1+x^2}" />
    </div>
  </section>

  <section id="quotient-revisited" data-group="基本求导法则与导数公式">
    <h2>再看商法则 · 乘积与复合怎样配合</h2>
    <p>若 <MathFormula tex="u,v" /> 都可导，和差可以逐项求导，乘积要写两项。若其中一个因子是常数 <MathFormula tex="C" />，乘积法则就给出 <MathFormula tex="(Cu)'=Cu'" />。 <a class="tc" :href="replay(3345)">55:45</a> <a class="tc" :href="replay(3375)">56:15</a></p>
    <p><strong>商法则的证明。</strong>设 <MathFormula tex="v\ne0" />。把除法改成乘以倒数，用定理 1 的乘积法则拆开。第二项中，倒数是关于 <MathFormula tex="v" /> 的复合函数，用定理 3 得 <MathFormula tex="\left(\frac1v\right)'=-\frac{v'}{v^2}" />。 <a class="tc" :href="replay(3405)">56:45</a></p>
    <MathFormula display tex="\begin{aligned}\left(\frac uv\right)'&=\left(u\cdot\frac1v\right)'\\[3pt]&=u'\cdot\frac1v+u\left(\frac1v\right)'\\[4pt]&=\frac{u'}v-\frac{uv'}{v^2}=\frac{u'v-uv'}{v^2}.\end{aligned}" />
    <p>这里的减号来自倒数求导，通分以后分母是原分母的平方。 <a class="tc" :href="replay(3525)">58:45</a></p>
    <LessonExample label="板书补例 · 同一个商的两种算法">
      <p>设 <MathFormula tex="y=\frac{\sin x}{e^x}" />，分别用商法则和乘积法则求 <MathFormula tex="y'" />，核对两种算法是否一致。 <a class="tc" :href="replay(3555)">59:15</a></p>
      <template #solution>
        <p>直接用商法则，分子和分母有公因子 <MathFormula tex="e^x" />。 <a class="tc" :href="replay(3595)">59:55</a></p>
        <MathFormula display tex="\begin{aligned}y'&=\frac{e^x\cos x-\sin x\cdot e^x}{(e^x)^2}\\[4pt]&=\frac{\cos x-\sin x}{e^x}.\end{aligned}" />
        <p>改写成 <MathFormula tex="y=e^{-x}\sin x" />，注意对指数 <MathFormula tex="-x" /> 求导。 <a class="tc" :href="replay(3625)">60:25</a></p>
        <MathFormula display tex="\begin{aligned}y'&=-e^{-x}\sin x+e^{-x}\cos x\\[3pt]&=e^{-x}(\cos x-\sin x)\\[3pt]&=\frac{\cos x-\sin x}{e^x}.\end{aligned}" />
      </template>
    </LessonExample>
    <p><strong>反函数与复合函数。</strong>若 <MathFormula tex="x=f(y)" /> 满足定理 2 的条件，则先找到 <MathFormula tex="y=f^{-1}(x)" />，再求 <MathFormula tex="\frac1{f'(y)}" />。若 <MathFormula tex="y=f(g(x))" /> 满足定理 3 的条件，则在 <MathFormula tex="g(x)" /> 处求外层导数，再乘内层导数，得到 <MathFormula tex="f'(g(x))g'(x)" />。 <a class="tc" :href="replay(3675)">61:15</a> <a class="tc" :href="replay(3695)">61:35</a></p>
  </section>

  <section id="log-root" data-group="综合求导">
    <h2>例 16 · 对数里含有根式</h2>
    <LessonExample label="例 16 · 对数与平方根嵌套">
      <p>设 <MathFormula tex="y=\ln\left(x+\sqrt{1+x^2}\right)" />，求 <MathFormula tex="y'" /> 并化简。 <a class="tc" :href="replay(3705)">61:45</a></p>
      <template #solution>
        <p>记 <MathFormula tex="r=\sqrt{1+x^2}" />。由于 <MathFormula tex="r>|x|" />，对任意实数 <MathFormula tex="x" /> 都有 <MathFormula tex="x+r>0" />，对数有意义。先求根式的导数。 <a class="tc" :href="replay(3755)">62:35</a></p>
        <MathFormula display tex="r'=\frac{2x}{2\sqrt{1+x^2}}=\frac xr." />
        <p>用定理 3 求对数的导数，再把分子通分，就会出现与分母相同的因子。 <a class="tc" :href="replay(3785)">63:05</a></p>
        <MathFormula display tex="\begin{aligned}y'&=\frac{1+r'}{x+r}=\frac{1+\dfrac xr}{x+r}\\[6pt]&=\frac{r+x}{r(x+r)}=\frac1r=\frac1{\sqrt{1+x^2}}.\end{aligned}" />
        <p>开始时验证的 <MathFormula tex="x+r>0" />，也保证了最后这一步约分合法。</p>
      </template>
    </LessonExample>
  </section>

  <section id="variable" data-group="综合求导">
    <h2>抽象函数 · 对哪个变量求导</h2>
    <p>函数只用字母 <MathFormula tex="f" /> 表示时，仍可以按结构求导。若 <MathFormula tex="y=f(x)" />，则 <MathFormula tex="y'=f'(x)=[f(x)]'" />。这里 <MathFormula tex="f'" /> 表示先对函数本身求导后得到的新函数，括号里写它的输入。 <a class="tc" :href="replay(3795)">63:15</a> <a class="tc" :href="replay(3825)">63:45</a></p>
    <LessonExample label="板书补例 · 把平方代进函数">
      <p>设 <MathFormula tex="f" /> 可导，<MathFormula tex="y=f(x^2)" />。求 <MathFormula tex="\frac{dy}{dx}" />，说明 <MathFormula tex="f'(x^2)" /> 与 <MathFormula tex="[f(x^2)]'" /> 分别表示什么。 <a class="tc" :href="replay(3875)">64:35</a></p>
      <template #solution>
        <p>令 <MathFormula tex="u=x^2" />。先对 <MathFormula tex="u" /> 求导，再把 <MathFormula tex="u=x^2" /> 代回，得到外层的变化率。</p>
        <MathFormula display tex="\left.\frac{df(u)}{du}\right|_{u=x^2}=f'(x^2)." />
        <p>若要知道整个表达式随 <MathFormula tex="x" /> 怎样变化，还需乘 <MathFormula tex="u" /> 对 <MathFormula tex="x" /> 的导数。由定理 3， <a class="tc" :href="replay(4125)">68:45</a></p>
        <MathFormula display tex="\begin{aligned}[f(x^2)]'&=\frac{df(u)}{du}\cdot\frac{du}{dx}\\&=f'(x^2)\cdot2x=2xf'(x^2).\end{aligned}" />
        <p>撇号落在 <MathFormula tex="f" /> 上，只求外层的导数。撇号落在整对方括号外，对整个复合函数求导。</p>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 自变量和中间变量">
      <p>令 <MathFormula tex="u=x^2" />。把 <MathFormula tex="d(x^2)" /> 作为分母时，约定把 <MathFormula tex="x^2" /> 整体当作独立变量 <MathFormula tex="u" />。分别计算下列四个导数。 <a class="tc" :href="replay(4145)">69:05</a></p>
      <MathFormula display tex="\frac{d(x)}{dx},\quad\frac{d(x^2)}{dx},\quad\frac{d(u)}{du},\quad\frac{d(x^2)}{d(x^2)}." />
      <template #solution>
        <p>一个变量对自身求导，得到恒等函数的导数。第二个式子中，平方的输入才是求导变量。 <a class="tc" :href="replay(4195)">69:55</a></p>
        <MathFormula display tex="\begin{aligned}\frac{d(x)}{dx}&=1,&\frac{d(x^2)}{dx}&=2x,\\[5pt]\frac{d(u)}{du}&=1,&\frac{d(x^2)}{d(x^2)}&=1.\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 同一个正弦式换求导变量">
      <p>仍令 <MathFormula tex="u=x^2" />，比较下列三个导数。第三式中把 <MathFormula tex="x^2" /> 作为一个完整的变量。 <a class="tc" :href="replay(4235)">70:35</a></p>
      <MathFormula display tex="\frac{d(\sin x)}{dx},\qquad\frac{d(\sin(x^2))}{dx},\qquad\frac{d(\sin(x^2))}{d(x^2)}." />
      <template #solution>
        <MathFormula display tex="\begin{aligned}\frac{d(\sin x)}{dx}&=\cos x,\\[5pt]\frac{d(\sin(x^2))}{dx}&=\cos(x^2)\cdot2x,\\[5pt]\frac{d(\sin(x^2))}{d(x^2)}&=\left.\frac{d(\sin u)}{du}\right|_{u=x^2}\\[3pt]&=\cos(x^2).\end{aligned}" />
        <p>第二式用链式法则，第三式只求外层导数。直接对 <MathFormula tex="u" /> 求导，可以避免在 <MathFormula tex="x=0" /> 时误除以 <MathFormula tex="2x" />。 <a class="tc" :href="replay(4295)">71:35</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="abstract" data-group="综合求导">
    <h2>例 17 · 抽象函数的复合与乘积</h2>
    <LessonExample label="例 17（1） · 指数作内层">
      <p>设 <MathFormula tex="f" /> 可导，<MathFormula tex="y=f(e^x)" />，求 <MathFormula tex="\frac{dy}{dx}" />。 <a class="tc" :href="replay(4305)">71:45</a> <a class="tc" :href="replay(4335)">72:15</a></p>
      <template #solution>
        <p>外层 <MathFormula tex="f" /> 的输入是 <MathFormula tex="e^x" />。先在这个输入处取 <MathFormula tex="f'" /> 的值，再乘指数函数的导数。 <a class="tc" :href="replay(4385)">73:05</a></p>
        <MathFormula display tex="\frac{dy}{dx}=f'(e^x)(e^x)'=e^x f'(e^x)." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 函数值作对数的真数">
      <p>设 <MathFormula tex="f" /> 可导且 <MathFormula tex="f(x)>0" />，求 <MathFormula tex="y=\ln f(x)" /> 的导数。 <a class="tc" :href="replay(4405)">73:25</a></p>
      <template #solution>
        <p>把 <MathFormula tex="f(x)" /> 整体当作真数。由链式法则，</p>
        <MathFormula display tex="y'=\frac1{f(x)}\cdot f'(x)=\frac{f'(x)}{f(x)}." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 函数值的平方">
      <p>设 <MathFormula tex="f" /> 可导，<MathFormula tex="y=f^2(x)=[f(x)]^2" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(4455)">74:15</a></p>
      <template #solution>
        <p>平方作用在函数值上。对整个平方求导后，再乘内层导数。</p>
        <MathFormula display tex="y'=2f(x)f'(x)." />
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 抽象函数夹在两层之间">
      <p>设 <MathFormula tex="f" /> 可导，<MathFormula tex="y=\sin[f(x^2)]" />，求 <MathFormula tex="y'" />。 <a class="tc" :href="replay(4485)">74:45</a></p>
      <template #solution>
        <p>外层正弦、中间的 <MathFormula tex="f" />、内层平方分别贡献一个因子。</p>
        <MathFormula display tex="\begin{aligned}y'&=\cos[f(x^2)]\cdot f'(x^2)\cdot2x\\&=2xf'(x^2)\cos[f(x^2)].\end{aligned}" />
      </template>
    </LessonExample>
    <LessonExample label="例 17（2） · 两个复合函数相乘">
      <p>设 <MathFormula tex="f" /> 可导，<MathFormula tex="y=f(e^x)\cdot e^{f(x)}" />，求 <MathFormula tex="\frac{dy}{dx}" />。 <a class="tc" :href="replay(4525)">75:25</a></p>
      <template #solution>
        <p>最外层是乘法。记 <MathFormula tex="A=f(e^x)" />，<MathFormula tex="B=e^{f(x)}" />，先由定理 1 写出 <MathFormula tex="y'=A'B+AB'" />。两个因子内部再分别用定理 3。</p>
        <MathFormula display tex="\begin{aligned}A'&=f'(e^x)\cdot e^x,\\B'&=e^{f(x)}\cdot f'(x).\end{aligned}" />
        <p>第一项合并两个同底指数，第二项保留原来的 <MathFormula tex="f(e^x)" />。 <a class="tc" :href="replay(4605)">76:45</a></p>
        <MathFormula display tex="\begin{aligned}\frac{dy}{dx}&=e^x f'(e^x)e^{f(x)}\\&\quad+f(e^x)e^{f(x)}f'(x)\\[3pt]&=e^{x+f(x)}f'(e^x)\\&\quad+f(e^x)e^{f(x)}f'(x).\end{aligned}" />
        <p>检查两个导函数的输入。第一项里 <MathFormula tex="f" /> 接受的是 <MathFormula tex="e^x" />，第二项里指数上的 <MathFormula tex="f" /> 接受的是 <MathFormula tex="x" />，所以两处的导数通常不同。</p>
      </template>
    </LessonExample>
  </section>

  <section id="sensitivity" data-group="程序应用">
    <h2>程序应用 · 估算图像调亮后的噪声</h2>
    <LessonExample label="程序题 · 同样的扰动对暗部和亮部影响多大">
      <p>图像编辑器把像素亮度归一化到 <MathFormula tex="[0,1]" />，再用下式调亮图像。输入亮度为 <MathFormula tex="x" />，输出亮度为 <MathFormula tex="L(x)" />。</p>
      <MathFormula display tex="L(x)=\frac{\ln(1+9x)}{\ln10}." />
      <p>一个暗像素的亮度为 <MathFormula tex="0.1" />，一个亮像素的亮度为 <MathFormula tex="0.8" />。若两者的输入都因噪声增加 <MathFormula tex="h=0.001" />，用导数估计各自的输出增量，再用 Python 计算实际增量。哪一处的噪声更明显？</p>
      <template #solution>
        <p>分母是常数。用定理 3 对分子求导，真数 <MathFormula tex="1+9x" /> 的导数给出因子 <MathFormula tex="9" />。</p>
        <MathFormula display tex="L'(x)=\frac{9}{(1+9x)\ln10}." />
        <p>当 <MathFormula tex="h" /> 很小时，差商接近导数，因此可以用 <MathFormula tex="L'(x)h" /> 估计 <MathFormula tex="L(x+h)-L(x)" />。程序的两列结果分别是估计值和实际值。</p>
        <pre><code>from math import log, log1p

def light(x):
    return log1p(9 * x) / log(10)

h = 0.001
for x in (0.1, 0.8):
    k = 9 / (1 + 9*x) / log(10)
    dy = light(x+h) - light(x)
    print(f"{k*h:.7f} {dy:.7f}")</code></pre>
        <p>暗像素的实际增量约为 <MathFormula tex="0.00205" />，亮像素约为 <MathFormula tex="0.00048" />。同样的微小扰动在暗部引起的亮度变化约为亮部的 <MathFormula tex="4.3" /> 倍。输入越暗，导数公式的分母越小，调亮时噪声也越容易显现。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.differentiation-rules figure { width: min(100%, 280px); margin: 1em 0; }
.differentiation-rules img { display: block; width: 100%; height: auto; }
.differentiation-rules figcaption { margin-top: 6px; color: var(--muted); font-size: 14px; line-height: 1.65; }
.pair { display: flex; flex-wrap: wrap; gap: 18px; }
.pair figure { flex: 0 1 280px; }
.formula-pairs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 275px), 1fr));
  align-items: center;
  gap: 4px 12px;
}
.formula-pairs > span { background: var(--panel); border-radius: 8px; }
.differentiation-rules :deep(mtable[columnalign="right left"] mtd:first-child) { text-align: right; padding-right: 0; }
.differentiation-rules :deep(mtable[columnalign="right left"] mtd:last-child) { text-align: left; padding-left: 0; }
@media (max-width: 480px) {
  .differentiation-rules .lesson-example, .differentiation-rules .theorem { padding-inline: 10px; }
  .differentiation-rules :deep(.solution-body) { padding-inline: 8px; }
  .differentiation-rules :deep(.display-formula) { font-size: 15px; }
  .reader-content .differentiation-rules pre { padding-inline: 6px; font-size: 13px; }
}
</style>
