<script setup>
import BjtStructure from './BjtStructure.vue'
import BjtTransport from './BjtTransport.vue'
import BjtCircuit from './BjtCircuit.vue'
import BjtGain from './BjtGain.vue'
import './electronics.css'
</script>

<template>
  <article class="lesson-body electronics transistor">
    <section id="structure" data-group="三极管的结构">
      <h2>三个区、两个结、三个电极</h2>
      <p>第二节用一块 P 型和一块 N 型半导体得到一个 PN 结。在同一块晶体上做出三个相间的掺杂区，就得到两个靠得很近的 PN 结。</p>
      <p class="definition"><strong>双极型晶体管</strong>通常简称三极管，英文缩写为 BJT。它由<strong>发射区、基区、集电区</strong>组成，分别引出<strong>发射极 E、基极 B、集电极 C</strong>。发射区与基区之间是<strong>发射结</strong>，集电区与基区之间是<strong>集电结</strong>。自由电子和空穴都参与导电，所以称为“双极型”。</p>
      <BjtStructure />
      <p>按三个区的排列，三极管分为 NPN 型和 PNP 型。两者原理相同，工作时的电压极性和电流方向相反。下面以 NPN 型为主。</p>
    </section>

    <section id="features" data-group="三极管的结构">
      <h2>三个区为什么做得不一样？</h2>
      <table aria-label="三极管三个区的结构特点和作用">
        <thead><tr><th scope="col">区域</th><th scope="col">结构特点</th><th scope="col">作用</th></tr></thead>
        <tbody>
          <tr><th scope="row">发射区</th><td>掺杂浓度很高</td><td>提供大量载流子</td></tr>
          <tr><th scope="row">基区</th><td>很薄，掺杂浓度低</td><td>让大部分载流子穿过，只复合一小部分</td></tr>
          <tr><th scope="row">集电区</th><td>掺杂浓度较低，集电结面积大</td><td>收集载流子，承受较高的反向电压</td></tr>
        </tbody>
      </table>
      <p>这些差别是电流放大的内部条件。把两个二极管背靠背接起来，虽然也有两个 PN 结，中间却没有共用的薄基区，电子到不了另一个结，所以不能当三极管用。</p>
      <p>发射区和集电区虽然类型相同，掺杂浓度和结面积却不同。把 C、E 对调使用，放大倍数通常会大幅下降。</p>
    </section>

    <section id="bias" data-group="电流放大原理">
      <h2>放大需要怎样的外加电压？</h2>
      <p class="definition"><strong>放大的外部条件</strong>　发射结正偏，集电结反偏。</p>
      <p>对 NPN 型，发射结正偏要求基极电位高于发射极，集电结反偏要求集电极电位高于基极。PNP 型的大小关系正好相反。</p>
      <MathFormula display tex="\text{NPN：}V_C>V_B>V_E" />
      <MathFormula display tex="\text{PNP：}V_C<V_B<V_E" />
      <p>两种管子的<strong>基极电位都居中</strong>。发射结导通时，硅管的 <MathFormula tex="|U_{BE}|" /> 约为 <MathFormula tex="0.7\,\mathrm V" />，锗管约为 <MathFormula tex="0.2\sim0.3\,\mathrm V" />。由此可以从实测电位识别电极。</p>
      <LessonExample label="例题 · 由电位识别电极">
        <p>两只三极管都工作在放大状态，测得三个引脚的对地电位如下。判断每只管子的类型、材料和各引脚对应的电极。</p>
        <table aria-label="两只三极管三个引脚的对地电位">
          <thead><tr><th scope="col">管子</th><th scope="col">引脚 1</th><th scope="col">引脚 2</th><th scope="col">引脚 3</th></tr></thead>
          <tbody>
            <tr><th scope="row">甲</th><td><MathFormula tex="2.7\,\mathrm V" /></td><td><MathFormula tex="8\,\mathrm V" /></td><td><MathFormula tex="2\,\mathrm V" /></td></tr>
            <tr><th scope="row">乙</th><td><MathFormula tex="6\,\mathrm V" /></td><td><MathFormula tex="5.8\,\mathrm V" /></td><td><MathFormula tex="1\,\mathrm V" /></td></tr>
          </tbody>
        </table>
        <template #solution>
          <p>先找居中的电位，它是基极。再找与基极只差零点几伏的引脚，它是发射极。剩下的是集电极。</p>
          <p><strong>甲管</strong>　引脚 1 是 B，引脚 3 是 E，引脚 2 是 C。<MathFormula tex="U_{BE}=(2.7-2)\,\mathrm V=0.7\,\mathrm V" />，且集电极电位最高，所以是 NPN 型硅管。</p>
          <p><strong>乙管</strong>　引脚 2 是 B，引脚 1 是 E，引脚 3 是 C。<MathFormula tex="U_{BE}=(5.8-6)\,\mathrm V=-0.2\,\mathrm V" />，且集电极电位最低，所以是 PNP 型锗管。</p>
        </template>
      </LessonExample>
    </section>

    <section id="transport" data-group="电流放大原理">
      <h2>电子怎样从发射区到达集电区？</h2>
      <p>给 NPN 管加上合适的偏置后，依次切换下面的过程，观察电子去了哪里。</p>
      <BjtTransport />
      <p>集电结反偏，本来只有很小的反向电流。现在发射区把大量电子送进了基区，它们在 P 型基区里是少子，正好会被集电结的电场扫走。所以反偏的集电结也能流过较大的电流。</p>
      <p>管子做好后，到达集电区的电子与在基区复合的电子之间，比例大致固定。<strong>基极电流稍有增加，集电极电流就按这个比例增加得更多。</strong>这就是电流放大。增加的能量来自集电极电源，三极管只起控制作用。</p>
    </section>

    <section id="currents" data-group="直流放大倍数">
      <h2>三个电流之间有什么关系？</h2>
      <BjtCircuit />
      <p>把整个三极管看作一个节点，流入的电流等于流出的电流。</p>
      <MathFormula display tex="I_E=I_B+I_C" />
      <p>这个关系来自基尔霍夫电流定律，在任何工作状态下都成立。PNP 管的三个电流方向全部反过来，等式不变。放大状态下 <MathFormula tex="I_B" /> 很小，所以 <MathFormula tex="I_C\approx I_E" />。</p>
    </section>

    <section id="beta" data-group="直流放大倍数">
      <h2>定义 · 直流放大倍数</h2>
      <div class="definition">
        <p><strong>共发射极直流电流放大系数</strong>简称直流放大倍数，记为 <MathFormula tex="\bar\beta" />。三极管处于放大状态，且漏电流可以忽略时，它等于集电极直流电流与基极直流电流之比。</p>
        <MathFormula display tex="\bar\beta\approx\frac{I_C}{I_B}" />
        <p>数据手册中常写作 <MathFormula tex="h_{FE}" />。它没有单位，计算前要把两个电流换成相同单位。</p>
      </div>
      <p>已知 <MathFormula tex="\bar\beta" /> 和基极电流，就能求出另外两个电流。</p>
      <MathFormula display tex="I_C\approx\bar\beta I_B,\qquad I_E\approx(1+\bar\beta)I_B" />
      <p>小功率管的 <MathFormula tex="\bar\beta" /> 常在几十到几百之间。同一型号的管子差别可能很大，同一只管子的值也会随集电极电流和温度变化，温度升高时通常增大。</p>
      <p><strong>与交流放大倍数的区别。</strong><MathFormula tex="\bar\beta" /> 用某个工作点的电流总量相除，<MathFormula tex="\beta" /> 用该点附近的电流变化量相除。在特性较均匀的放大区，两者接近，估算时常不区分。</p>
      <MathFormula display tex="\beta=\frac{\Delta I_C}{\Delta I_B}" />
      <LessonExample label="例题 · 由两个电流求放大倍数">
        <p>一只工作在放大状态的 NPN 管，测得 <MathFormula tex="I_B=20\,\mathrm{\mu A}" />，<MathFormula tex="I_C=2.4\,\mathrm{mA}" />，漏电流可忽略。求 <MathFormula tex="\bar\beta" /> 和 <MathFormula tex="I_E" />。若 <MathFormula tex="\bar\beta" /> 不变，基极电流增至 <MathFormula tex="25\,\mathrm{\mu A}" /> 且管子仍在放大状态，集电极电流增加多少？</p>
        <template #solution>
          <p>先统一单位，<MathFormula tex="2.4\,\mathrm{mA}=2400\,\mathrm{\mu A}" />。</p>
          <MathFormula display tex="\bar\beta\approx\frac{2400\,\mathrm{\mu A}}{20\,\mathrm{\mu A}}=120" />
          <MathFormula display tex="I_E=(0.02+2.4)\,\mathrm{mA}=2.42\,\mathrm{mA}" />
          <p>基极电流增至 <MathFormula tex="25\,\mathrm{\mu A}" /> 时，<MathFormula tex="I_C\approx120\times25\,\mathrm{\mu A}=3\,\mathrm{mA}" />。基极只增加了 <MathFormula tex="5\,\mathrm{\mu A}" />，集电极增加了 <MathFormula tex="0.6\,\mathrm{mA}" />，即 <MathFormula tex="600\,\mathrm{\mu A}" />。</p>
        </template>
      </LessonExample>
    </section>

    <section id="alpha" data-group="直流放大倍数">
      <h2>定义 · 共基极直流放大系数</h2>
      <p>有时更关心发射极电流中有多大比例到达集电极。忽略漏电时，这个比例记为 <MathFormula tex="\bar\alpha" />。</p>
      <MathFormula display tex="\bar\alpha\approx\frac{I_C}{I_E}" />
      <p>把 <MathFormula tex="I_E=I_B+I_C" /> 代入，分子、分母同除以 <MathFormula tex="I_B" />，就得到它与 <MathFormula tex="\bar\beta" /> 的关系。</p>
      <MathFormula display tex="\bar\alpha=\frac{\bar\beta}{1+\bar\beta},\qquad \bar\beta=\frac{\bar\alpha}{1-\bar\alpha}" />
      <p><MathFormula tex="\bar\alpha" /> 小于 1 但很接近 1。例如 <MathFormula tex="\bar\beta=100" /> 时，<MathFormula tex="\bar\alpha=\frac{100}{101}\approx0.99" />，表示约 99% 的发射极电流到达集电极。</p>
    </section>

    <section id="leakage" data-group="直流放大倍数">
      <h2>考虑漏电流时怎样修正？</h2>
      <p>上面的载流子图中还有一股漏电。发射极开路时，集电结的反向饱和电流记为 <MathFormula tex="I_{CBO}" />。它从集电极流向基极，使集电极电流偏大，使外部基极电流偏小。扣除它的影响后，得到较完整的定义。</p>
      <MathFormula display tex="\bar\beta=\frac{I_C-I_{CBO}}{I_B+I_{CBO}}" />
      <p>整理得到集电极电流。</p>
      <MathFormula display tex="I_C=\bar\beta I_B+(1+\bar\beta)I_{CBO}" />
      <p>后一项记为<strong>穿透电流</strong> <MathFormula tex="I_{CEO}" />。它是基极开路时，集电极与发射极之间的电流。</p>
      <MathFormula display tex="I_{CEO}=(1+\bar\beta)I_{CBO}" />
      <p>漏电流随温度升高而增大。小功率硅管在常温下的漏电流通常很小，可以直接用 <MathFormula tex="I_C\approx\bar\beta I_B" />。锗管或高温场合要留意这一项。</p>
      <LessonExample label="例题 · 漏电流造成多大误差？">
        <p>某管工作在放大状态，<MathFormula tex="\bar\beta=100" />，<MathFormula tex="I_{CBO}=0.1\,\mathrm{\mu A}" />，<MathFormula tex="I_B=10\,\mathrm{\mu A}" />。求 <MathFormula tex="I_{CEO}" /> 和 <MathFormula tex="I_C" />，并判断直接用 <MathFormula tex="\bar\beta I_B" /> 估算是否合适。</p>
        <template #solution>
          <MathFormula display tex="I_{CEO}=(1+100)\times0.1\,\mathrm{\mu A}=10.1\,\mathrm{\mu A}" />
          <MathFormula display tex="I_C=(100\times10+10.1)\,\mathrm{\mu A}=1010.1\,\mathrm{\mu A}" />
          <p>直接估算得 <MathFormula tex="1000\,\mathrm{\mu A}" />，只比准确结果小约 1%，这里可以忽略漏电流。若基极电流更小或温度更高，漏电流所占的比例会增大。</p>
        </template>
      </LessonExample>
    </section>

    <section id="limit" data-group="适用条件">
      <h2>基极电流越大，集电极电流就越大吗？</h2>
      <p>集电极电流流过 <MathFormula tex="R_C" /> 会产生压降，管子两端的电压随之降低。</p>
      <MathFormula display tex="U_{CE}=V_{CC}-I_CR_C" />
      <p>下面取 <MathFormula tex="V_{CC}=12\,\mathrm V" />，<MathFormula tex="R_C=2\,\mathrm{k\Omega}" />。先选定放大倍数，再逐渐增大基极电流，观察比值从哪里开始下降。</p>
      <BjtGain />
      <p>当 <MathFormula tex="U_{CE}" /> 降得很低时，集电结不再反偏，收集电子的能力减弱，管子进入<strong>饱和</strong>状态。这时 <MathFormula tex="I_C&lt;\bar\beta I_B" />，直流放大倍数的公式不再适用。</p>
      <p class="reference">演示忽略漏电流，把饱和压降固定为 0.3 V，并把放大到饱和的过渡简化为一个转折点。实际管子的过渡是逐渐发生的。</p>
      <LessonExample label="例题 · 先算电流，再验算状态">
        <p>硅 NPN 管接在上面的电路中，<MathFormula tex="V_{CC}=12\,\mathrm V" />，<MathFormula tex="R_C=2\,\mathrm{k\Omega}" />，<MathFormula tex="\bar\beta=100" />，饱和压降取 <MathFormula tex="0.3\,\mathrm V" />。分别求 <MathFormula tex="I_B=40\,\mathrm{\mu A}" /> 和 <MathFormula tex="80\,\mathrm{\mu A}" /> 时的 <MathFormula tex="I_C" /> 与 <MathFormula tex="U_{CE}" />。</p>
        <template #solution>
          <p>先假设管子处于放大状态。<MathFormula tex="I_B=40\,\mathrm{\mu A}" /> 时，</p>
          <MathFormula display tex="I_C=100\times40\,\mathrm{\mu A}=4\,\mathrm{mA}" />
          <MathFormula display tex="U_{CE}=12\,\mathrm V-4\,\mathrm{mA}\times2\,\mathrm{k\Omega}=4\,\mathrm V" />
          <p>集电极电位高于基极，集电结反偏，假设成立。</p>
          <p><MathFormula tex="I_B=80\,\mathrm{\mu A}" /> 时，按同样方法会得到 <MathFormula tex="I_C=8\,\mathrm{mA}" /> 和 <MathFormula tex="U_{CE}=-4\,\mathrm V" />。这个电路不可能给出负的管压降，所以假设不成立，管子已经饱和。取 <MathFormula tex="U_{CE}\approx0.3\,\mathrm V" />，</p>
          <MathFormula display tex="I_C\approx\frac{(12-0.3)\,\mathrm V}{2\,\mathrm{k\Omega}}=5.85\,\mathrm{mA}" />
          <p>此时电流之比约为 73，它不是这只管子的 <MathFormula tex="\bar\beta" />。</p>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>给一批三极管按放大倍数分档</h2>
      <LessonExample label="程序题 · 排除无效测量再分档">
        <p>测试台记录了四只硅 NPN 管的数据。每组依次为基极电流（微安）、集电极电流（微安）和管压降 <MathFormula tex="U_{CE}" />（毫伏）。</p>
        <table aria-label="四只三极管的测量数据">
          <thead><tr><th scope="col">编号</th><th scope="col"><MathFormula tex="I_B" /></th><th scope="col"><MathFormula tex="I_C" /></th><th scope="col"><MathFormula tex="U_{CE}" /></th></tr></thead>
          <tbody>
            <tr><th scope="row">Q1</th><td>20</td><td>2400</td><td>7200</td></tr>
            <tr><th scope="row">Q2</th><td>20</td><td>4200</td><td>3600</td></tr>
            <tr><th scope="row">Q3</th><td>80</td><td>5850</td><td>300</td></tr>
            <tr><th scope="row">Q4</th><td>0</td><td>0</td><td>12000</td></tr>
          </tbody>
        </table>
        <p>忽略漏电流。规定基极电流大于零且管压降不低于 <MathFormula tex="1000\,\mathrm{mV}" /> 时，测量才有效。放大倍数低于 200 为 A 档，其余为 B 档。用 Python 输出每只管子的结果。</p>
        <template #solution>
          <p>电流比只有在放大状态下才等于 <MathFormula tex="\bar\beta" />。所以先检查基极电流和管压降，再做除法。这样既排除了饱和数据，也避免了除以零。</p>
          <pre><code>data = {
    "Q1": (20, 2400, 7200),
    "Q2": (20, 4200, 3600),
    "Q3": (80, 5850, 300),
    "Q4": (0, 0, 12000),
}
for name, (ib, ic, uce) in data.items():
    if ib &lt;= 0 or uce &lt; 1000:
        print(name, "重测")
        continue
    beta = ic / ib
    grade = "A" if beta &lt; 200 else "B"
    print(name, beta, grade)</code></pre>
          <p>Q1 的放大倍数为 120，属于 A 档。Q2 为 210，属于 B 档。Q3 已饱和，Q4 没有基极电流，都需要重测。若不检查管压降，Q3 会被误判为放大倍数约 73 的管子。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.transistor .definition :deep(.display-formula) { font-size: 1em; }
@media (max-width: 400px) { .transistor :deep(.display-formula) { font-size: 15px; } }
</style>
