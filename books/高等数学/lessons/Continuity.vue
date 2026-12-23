<script setup>
import PurposeCard from './PurposeCard.vue'
const replay = seconds => 'https://www.bilibili.com/video/BV193JS62EPF/?p=9&t=' + seconds
</script>

<template>
<article class="lesson-body">
  <section id="increments" data-group="连续的定义">
    <h2>定义 2 · 自变量的增量与函数的增量</h2>
    <p>沿着曲线靠近一点时，曲线可以弯曲，也可以出现折角。判断这一点连续，关心的是附近的函数值能否靠近这一点的实际函数值。 <a class="tc" :href="replay(54)">00:54</a></p>
    <PurposeCard ask="怎样用式子表示“变化了多少”？">用终点减去起点。连续和导数都在研究输入变一点时输出变多少，先要有统一的记号。</PurposeCard>
    <div class="theorem"><h3>增量取终值减初值</h3>
      <p>变量从 <MathFormula tex="t_1" /> 变到 <MathFormula tex="t_2" />，增量为 <MathFormula tex="\Delta t=t_2-t_1" />。增量带方向，可以为正、负或零。 <a class="tc" :href="replay(90)">01:30</a></p>
      <p>对 <MathFormula tex="y=f(x)" />，从 <MathFormula tex="x_0" /> 走到 <MathFormula tex="x_0+\Delta x" />，函数值的增量是 <MathFormula tex="\Delta y=f(x_0+\Delta x)-f(x_0)" />。 <a class="tc" :href="replay(240)">04:00</a></p>
    </div>
    <figure class="example-plot"><img src="../assets/plots/continuity-increment.svg" alt="同一条曲线上两点的水平位移是自变量增量，纵坐标之差是函数增量"><figcaption>先沿横轴读出起点和终点，再比较曲线上对应的两个高度。横向箭头标出输入的变化，纵向箭头标出输出的变化。</figcaption></figure>
  </section>

  <section id="continuous-increments" data-group="连续的定义">
    <h2>定义 1′ · 用增量判断一点连续</h2>
    <PurposeCard ask="怎样用式子说明曲线没有断开？">输入只变一点点时，输出也只变一点点。这个说法把图像上的“不断开”变成可以计算的极限。</PurposeCard>
    <div class="theorem"><h3>连续的增量定义</h3>
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 的某个邻域内有定义。若 <MathFormula tex="\lim_{\Delta x\to0}\Delta y=0" />，就称 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 连续。这里固定 <MathFormula tex="x_0" />，让 <MathFormula tex="\Delta x" /> 从正、负两侧趋于零。 <a class="tc" :href="replay(415)">06:55</a></p>
    </div>
    <LessonExample label="板书例 · 直线的增量">
      <p>设 <MathFormula tex="f(x)=2x" />。用增量定义证明它在任意实数点 <MathFormula tex="x_0" /> 连续。 <a class="tc" :href="replay(465)">07:45</a></p>
      <template #solution><p>初值为 <MathFormula tex="2x_0" />，终值为 <MathFormula tex="2(x_0+\Delta x)" />。相减得 <MathFormula tex="\Delta y=2(x_0+\Delta x)-2x_0=2\Delta x" />。当 <MathFormula tex="\Delta x\to0" /> 时，<MathFormula tex="\Delta y\to0" />，这正好满足定义 1′。</p></template>
    </LessonExample>
    <LessonExample label="板书例 · 正弦函数">
      <p>角以弧度计。用增量定义证明 <MathFormula tex="f(x)=\sin x" /> 在每个实数点都连续。 <a class="tc" :href="replay(540)">09:00</a></p>
      <template #solution><p>任取 <MathFormula tex="x_0" />，用和差化积将含有 <MathFormula tex="\Delta x" /> 的小量分离出来：</p>
        <MathFormula display tex="\Delta y=\sin(x_0+\Delta x)-\sin x_0=2\sin\frac{\Delta x}{2}\cos\left(x_0+\frac{\Delta x}{2}\right)." />
        <p>由 <MathFormula tex="|\cos u|\le1" /> 和 <MathFormula tex="|\sin u|\le|u|" />，有</p>
        <MathFormula display tex="0\le|\Delta y|\le2\left|\sin\frac{\Delta x}{2}\right|\le|\Delta x|." />
        <p>右端趋于零，夹逼准则给出 <MathFormula tex="\Delta y\to0" />。估计对任意 <MathFormula tex="x_0" /> 成立，所以正弦函数在整个实数轴上连续。 <a class="tc" :href="replay(690)">11:30</a></p>
      </template>
    </LessonExample>
  </section>

  <section id="point-value" data-group="连续的定义">
    <h2>定义 1 · 极限等于函数值</h2>
    <PurposeCard ask="怎样检查函数在某一点是否连续？">看三件事，点值有没有，极限有没有，两者是否相等。做题时通常用这个形式。</PurposeCard>
    <div class="theorem"><h3>连续的极限定义</h3>
      <p>设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 的某个邻域内有定义。函数在 <MathFormula tex="x_0" /> 连续的充要条件是 <MathFormula tex="\lim_{x\to x_0}f(x)=f(x_0)" />。 <a class="tc" :href="replay(765)">12:45</a></p>
    </div>
    <p>为什么这和增量定义相同？令 <MathFormula tex="x=x_0+\Delta x" />，则 <MathFormula tex="\Delta x\to0" /> 就是 <MathFormula tex="x\to x_0" />。又因 <MathFormula tex="f(x_0)" /> 是固定的数，<MathFormula tex="f(x)-f(x_0)\to0" /> 与 <MathFormula tex="f(x)\to f(x_0)" /> 是同一要求。 <a class="tc" :href="replay(840)">14:00</a></p>
    <p><b>判断时逐项核对。</b> ① <MathFormula tex="f(x_0)" /> 有定义。② 当 <MathFormula tex="x\to x_0" /> 时，<MathFormula tex="f(x)" /> 的双侧有限极限存在。③ 这个极限等于 <MathFormula tex="f(x_0)" />。求极限看点的附近，求点值则要把 <MathFormula tex="x_0" /> 代进包含它的那一段。 <a class="tc" :href="replay(973)">16:13</a></p>
    <LessonExample label="重看正弦例 · 从增量读出极限">
      <p>已知正弦函数在任意 <MathFormula tex="x_0" /> 的增量都随 <MathFormula tex="\Delta x\to0" /> 而趋于零。求 <MathFormula tex="\lim_{x\to x_0}\sin x" />。 <a class="tc" :href="replay(1002)">16:42</a></p>
      <template #solution><p>增量写成 <MathFormula tex="\sin x-\sin x_0" />。既然这个差趋于零，就得到 <MathFormula tex="\lim_{x\to x_0}\sin x=\sin x_0" />。这次直接读出极限，依据是前面已经证明的连续性。</p></template>
    </LessonExample>
  </section>

  <section id="one-sided" data-group="连续的定义">
    <h2>定义 3、3′ · 左连续与右连续</h2>
    <PurposeCard ask="函数在端点只有一侧，怎样谈连续？">只检查有定义的那一侧。分段函数的分界点，也要先从左右两边分别检查。</PurposeCard>
    <div class="theorem"><h3>只从一侧靠近</h3>
      <p>点值 <MathFormula tex="f(x_0)" /> 有定义，且函数在相应一侧的邻域有定义。若 <MathFormula tex="\lim_{x\to x_0^-}f(x)=f(x_0)" />，称为左连续。若 <MathFormula tex="\lim_{x\to x_0^+}f(x)=f(x_0)" />，称为右连续。 <a class="tc" :href="replay(1065)">17:45</a> · <a class="tc" :href="replay(1140)">19:00</a></p>
    </div>
    <LessonExample label="板书读图 · 两支曲线在接点处错开">
      <p>图中接点取在 <MathFormula tex="x_0=0" />。实心点是函数在接点的取值。请读出左极限、右极限和函数值，判断函数在哪一侧连续。 <a class="tc" :href="replay(1165)">19:25</a></p>
      <figure class="example-plot"><img src="../assets/plots/continuity-one-sided.svg" alt="零的左侧曲线接到高度一的实心点，右侧曲线从高度二的空心点出发"><figcaption>从两侧分别沿曲线靠近纵轴，再读取纵轴上实心点的高度。</figcaption></figure>
      <template #solution><p>左极限为一，右极限为二，<MathFormula tex="f(0)=1" />。左极限与点值相同，故左连续。右极限与点值不同，故右侧不连续。若从右边令 <MathFormula tex="\Delta x\to0^+" />，此例的 <MathFormula tex="\Delta y\to2-1=1" />，输入的变化趋于零，输出仍有跳跃。 <a class="tc" :href="replay(1215)">20:15</a></p></template>
    </LessonExample>
    <PurposeCard ask="分段函数的接点，怎样确认接得上？">左右两侧各查一次，都等于该点的函数值才算接上。含参数的分段函数，也可以由此列方程求参数。</PurposeCard>
    <div class="theorem"><h3>一点连续的充要条件</h3>
      <p>在区间内点 <MathFormula tex="x_0" />，函数连续，当且仅当它在这里既左连续又右连续。理由是双侧极限存在且等于点值，恰好等价于两侧极限都等于这个点值。 <a class="tc" :href="replay(1244)">20:44</a></p>
    </div>
    <LessonExample label="例 1 · 指数与直线的接点">
      <p>已知下列分段函数，讨论它在 <MathFormula tex="x=0" /> 处的连续性。 <a class="tc" :href="replay(1290)">21:30</a></p>
      <MathFormula display tex="f(x)=\begin{cases}e^x,&x\ge0,\\x+1,&x<0.\end{cases}" />
      <template #solution><p>零属于指数这一段，故 <MathFormula tex="f(0)=e^0=1" />。从右侧取极限得 <MathFormula tex="\lim_{x\to0^+}e^x=1" />，从左侧取极限得 <MathFormula tex="\lim_{x\to0^-}(x+1)=1" />。两侧极限都等于点值，由充要条件可知它在零点连续。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-joined.svg" alt="左边的直线和右边的指数曲线都接到零处高度一的实心点"><figcaption>从左读直线，从右读指数曲线，两支在同一个实心点接合。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 在正弦商的缺口补值">
      <p>已知下列函数，判断它在零点是否连续。角以弧度计。 <a class="tc" :href="replay(1415)">23:35</a></p>
      <MathFormula display tex="f(x)=\begin{cases}\dfrac{\sin x}{x},&x\ne0,\\1,&x=0.\end{cases}" />
      <template #solution><p>第一重要极限给出 <MathFormula tex="\lim_{x\to0}\frac{\sin x}{x}=1" />。题目又规定 <MathFormula tex="f(0)=1" />，两者相等，所以连续。原来的商在零点没有定义，这里的点值来自分段定义的第二行。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-sinc.svg" alt="正弦商从左右两侧靠近高度一，零点处补上了高度一的实心点"><figcaption>两侧曲线确定要补的高度。实心点落在该高度，缺口恰好补齐。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书补例 · 接点属于哪一段">
      <p>讨论下列函数在 <MathFormula tex="x=1" /> 处的左连续性、右连续性和连续性。 <a class="tc" :href="replay(1515)">25:15</a></p>
      <MathFormula display tex="f(x)=\begin{cases}x^2+1,&x\le1,\\2x-1,&x>1.\end{cases}" />
      <template #solution><p>由第一段得 <MathFormula tex="f(1)=2" />。左极限为 <MathFormula tex="\lim_{x\to1^-}(x^2+1)=2" />，右极限为 <MathFormula tex="\lim_{x\to1^+}(2x-1)=1" />。因此左连续，右侧不连续，双侧极限不存在，函数在 <MathFormula tex="x=1" /> 处不连续。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-unequal.svg" alt="横坐标一处，抛物线接到高度二的实心点，直线接到高度一的空心点"><figcaption>等号在抛物线那一段，因此上方是实心点。右支趋近的空心点比它低一个单位。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="interval" data-group="连续的定义">
    <h2>定义 4 · 区间上的连续性</h2>
    <PurposeCard ask="从一个点连续，怎样推广到整段曲线连续？">内部的点查双侧，端点只查区间内的一侧。后面的最值定理和零点定理都要求先确认这件事。</PurposeCard>
    <div class="theorem"><h3>内点查双侧，端点从区间内查</h3>
      <p>若函数在区间 <MathFormula tex="I" /> 的每一点都连续，就称它在 <MathFormula tex="I" /> 上连续。在 <MathFormula tex="(a,b)" /> 上只需检查各内点。在 <MathFormula tex="[a,b]" /> 上还须验证 <MathFormula tex="\lim_{x\to a^+}f(x)=f(a)" /> 和 <MathFormula tex="\lim_{x\to b^-}f(x)=f(b)" />。半开区间只检查被包含的那个端点。 <a class="tc" :href="replay(1636)">27:16</a> · <a class="tc" :href="replay(1776)">29:36</a></p>
    </div>
    <figure class="example-plot"><img src="../assets/plots/continuity-intervals.svg" alt="开区间的两端为空心点，闭区间的两端为实心点，箭头从内部指向两个端点"><figcaption>看端点是否实心，再看能从哪边靠近它。闭区间左端点从右侧靠近，右端点从左侧靠近。</figcaption></figure>
    <p>前面已经证明 <MathFormula tex="\sin x" /> 在任意实数点连续，因此它在 <MathFormula tex="\mathbb R" /> 上连续。同样，<MathFormula tex="\cos x" /> 和任意多项式 <MathFormula tex="P(x)" /> 也在整个实数轴上连续。 <a class="tc" :href="replay(1815)">30:15</a></p>
  </section>

  <section id="breaks" data-group="间断点">
    <h2>间断点 · 连续的哪个条件失效了</h2>
    <p>按本课约定，设 <MathFormula tex="f" /> 在 <MathFormula tex="x_0" /> 的某个去心邻域内有定义。若点值缺失、双侧有限极限不存在，或有限极限与点值不同，就称 <MathFormula tex="x_0" /> 为间断点。一个点可以同时不满足多个条件。 <a class="tc" :href="replay(1890)">31:30</a></p>
    <div class="plot-pair">
      <figure class="example-plot"><img src="../assets/plots/point-undefined.svg" alt="去掉一个点的直线，两侧沿直线趋向同一个空心点"><figcaption>两侧趋于同一高度，空心点所在的横坐标没有点值。</figcaption></figure>
      <figure class="example-plot"><img src="../assets/plots/point-redefined.svg" alt="抛物线的两侧趋向高度一的空心点，同一横坐标处实际取高度二的实心点"><figcaption>两侧曲线确定极限，实心点确定取值。把单点移高能改变点值，两侧极限保持原值。 <a class="tc" :href="replay(2003)">33:23</a></figcaption></figure>
    </div>
    <PurposeCard ask="函数断开的方式很多，怎样分类？">只看左右两侧有没有有限的极限，就能分成两大类。先分大类，再看具体属于哪一种。</PurposeCard>
    <div class="theorem"><h3>先看两侧有限极限是否都存在</h3>
      <p>在已确认的间断点处，若左、右极限都存在且有限，称为<b>第一类间断点</b>。若至少有一侧没有有限极限，称为<b>第二类间断点</b>。这里说的“存在”指趋于一个确定的实数。 <a class="tc" :href="replay(2032)">33:52</a> · <a class="tc" :href="replay(2080)">34:40</a></p>
    </div>
  </section>

  <section id="removable" data-group="间断点">
    <h2>第一类 · 可去间断点</h2>
    <PurposeCard ask="哪种断点只改一个点就能修好？">曲线两边对得上，只是中间缺了一点或那一点放错了位置。把点值补成极限值，函数就连续了。</PurposeCard>
    <div class="theorem"><h3>两侧有限极限相同，点值缺失或不相等</h3>
      <p>若 <MathFormula tex="\lim_{x\to x_0}f(x)=A" /> 有限，而 <MathFormula tex="f(x_0)" /> 无定义或 <MathFormula tex="f(x_0)\ne A" />，则 <MathFormula tex="x_0" /> 是可去间断点。只须规定 <MathFormula tex="f(x_0)=A" />，函数就能在这一点连续。 <a class="tc" :href="replay(2190)">36:30</a></p>
    </div>
    <LessonExample label="板书例 · 可以约分的有理式">
      <p>设 <MathFormula tex="f(x)=\frac{x^2-4}{x-2}" />。判断 <MathFormula tex="x=2" /> 处间断点的类型，并说明怎样补值可使函数连续。 <a class="tc" :href="replay(2298)">38:18</a></p>
      <template #solution><p>原式在 <MathFormula tex="x=2" /> 处无定义。对 <MathFormula tex="x\ne2" />，有 <MathFormula tex="\frac{(x-2)(x+2)}{x-2}=x+2" />，故 <MathFormula tex="\lim_{x\to2}f(x)=4" />。约分只用于求附近的极限。这里是可去间断点，补上 <MathFormula tex="f(2)=4" /> 后连续。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-quotient-hole.svg" alt="直线经过纵截距二，横坐标二处高度四是一个空心点"><figcaption>沿直线从两边靠近缺口，都到达高度四。原图在此留空，补值时应把这个空心点填实。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书例 · 指数函数只改一个点">
      <p>设 <MathFormula tex="x\ne0" /> 时 <MathFormula tex="f(x)=e^x" />，另规定 <MathFormula tex="f(0)=2" />。判断零点属于哪类间断点，并给出能恢复连续性的点值。 <a class="tc" :href="replay(2470)">41:10</a></p>
      <template #solution><p>从左右两侧靠近零时都有 <MathFormula tex="e^x\to1" />，实际点值却是二。因此零点是第一类中的可去间断点，改为 <MathFormula tex="f(0)=1" /> 即可。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-exp-changed.svg" alt="零点两侧指数曲线接向高度一的空心点，同一横坐标高度二处为实心点"><figcaption>先沿曲线找空心点读出极限，再沿同一条竖线找实心点读出点值。修补时只移动实心点。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="jump" data-group="间断点">
    <h2>第一类 · 跳跃间断点</h2>
    <PurposeCard ask="曲线在一点突然跳到另一个高度，怎样判断？">两侧各自趋于一个确定的数，但两个数不同。这种断点改一个点值修不好。</PurposeCard>
    <div class="theorem"><h3>左右有限极限不相等</h3><p>若 <MathFormula tex="\lim_{x\to x_0^-}f(x)=L" />、<MathFormula tex="\lim_{x\to x_0^+}f(x)=R" /> 都有限，且 <MathFormula tex="L\ne R" />，则 <MathFormula tex="x_0" /> 是跳跃间断点。无论给这一点取什么值，都无法同时等于两个不同的高度。 <a class="tc" :href="replay(2533)">42:13</a> · <a class="tc" :href="replay(3390)">56:30</a></p></div>
    <LessonExample label="板书例 · 三段函数有两个接点">
      <p>画出下列函数的图像，分别判断 <MathFormula tex="x=-1" /> 与 <MathFormula tex="x=1" /> 处的连续性，并给间断点分类。 <a class="tc" :href="replay(2533)">42:13</a></p>
      <MathFormula display tex="f(x)=\begin{cases}x+1,&-1\le x<1,\\1,&x=1,\\0,&|x|>1.\end{cases}" />
      <template #solution><p>在 <MathFormula tex="x=-1" />，左侧常值为零，右侧 <MathFormula tex="x+1\to0" />，且 <MathFormula tex="f(-1)=0" />，所以连续。在 <MathFormula tex="x=1" />，左极限为二，点值为一，右极限为零。左右有限极限不相等，这里是第一类中的跳跃间断点。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-jump.svg" alt="负一处斜线与零高度的水平线相接，一处有高度二和零的空心点及高度一的实心点"><figcaption>在横坐标一处，从左读到上方空心点，从右读到下方空心点。中间的实心点只决定该点取值。 <a class="tc" :href="replay(2590)">43:10</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="second-kind" data-group="间断点">
    <h2>第二类 · 无穷间断点与振荡间断点</h2>
    <PurposeCard ask="函数值冲向无穷或不停振荡，怎样归类？">这时至少一侧没有有限极限，同样不能靠补一个点值修好。先看清属于哪种情形，再写结论。</PurposeCard>
    <div class="theorem"><h3>先分辨发散的方式</h3>
      <p>若至少一侧函数值趋于 <MathFormula tex="+\infty" /> 或 <MathFormula tex="-\infty" />，该点为无穷间断点。若函数值在靠近该点时持续振荡，至少一侧不能趋于确定的高度，可以出现振荡间断点。这两种是第二类中常见的情形。 <a class="tc" :href="replay(2610)">43:30</a> · <a class="tc" :href="replay(3090)">51:30</a></p>
    </div>
    <LessonExample label="例 2 · 倒数函数">
      <p>设 <MathFormula tex="f(x)=\frac1x" />。求 <MathFormula tex="x=0" /> 处的左右极限并判断间断类型。 <a class="tc" :href="replay(2640)">44:00</a></p>
      <template #solution><p>从负侧靠近零，小负数的倒数越来越负。从正侧靠近零，小正数的倒数越来越大：</p>
        <MathFormula display tex="\lim_{x\to0^-}\frac1x=-\infty,\qquad \lim_{x\to0^+}\frac1x=+\infty." />
        <p>两侧都没有有限极限，因此零点是第二类中的无穷间断点。若把两侧合写为趋于“无穷大”，说的是绝对值趋于正无穷，两侧符号仍须分别判断。</p>
        <figure class="example-plot"><img src="../assets/plots/infinite-reciprocal.svg" alt="倒数曲线在零的左侧向下发散，右侧向上发散"><figcaption>从左、右分别向纵轴靠近，一支不断向下，另一支不断向上。两支都越过任意固定的高度阈值。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="例 3 · 自变量在分母里的正弦">
      <p>设 <MathFormula tex="f(x)=\sin\frac1x" />。判断它在 <MathFormula tex="x=0" /> 的间断类型，并说明有界为什么仍可能没有极限。 <a class="tc" :href="replay(2865)">47:45</a></p>
      <template #solution><p>从右边靠近零时，相位 <MathFormula tex="\frac1x" /> 趋于正无穷，正弦不断往返于 <MathFormula tex="-1" /> 和 <MathFormula tex="1" /> 之间。要验证极限不存在，只需在同一侧找到两列点，它们的函数值趋向不同的数。例如对正整数 <MathFormula tex="n" /> 取</p>
        <MathFormula display tex="x_n=\frac{1}{2n\pi},\qquad t_n=\frac{1}{2n\pi+\frac{\pi}{2}}." />
        <p>两列都趋于 <MathFormula tex="0^+" />，但 <MathFormula tex="f(x_n)=0" />，<MathFormula tex="f(t_n)=1" />。右极限已经不存在，故零点是第二类中的振荡间断点。</p>
        <figure class="example-plot"><img src="../assets/plots/limit-oscillation.svg" alt="零点右侧的正弦振荡曲线，趋于零的两列横坐标上分别标出高度零和高度一"><figcaption>沿横轴向左靠近零，圆点始终停在高度零，三角标记始终停在高度一。曲线有界，振幅却没有缩小。 <a class="tc" :href="replay(3015)">50:15</a></figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="classification" data-group="综合判断">
    <h2>综合判断 · 从哪里找间断点</h2>
    <p>先标出分段接点、分母为零处，以及对数真数靠近零的边界，再在函数有定义的一侧计算极限。例如 <MathFormula tex="\tan x=\frac{\sin x}{\cos x}" /> 的候选点是 <MathFormula tex="x=\frac{\pi}{2}+k\pi" />（<MathFormula tex="k\in\mathbb Z" />），<MathFormula tex="\ln|x|" /> 在 <MathFormula tex="x\to0" /> 时两侧都趋于 <MathFormula tex="-\infty" />。分母等于零只能提示候选点，约分后的有限极限和无穷发散要分别判断。 <a class="tc" :href="replay(3165)">52:45</a> · <a class="tc" :href="replay(3270)">54:30</a></p>
    <p>对有双侧去心邻域的候选点：若两侧极限有限且相等，再查点值，判断连续或可去。若两侧有限却不等，就是跳跃。若至少一侧没有有限极限，再辨别发散、振荡等情形。 <a class="tc" :href="replay(3390)">56:30</a></p>
    <LessonExample label="板书综合例 · 有限点值与对数发散">
      <p>找出下列函数的全部间断点并分类。 <a class="tc" :href="replay(3540)">59:00</a></p>
      <MathFormula display tex="f(x)=\begin{cases}x^2+1,&x\le1,\\\ln(x-1),&x>1.\end{cases}" />
      <template #solution><p>两段在各自内部连续，只需检查接点一。左极限与点值均为二。从右侧看，<MathFormula tex="x-1\to0^+" />，所以 <MathFormula tex="\ln(x-1)\to-\infty" />。仅这一侧发散，就足以判定 <MathFormula tex="x=1" /> 是无穷间断点，也是唯一间断点。</p>
        <figure class="example-plot"><img src="../assets/plots/continuity-log-join.svg" alt="左侧抛物线接到一处高度二的实心点，右侧对数曲线在一的右边向下发散"><figcaption>在虚线右侧沿对数曲线向左读，曲线持续下落。虚线上的实心点只给出左段的终值。</figcaption></figure>
      </template>
    </LessonExample>
    <LessonExample label="板书综合例 · 接点之外还要查分母">
      <p>找出下列函数的全部间断点并分类。 <a class="tc" :href="replay(3615)">60:15</a></p>
      <MathFormula display tex="f(x)=\begin{cases}-1,&x\le0,\\\dfrac1{x-1},&x>0,\ x\ne1.\end{cases}" />
      <template #solution><p>有两个候选位置。零是换段处，左右极限都等于 <MathFormula tex="-1=f(0)" />，所以连续。一是右段分母的零点，从左侧取倒数趋于 <MathFormula tex="-\infty" />，从右侧趋于 <MathFormula tex="+\infty" />。唯一间断点是 <MathFormula tex="x=1" />，类型为第二类中的无穷间断点。 <a class="tc" :href="replay(3690)">61:30</a></p>
        <figure class="example-plot"><img src="../assets/plots/continuity-reciprocal-join.svg" alt="常值段在零处和倒数曲线相接，倒数曲线在一的两侧分别向下与向上发散"><figcaption>先看零处的两段是否接上，再看虚线一处的两支。公式换段的位置与曲线发散的位置不同。</figcaption></figure>
      </template>
    </LessonExample>
  </section>

  <section id="application" data-group="程序应用">
    <h2>程序应用 · 让动画换段时位置连续</h2>
    <LessonExample label="程序题 · 求第二段的起始位置">
      <p>动画的时间单位是秒，位置单位是像素。前一秒的位置为 <MathFormula tex="s(t)=40t" />（<MathFormula tex="0\le t<1" />），从第一秒起改为 <MathFormula tex="s(t)=c+20(t-1)" />（<MathFormula tex="t\ge1" />）。求使切换处位置连续的 <MathFormula tex="c" />，再用 Python 查看切换前后的位置。</p>
      <template #solution><p>左极限为四十。右极限和切换瞬间的实际位置都等于 <MathFormula tex="c" />，所以令 <MathFormula tex="c=40" />。两段的移动速度可以不同，只要位置在交界处接上，画面中的物体就不会突然换位置。</p>
        <pre><code>def position(t):
    if t &lt; 1:
        return 40 * t
    return 40 + 20 * (t - 1)

for t in (0.999, 1.0, 1.001):
    print(f"{t:.3f} 秒  {position(t):.3f} 像素")</code></pre>
        <p>三次采样分别给出 <MathFormula tex="39.960" />、<MathFormula tex="40.000" />、<MathFormula tex="40.020" /> 像素。采样可以检查程序是否接对了分支，连续性的依据是上面算出的左右极限与点值相等。</p>
      </template>
    </LessonExample>
  </section>
</article>
</template>

<style scoped>
.lesson-body figure.example-plot { width: min(100%, 280px); margin: 1em 0; }
.plot-pair { display: flex; flex-wrap: wrap; gap: 0 1.5em; }
pre { max-width: 100%; overflow-x: auto; }
</style>
