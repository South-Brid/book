<script setup>
import ZenerCurve from './ZenerCurve.vue'
import ZenerCircuit from './ZenerCircuit.vue'
import ZenerRegulator from './ZenerRegulator.vue'
import './electronics.css'
</script>

<template>
  <article class="lesson-body electronics zener">
    <section id="breakdown" data-group="稳压原理">
      <h2>反向击穿为什么能稳压？</h2>
      <p>第三节的伏安曲线上有一段特别陡。进入反向击穿区后，管子两端的电压只变化一点，反向电流就能变化很多。反过来看，<strong>即使电流发生较大变化，管子两端的电压也只变化一点</strong>。稳压管正是利用了这个特性。</p>
      <p class="definition"><strong>稳压二极管</strong>又称齐纳二极管，简称稳压管。它能在规定的反向击穿工作范围内维持近似恒定的端电压。正向接入时，它的特性与普通硅二极管相似。</p>
      <p>第三节以阳极到阴极为正方向，反向击穿画在第三象限。为了看清稳压区，这里只画反向部分，改用阴极 K 对阳极 A 的电压 <MathFormula tex="U_{KA}=V_K-V_A" /> 和从 K 流向 A 的电流 <MathFormula tex="I_Z" />，两者都取正值。</p>
      <ZenerCurve />
      <p>结合第四节的切线来看，稳压管的动态电阻 <MathFormula tex="r_z" /> 很小。在同一工作点附近，<MathFormula tex="\Delta U_{KA}\approx r_z\Delta I_Z" />。真实曲线有一定倾斜，所以稳压管只能让电压<strong>近似稳定</strong>。</p>
      <p>击穿电压较低时，常以电子隧穿引起的<strong>齐纳击穿</strong>为主。击穿电压较高时，载流子在强电场中加速，碰撞产生更多电子和空穴，常以这种<strong>雪崩击穿</strong>为主。两种机制也可以同时存在。</p>
      <p>只要稳压管的电流、功耗和结温都在允许范围内，就可以在击穿区持续工作。若没有限流，电流过大引起的发热可能损坏器件。</p>
      <p class="reference">延伸阅读　<a href="https://assets.nexperia.com/documents/application-note/AN90031.pdf#page=2">安世半导体 AN90031 应用笔记</a>的图 2 展示稳压管的伏安特性，图 9 展示并联稳压电路。</p>
    </section>

    <section id="ratings" data-group="稳压原理">
      <h2>怎样看稳压管的参数？</h2>
      <ul>
        <li><strong>稳定电压 <MathFormula tex="U_Z" /></strong> 在规定的测试电流和温度下测得。实际值有公差，也会随电流和温度变化。</li>
        <li><strong>最小稳压电流 <MathFormula tex="I_{Z\min}" /></strong> 是满足指定稳压要求所需的电流下限。低于它时，工作点靠近曲线拐点，输出可能偏低。</li>
        <li><strong>最大允许功耗 <MathFormula tex="P_{ZM}" /></strong> 随散热条件和环境温度而变。稳压管承受的功耗是它自身的端电压与支路电流之积。</li>
      </ul>
      <MathFormula display tex="P_Z=U_{KA}I_Z\approx U_ZI_Z" />
      <p>若题目只给出功耗上限，按恒压近似可估算电流上限。若器件还另有电流限制，要同时满足两项限制。</p>
      <MathFormula display tex="I_{Z\max}\approx\frac{P_{ZM}}{U_Z}" />
    </section>

    <section id="shunt" data-group="并联稳压电路">
      <h2>为什么要反接、并联、串电阻？</h2>
      <ZenerCircuit />
      <ul>
        <li><strong>反接稳压管。</strong>阴极 K 接高电位，阳极 A 接低电位，才能利用反向击穿区。接反了会变成正向导通。</li>
        <li><strong>与负载并联。</strong>稳压管和负载接在同一对节点之间，两端电压相同。稳压管的电压稳定，负载电压也就稳定。</li>
        <li><strong>在输入端串联限流电阻。</strong>电阻 <MathFormula tex="R" /> 分担输入电压与输出电压之差，限制电源提供的总电流。</li>
      </ul>
      <div class="definition">
        <p><strong>基尔霍夫电流定律</strong>　在这个直流电路的输出节点，电荷没有持续积累，流入的电流等于流出的电流之和。</p>
        <MathFormula display tex="I_R=I_L+I_Z" />
        <p>用欧姆定律分别求限流电阻和负载中的电流，剩下的电流就流过稳压管。</p>
        <MathFormula display tex="I_R=\frac{U_i-U_o}{R},\qquad I_L=\frac{U_o}{R_L}" />
      </div>
      <p><strong>输入电压升高时</strong>，若负载电阻不变，负载电流近似不变。新增电流主要流过稳压管，使限流电阻的压降增大，抵消了大部分输入电压的增量。</p>
      <p><strong>负载变重时</strong>，负载电阻减小，负载需要更多电流。若输入和输出电压都基本不变，总电流几乎不变，稳压管电流就相应减小。一旦它低于下限，就不能再保证稳压。</p>
    </section>

    <section id="experiment" data-group="并联稳压电路">
      <h2>调节输入和负载，观察电流分配</h2>
      <p>下面用一组教学参数演示。取 <MathFormula tex="U_Z=6\,\mathrm V" />、<MathFormula tex="R=300\,\Omega" />、<MathFormula tex="I_{Z\min}=5\,\mathrm{mA}" /> 和 <MathFormula tex="P_{ZM}=120\,\mathrm{mW}" />，允许的稳压电流上限为 <MathFormula tex="20\,\mathrm{mA}" />。</p>
      <p>保持默认负载，逐渐降低输入电压，观察稳压管电流何时减到零。再把输入调高，切换到空载，观察原先流过负载的电流去了哪里。</p>
      <ZenerRegulator />
      <p class="reference">蓝段与棕段分别表示负载和稳压管分到的电流，两段合起来是总电流。演示采用理想折线模型，忽略漏电与稳压区的微小压降变化。电流不足或功耗超限时，读数仅用来检验模型假设。</p>
    </section>

    <section id="check" data-group="分析与选阻">
      <h2>先假设稳压，再验算电流</h2>
      <p>先假设稳压管工作正常，取 <MathFormula tex="U_o\approx U_Z" />。由输出节点的电流关系，求出这个假设要求的稳压管电流。</p>
      <MathFormula display tex="I_Z\approx\frac{U_i-U_Z}{R}-\frac{U_Z}{R_L}" />
      <ul>
        <li>若 <MathFormula tex="I_{Z\min}\le I_Z\le I_{Z\max}" />，且功耗满足要求，恒压近似成立。</li>
        <li>若 <MathFormula tex="0&lt;I_Z&lt;I_{Z\min}" />，稳压电流不足，准确的输出电压要结合实际伏安曲线求解。</li>
        <li>若 <MathFormula tex="I_Z\le 0" />，限流电阻提供的电流至多刚够负载使用。忽略反向漏电，将稳压管视为开路，按分压计算。</li>
      </ul>
      <MathFormula display tex="U_o\approx U_i\frac{R_L}{R+R_L}" />
      <p>若所需电流超过上限，应重新选择限流电阻或器件。即使算出的输出电压等于标称值，这个工作状态也不符合要求。</p>
      <LessonExample label="例题 · 输入电压高于稳压值就够了吗？">
        <p>下图中 <MathFormula tex="U_i=9\,\mathrm V" />，<MathFormula tex="U_Z=5.1\,\mathrm V" />，<MathFormula tex="R=R_L=1\,\mathrm{k\Omega}" />。采用理想折线模型，忽略反向漏电。判断稳压管能否稳压，并求输出电压。</p>
        <ZenerCircuit />
        <template #solution>
          <p>若输出能达到 <MathFormula tex="5.1\,\mathrm V" />，则两个电阻中的电流分别为</p>
          <MathFormula display tex="I_R=\frac{(9-5.1)\,\mathrm V}{1\,\mathrm{k\Omega}}=3.9\,\mathrm{mA}" />
          <MathFormula display tex="I_L=\frac{5.1\,\mathrm V}{1\,\mathrm{k\Omega}}=5.1\,\mathrm{mA}" />
          <p>两者相减得到 <MathFormula tex="-1.2\,\mathrm{mA}" />，说明限流电阻提供的电流连负载都不够用，假设不成立。实际稳压管支路电流近似为零。</p>
          <p>两个相等的电阻串联分压，得到</p>
          <MathFormula display tex="U_o=9\,\mathrm V\times\frac{1}{1+1}=4.5\,\mathrm V" />
          <p>输出低于稳压值，符合稳压管尚未进入击穿区的判断。</p>
        </template>
      </LessonExample>
    </section>

    <section id="resistor" data-group="分析与选阻">
      <h2>限流电阻有多大的选择余地？</h2>
      <p>选电阻要检查两个极端。<strong>输入最低、负载最重</strong>时，稳压管分到的电流最少，电阻不能过大。<strong>输入最高、负载最轻</strong>时，稳压管分到的电流最多，电阻不能过小。</p>
      <LessonExample label="例题 · 确定限流电阻的范围">
        <p>沿用上图的接法。输入电压在 <MathFormula tex="9\,\mathrm V" /> 到 <MathFormula tex="12\,\mathrm V" /> 之间，负载电阻在 <MathFormula tex="600\,\Omega" /> 到 <MathFormula tex="1200\,\Omega" /> 之间。取 <MathFormula tex="U_Z=6\,\mathrm V" />、<MathFormula tex="I_{Z\min}=5\,\mathrm{mA}" />、<MathFormula tex="P_{ZM}=210\,\mathrm{mW}" />。</p>
        <p>按恒压模型，忽略温度和公差，最大电流只受管耗限制。求限流电阻的允许范围，并检验 <MathFormula tex="180\,\Omega" /> 是否合适。</p>
        <template #solution>
          <p>稳压管电流的上限为</p>
          <MathFormula display tex="I_{Z\max}=\frac{210\,\mathrm{mW}}{6\,\mathrm V}=35\,\mathrm{mA}" />
          <p>负载电流最大为 <MathFormula tex="\frac{6\,\mathrm V}{600\,\Omega}=10\,\mathrm{mA}" />，最小为 <MathFormula tex="\frac{6\,\mathrm V}{1200\,\Omega}=5\,\mathrm{mA}" />。</p>
          <p>低输入、重负载时，总电流至少要供给负载和稳压管各自所需的电流，因此</p>
          <MathFormula display tex="R\le\frac{(9-6)\,\mathrm V}{(10+5)\,\mathrm{mA}}=200\,\Omega" />
          <p>高输入、轻负载时，总电流不能超过负载电流与稳压管允许最大电流之和，因此</p>
          <MathFormula display tex="R\ge\frac{(12-6)\,\mathrm V}{(5+35)\,\mathrm{mA}}=150\,\Omega" />
          <p>取交集得到 <MathFormula tex="150\,\Omega\le R\le200\,\Omega" />。选 <MathFormula tex="180\,\Omega" /> 时，两个极端下的稳压管电流约为 <MathFormula tex="6.67\,\mathrm{mA}" /> 和 <MathFormula tex="28.33\,\mathrm{mA}" />，均满足要求。</p>
          <p>此时最大管耗约为 <MathFormula tex="170\,\mathrm{mW}" />。限流电阻自身的最大功耗也要核对。</p>
          <MathFormula display tex="P_{R\max}=\frac{(6\,\mathrm V)^2}{180\,\Omega}=0.2\,\mathrm W" />
          <p>这个范围只对题设负载成立。实际选件还要考虑器件公差和散热条件。环境温度升高时，器件允许耗散的最大功率通常会降低。</p>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>负载拔掉以后，稳压管会超限吗？</h2>
      <LessonExample label="程序题 · 筛选允许空载的限流电阻">
        <p>输入为 <MathFormula tex="9\sim12\,\mathrm V" />，稳压管参数为 <MathFormula tex="6\,\mathrm V" />、最小稳压电流 <MathFormula tex="5\,\mathrm{mA}" />、最大管耗 <MathFormula tex="210\,\mathrm{mW}" />。最重负载为 <MathFormula tex="600\,\Omega" />，最轻时负载完全断开。</p>
        <ZenerCircuit open />
        <p>按恒压模型，忽略温度和公差。用 Python 从 <MathFormula tex="150" />、<MathFormula tex="180" />、<MathFormula tex="200" />、<MathFormula tex="220\,\Omega" /> 中筛出既能在重载时稳压、又能在空载时满足管耗限制的电阻，允许取边界值。</p>
        <template #solution>
          <p>低输入重载时，负载取走 <MathFormula tex="10\,\mathrm{mA}" />。高输入空载时，全部电流都流过稳压管。两种情况下限流电阻的压降分别为 <MathFormula tex="3000\,\mathrm{mV}" /> 和 <MathFormula tex="6000\,\mathrm{mV}" />。用毫伏除以欧姆得到毫安，再乘以稳压值（伏）得到毫瓦。</p>
          <pre><code>rs = (150, 180, 200, 220)
for r in rs:
    low = 3000 / r - 10
    high = 6000 / r
    p = 6 * high
    if low &gt;= 5 and p &lt;= 210:
        print(r)</code></pre>
          <p>程序输出 <MathFormula tex="180" /> 和 <MathFormula tex="200" />。选 <MathFormula tex="150\,\Omega" /> 时，空载管耗会达到 <MathFormula tex="240\,\mathrm{mW}" />。选 <MathFormula tex="220\,\Omega" /> 时，最低输入下的重载稳压电流仅约 <MathFormula tex="3.64\,\mathrm{mA}" />。</p>
          <p>空载时没有电流流过负载，稳压管却可能发热最多。若设备允许拔掉负载，就应把这种情况也算进去。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.zener ul { padding-left: 1.4em; }
.zener li + li { margin-top: 8px; }
.zener .definition :deep(.display-formula) { font-size: 1em; }
@media (max-width: 400px) {
  .zener :deep(.display-formula) { font-size: 15px; }
}
</style>
