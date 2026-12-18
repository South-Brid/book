<script setup>
import { computed, ref } from 'vue'
import DiodeTangent from './DiodeTangent.vue'
import SmallSignalCircuit from './SmallSignalCircuit.vue'
import './electronics.css'

// Example values use millivolts, microamps and ohms throughout.
const input = ref(51.3)
const current = computed(() => input.value * 1000 / (1000 + 26))
const voltage = computed(() => current.value * 26 / 1000)
</script>

<template>
  <article class="lesson-body electronics small-signal">
    <section id="bias-point" data-group="静态工作点与微变量">
      <h2>直流上叠加一点交流</h2>
      <p>上一节用恒压降模型估算导通电流。现在把一个微弱的交流电压叠加在直流电源上，想知道二极管两端的电压会跟着变化多少。恒压降模型把导通压降固定了，无法描述这部分变化。</p>
      <SmallSignalCircuit view="original" />
      <p class="definition">先令交流输入 <MathFormula tex="u_s=0" />，只保留直流电源 <MathFormula tex="U_S" />。此时二极管的直流电压 <MathFormula tex="U_{DQ}" /> 和直流电流 <MathFormula tex="I_{DQ}" /> 在伏安曲线上确定了一个点，称为<strong>静态工作点</strong> <MathFormula tex="Q" />。</p>
      <p>加上交流输入以后，电压和电流围绕静态值上下波动。把每一瞬间的总量拆成静态值与变化量，就有</p>
      <MathFormula display tex="\begin{aligned}u_D(t)&=U_{DQ}+u_d(t)\\i_D(t)&=I_{DQ}+i_d(t)\end{aligned}" />
      <p>看下标可以分清两个电压。<MathFormula tex="u_s" /> 是信号源加在整个串联回路上的交流电压，<MathFormula tex="u_d" /> 是其中落在二极管上的一部分。判断信号够不够小，关键看 <MathFormula tex="u_d" />。</p>
    </section>

    <section id="tangent" data-group="静态工作点与微变量">
      <h2>用工作点附近的切线代替曲线</h2>
      <p>二极管的伏安曲线是弯的。只看 <MathFormula tex="Q" /> 附近很短的一段，曲线与切线几乎重合。这时电压和电流的微小变化近似成正比，可以用一个电阻描述它们的关系。</p>
      <div class="definition">
        <p><strong>微变电阻</strong>又称动态电阻或小信号电阻。它描述在工作点附近，电流每改变一点，电压会相应改变多少。</p>
        <MathFormula display tex="r_d=\left.\frac{\mathrm d u_D}{\mathrm d i_D}\right|_Q,\qquad u_d\approx r_d i_d" />
        <p>在横轴为电压、纵轴为电流的图上，切线的斜率是 <MathFormula tex="\frac{1}{r_d}" />。所以切线越陡，微变电阻越小。</p>
      </div>
      <DiodeTangent />
      <p><strong>静态电阻</strong> <MathFormula tex="R_D=\frac{U_{DQ}}{I_{DQ}}" /> 用的是工作点本身的电压和电流。微变电阻用的是工作点附近的变化量之比。只有伏安曲线是过原点的直线时，这两种算法才会在所有工作点给出一样的结果。</p>
    </section>

    <section id="resistance" data-group="微变电阻的计算">
      <h2>从直流电流求微变电阻</h2>
      <p>在温度近似不变、二极管正向导通且可忽略内部串联电阻时，若工作电流远大于反向饱和电流 <MathFormula tex="I_S" />，可以采用正向指数近似</p>
      <MathFormula display tex="i_D\approx I_S\exp\!\left(\frac{u_D}{nU_T}\right)" />
      <p>这里的 <MathFormula tex="n" /> 是二极管的理想因子，<MathFormula tex="U_T" /> 是热电压，室温下约为 <MathFormula tex="26\,\mathrm{mV}" />。对电压求导，指数函数每求一次导数就多出因子 <MathFormula tex="\frac{1}{nU_T}" />。在工作点代入静态电流，得到切线斜率</p>
      <MathFormula display tex="\left.\frac{\mathrm d i_D}{\mathrm d u_D}\right|_Q\approx\frac{I_{DQ}}{nU_T}" />
      <div class="definition">
        <p><strong>正向导通时的微变电阻</strong>取上述斜率的倒数。</p>
        <MathFormula display tex="r_d\approx\frac{nU_T}{I_{DQ}}" />
        <p>室温下取 <MathFormula tex="n=1" />，用毫伏除以毫安，结果就是欧姆。若题目给出了其他理想因子或热电压，按给定值计算。</p>
      </div>
      <p class="reference">延伸阅读　<a href="https://my.ece.utah.edu/~ecectools/Diodes/DiodeLinearModel/DiodeLinearModel.pdf#page=2">犹他大学 Neil E. Cotter《二极管线性模型》</a>第 2 页给出了理想因子为 1 时的推导。</p>
      <LessonExample label="自测 · 静态电阻和微变电阻">
        <p>另一只二极管在室温下正向导通，测得 <MathFormula tex="U_{DQ}=0.65\,\mathrm V" />、<MathFormula tex="I_{DQ}=1.3\,\mathrm{mA}" />。取 <MathFormula tex="n=1" />、<MathFormula tex="U_T=26\,\mathrm{mV}" />。求静态电阻和微变电阻。当二极管端电压增加 <MathFormula tex="1\,\mathrm{mV}" /> 时，电流约增加多少？</p>
        <template #solution>
          <p>静态电阻用直流量相除。</p>
          <MathFormula display tex="R_D=\frac{650\,\mathrm{mV}}{1.3\,\mathrm{mA}}=500\,\Omega" />
          <p>计算局部变化时，用切线对应的微变电阻。</p>
          <MathFormula display tex="r_d\approx\frac{26\,\mathrm{mV}}{1.3\,\mathrm{mA}}=20\,\Omega" />
          <MathFormula display tex="i_d\approx\frac{1\,\mathrm{mV}}{20\,\Omega}=50\,\mathrm{\mu A}" />
          <p>电流在原有的 <MathFormula tex="1.3\,\mathrm{mA}" /> 基础上增加，总电流约为 <MathFormula tex="1.35\,\mathrm{mA}" />。</p>
        </template>
      </LessonExample>
    </section>

    <section id="equivalent" data-group="画图与求解">
      <h2>原电路怎样变成微变等效电路？</h2>
      <p>先求静态工作点，再用这个工作点决定小信号电路中的电阻。对照两张图，重点看左边的电压源和右边的二极管。</p>
      <div class="paths">
        <SmallSignalCircuit view="dc" />
        <SmallSignalCircuit view="ac" />
      </div>
      <ol>
        <li><strong>画直流通路。</strong>交流电压源取零，用导线代替。保留直流源和二极管，求 <MathFormula tex="I_{DQ}" />。已知二极管静态压降时，有
          <MathFormula display tex="I_{DQ}=\frac{U_S-U_{DQ}}{R}" />
        </li>
        <li><strong>画微变等效电路。</strong>保留交流信号源和原有电阻 <MathFormula tex="R" />，把二极管替换为 <MathFormula tex="r_d" />。恒定的独立电压源电压变化量为零，等效为短路。若有独立直流电流源，其电流变化量为零，等效为开路。</li>
        <li><strong>计算变化量。</strong>交流通路中两个电阻串联，电流相同。由欧姆定律和串联分压关系，得到
          <MathFormula display tex="i_d\approx\frac{u_s}{R+r_d}" />
          <MathFormula display tex="u_d\approx\frac{r_d}{R+r_d}\,u_s" />
        </li>
      </ol>
      <p>把直流源画成导线只是在计算变化量。实际电路仍靠它维持偏置，直流源对交流响应的影响已经体现在 <MathFormula tex="r_d" /> 的数值里。</p>
      <p class="definition"><strong>适用条件</strong>　二极管在正向工作点附近小幅变化，满足 <MathFormula tex="|u_d|\ll nU_T" />，且频率足够低，可以忽略结电容等储电效应。信号大到使二极管在导通和截止之间切换时，就要重新按伏安特性分析。</p>
    </section>

    <section id="divider" data-group="画图与求解">
      <h2>电源波动有多少落在二极管上？</h2>
      <LessonExample label="例题 · 直流偏置上叠加正弦信号">
        <p>图中 <MathFormula tex="U_S=1.65\,\mathrm V" />、<MathFormula tex="R=1\,\mathrm{k\Omega}" />。无交流信号时，实测二极管压降为 <MathFormula tex="0.65\,\mathrm V" />。取 <MathFormula tex="n=1" />、<MathFormula tex="U_T=26\,\mathrm{mV}" />，忽略电容和内部串联电阻。</p>
        <SmallSignalCircuit view="original" />
        <p>叠加峰值为 <MathFormula tex="51.3\,\mathrm{mV}" /> 的低频正弦电压。求静态电流、微变电阻、交流电流峰值和二极管交流电压峰值，估算二极管总电压的变化范围，并检查小信号近似是否合理。</p>
        <template #solution>
          <p><strong>先算直流。</strong>串联电阻上的直流压降为 <MathFormula tex="1.65\,\mathrm V-0.65\,\mathrm V=1\,\mathrm V" />。</p>
          <MathFormula display tex="I_{DQ}=\frac{1\,\mathrm V}{1\,\mathrm{k\Omega}}=1\,\mathrm{mA}" />
          <MathFormula display tex="r_d\approx\frac{26\,\mathrm{mV}}{1\,\mathrm{mA}}=26\,\Omega" />
          <p><strong>再算交流。</strong>在微变等效电路中，串联总电阻为 <MathFormula tex="1026\,\Omega" />。用帽号表示峰值。</p>
          <MathFormula display tex="\hat i_d\approx\frac{51.3\,\mathrm{mV}}{1026\,\Omega}=50\,\mathrm{\mu A}" />
          <MathFormula display tex="\hat u_d\approx 50\,\mathrm{\mu A}\times26\,\Omega=1.3\,\mathrm{mV}" />
          <p><strong>还原总量。</strong>把波动叠加到 <MathFormula tex="650\,\mathrm{mV}" /> 上，总电压约在 <MathFormula tex="648.7\,\mathrm{mV}" /> 与 <MathFormula tex="651.3\,\mathrm{mV}" /> 之间变化。</p>
          <div class="probe">
            <label for="source-increment">信号源瞬时值　<MathFormula :tex="'u_s='+input.toFixed(2)+'\\,\\mathrm{mV}'" /></label>
            <input id="source-increment" v-model.number="input" type="range" min="-51.3" max="51.3" step="5.13" :aria-valuetext="input+' 毫伏'">
            <output for="source-increment" aria-live="polite">
              <span>电流变化量 <MathFormula :tex="'i_d='+current.toFixed(0)+'\\,\\mathrm{\\mu A}'" /></span>
              <span>瞬时总电流 <MathFormula :tex="'i_D='+(1000+current).toFixed(0)+'\\,\\mathrm{\\mu A}'" /></span>
              <span>电压变化量 <MathFormula :tex="'u_d='+voltage.toFixed(2)+'\\,\\mathrm{mV}'" /></span>
              <span>瞬时总电压 <MathFormula :tex="'u_D='+(650+voltage).toFixed(2)+'\\,\\mathrm{mV}'" /></span>
            </output>
            <p>拖到左端，电流变化量为负，总电流仍为正。此时正向电流比静态值小，二极管仍然正向导通。</p>
          </div>
          <p><strong>检查近似。</strong>虽然电源的交流峰值超过热电压，但大部分电压落在串联电阻上。二极管本身的交流峰值仅为热电压的 <MathFormula tex="\frac{1.3}{26}=5\%" />，适合做小信号估算。</p>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>信号增大后，切线近似还准吗？</h2>
      <LessonExample label="程序题 · 检查小信号模型的误差">
        <p>仿真程序用切线估计电流变化。已知 <MathFormula tex="I_{DQ}=1\,\mathrm{mA}" />、<MathFormula tex="n=1" />、<MathFormula tex="U_T=26\,\mathrm{mV}" />。直接把二极管的端电压从静态值分别提高 <MathFormula tex="1" />、<MathFormula tex="5" />、<MathFormula tex="20\,\mathrm{mV}" />。</p>
        <p>用 Python 分别算出前述正向指数模型与切线模型的电流增量。以指数模型的增量为基准，哪些输入能让相对误差低于 <MathFormula tex="5\%" />？</p>
        <template #solution>
          <p>将工作点和变化后的电流写成指数形式，相除后消去 <MathFormula tex="I_S" />。记 <MathFormula tex="x=\frac{u_d}{nU_T}" />，则两个模型分别给出</p>
          <MathFormula display tex="\Delta i_{\text{指数}}=I_{DQ}(e^x-1)" />
          <MathFormula display tex="\Delta i_{\text{切线}}=I_{DQ}x" />
          <p>用毫伏输入电压，用微安输出电流。函数 <code>expm1(x)</code> 能直接计算 <MathFormula tex="e^x-1" />。</p>
          <pre><code>from math import expm1

for u in (1, 5, 20):
    x = u / 26
    a = 1000 * expm1(x)
    b = 1000 * x
    err = abs(b - a) / a
    print(u, round(a, 2),
          round(b, 2),
          f"{err:.1%}")</code></pre>
          <p>三组相对误差依次约为 <MathFormula tex="1.9\%" />、<MathFormula tex="9.3\%" /> 和 <MathFormula tex="33.6\%" />。只有 <MathFormula tex="1\,\mathrm{mV}" /> 这一组满足要求。电压变化越大，工作点沿曲线移动得越远，固定切线的误差也越明显。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.paths { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 0 24px; }
.paths > figure { flex: 0 1 290px; min-width: 0; }
.probe { padding: 12px; border-radius: 10px; background: var(--surface); scroll-margin-top: 60px; }
.probe input { display: block; margin: 0; width: 100%; min-height: 44px; accent-color: var(--accent); }
.probe output { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 232px), 1fr)); gap: 6px 14px; font-size: 15px; }
.probe p { margin: 10px 0 0; color: var(--muted); font-size: 14px; }
.small-signal ol { padding-left: 1.5em; }
.small-signal li + li { margin-top: 10px; }
</style>
