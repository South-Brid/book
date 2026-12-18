<script setup>
import { computed, ref } from 'vue'
import DiodeCurve from './DiodeCurve.vue'
import SeriesCircuit from './SeriesCircuit.vue'
import RectifiedWave from './RectifiedWave.vue'
import './electronics.css'

const source = ref(5)
const drop = computed(() => Math.min(source.value, 0.7))
// With R = 1 kΩ, the voltage across R in V equals the current in mA.
const milliamps = computed(() => source.value - drop.value)
</script>

<template>
  <article class="lesson-body electronics">
    <section id="terminals" data-group="认识二极管">
      <h2>从 PN 结到两个引脚</h2>
      <p class="definition">在 PN 结的两侧制作电极，引出端子并封装，就得到普通的 <strong>PN 结二极管</strong>。P 区引出的端子叫<strong>阳极 A</strong>，N 区引出的端子叫<strong>阴极 K</strong>。</p>
      <figure class="schematic symbol">
        <svg viewBox="0 0 300 150" role="img" aria-label="上方左边 P 区接阳极 A，右边 N 区接阴极 K。下方二极管电路符号的竖线位于阴极 K 一侧，电流正方向从 A 到 K。">
          <path d="M27 29 H273 M27 101 H273" stroke="currentColor" stroke-width="2.2" />
          <rect x="74" y="8" width="76" height="42" fill="var(--tint)" stroke="var(--accent)" />
          <rect x="150" y="8" width="76" height="42" fill="#edf4ff" stroke="#2164b4" />
          <path d="M131 80 V122 L169 101 Z" fill="currentColor" />
          <path d="M169 79 V123" stroke="currentColor" stroke-width="4" />
          <path d="M76 137 H224 l-7 -5 M224 137 l-7 5" stroke="var(--accent)" stroke-width="2" fill="none" />
          <g fill="currentColor" text-anchor="middle" font-size="15">
            <text x="112" y="35">P 区</text><text x="188" y="35">N 区</text>
            <text x="38" y="19">阳极</text><text x="262" y="19">阴极</text>
            <text x="16" y="106">A</text><text x="284" y="106">K</text>
            <text x="90" y="92">+</text><text x="210" y="92">−</text>
            <text x="198" y="78">阴极线</text>
            <text x="50" y="143" fill="var(--accent)">电流</text>
          </g>
        </svg>
        <figcaption>把上下两图对齐。符号中的竖线标出阴极 K，旁边的正负号约定电压的参考极性。下方箭头给出电流的正方向。</figcaption>
      </figure>
      <p>先认准阴极线，再比较两端电位。规定二极管电压为阳极电位减阴极电位，电流 <MathFormula tex="I_D" /> 以从 A 流向 K 为正。</p>
      <MathFormula display tex="U_D=V_A-V_K" />
      <p>当 <MathFormula tex="U_D&gt;0" /> 时，内部 PN 结正偏。当 <MathFormula tex="U_D&lt;0" /> 时，内部 PN 结反偏。即使把电源反接，器件的阳极和阴极也不会互换。</p>
    </section>

    <section id="curve" data-group="认识二极管">
      <h2>怎样读伏安特性曲线？</h2>
      <p>固定温度，在横轴取一个二极管电压，沿竖直方向找到曲线，就可以从纵轴读出电流。这种电流与电压的关系叫作<strong>伏安特性</strong>。</p>
      <DiodeCurve />
      <p><strong>正向区</strong>对应势垒降低。小正向电压下电流很小，电压升高后电流迅速增大。曲线的斜率在变化，不能用一个固定电阻描述整条曲线。</p>
      <p><strong>反向区</strong>对应势垒升高。击穿前仍有微小漏电流。反向电压的绝对值接近击穿电压时，电流的绝对值急剧上升，普通二极管的截止近似随即失效。</p>
    </section>

    <section id="models" data-group="二极管电路分析">
      <h2>理想模型与恒压降模型</h2>
      <p>二极管的实际正向压降会随电流、温度和器件而变。手算直流电路时，先看题目指定的模型。以下两种近似都忽略反向漏电，不用于击穿区。</p>
      <table aria-label="理想模型和恒压降模型的对比">
        <thead><tr><th scope="col">模型</th><th scope="col">导通时</th><th scope="col">截止时</th></tr></thead>
        <tbody>
          <tr><th scope="row">理想模型</th><td><MathFormula tex="U_D=0" /></td><td><MathFormula tex="I_D=0" /></td></tr>
          <tr><th scope="row">硅管恒压降模型</th><td><MathFormula tex="U_D=0.7\,\mathrm V" /></td><td><MathFormula tex="I_D=0" /></td></tr>
        </tbody>
      </table>
      <p>理想模型把导通的二极管看作一段导线。恒压降模型给导通的硅管保留一个近似压降，常取 <MathFormula tex="0.7\,\mathrm V" />。这个数是计算用的近似值，实际曲线上没有一个使电流突然跳变的固定电压。</p>
      <p class="reference">延伸阅读　<a href="https://people.eecs.ku.edu/~leuschen/EECS312_notes_junction_diode.pdf">堪萨斯大学 EECS 312《结型二极管》讲义</a>中对真实曲线与恒压降模型的比较。</p>
    </section>

    <section id="series" data-group="二极管电路分析">
      <h2>先判断通断，再计算电流</h2>
      <p>电源、二极管和电阻串联时，电源电压由二极管和电阻分担。先假设二极管截止，此时电流为零，电阻上也没有压降。比较此时的二极管电压与模型给定的导通压降，就能判断假设是否成立。</p>
      <LessonExample label="例题 · 电源反接前后">
        <p>图中电阻 <MathFormula tex="R=1\,\mathrm{k\Omega}" />。普通硅二极管采用 <MathFormula tex="0.7\,\mathrm V" /> 恒压降模型，忽略反向漏电，并假定没有击穿。</p>
        <SeriesCircuit />
        <p>电源电压先为 <MathFormula tex="+5\,\mathrm V" />，反接后为 <MathFormula tex="-5\,\mathrm V" />。分别判断二极管的状态，求 <MathFormula tex="U_D" /> 和 <MathFormula tex="I_D" />。若改用理想模型，正接时电流是多少？</p>
        <template #solution>
          <p><strong>正接。</strong>假设截止，电阻压降为零，二极管将承受 <MathFormula tex="5\,\mathrm V" /> 的正向电压，超过模型的导通压降，假设不成立。改按导通计算。</p>
          <p>在这个直流回路中，按<strong>基尔霍夫电压定律</strong>，沿闭合回路一周的电压升降相抵，得到 <MathFormula tex="U_S=U_D+U_R" />。先算出电阻分到的电压。</p>
          <MathFormula display tex="U_D=0.7\,\mathrm V" />
          <MathFormula display tex="U_R=U_S-U_D=4.3\,\mathrm V" />
          <p>串联电路中两者电流相等。对线性电阻用<strong>欧姆定律</strong> <MathFormula tex="U_R=I_D R" />，得到</p>
          <MathFormula display tex="I_D=\frac{U_R}{R}=\frac{4.3\,\mathrm V}{1\,\mathrm{k\Omega}}=4.3\,\mathrm{mA}" />
          <p>算得电流为正，与导通假设一致。电阻分担了剩余电压，限制了正向电流。</p>
          <p><strong>反接。</strong>假设截止，电阻压降仍为零，阳极比阴极低 <MathFormula tex="5\,\mathrm V" />。二极管反偏，假设成立。</p>
          <MathFormula display tex="I_D=0,\qquad U_D=-5\,\mathrm V" />
          <p><strong>换用理想模型正接。</strong>导通时二极管压降为零，电源电压全部落在电阻上。</p>
          <MathFormula display tex="I_D=\frac{5\,\mathrm V}{1\,\mathrm{k\Omega}}=5\,\mathrm{mA}" />
          <div class="experiment">
            <label for="supply">调节电源电压　<MathFormula :tex="'U_S='+source.toFixed(1)+'\\,\\mathrm V'" /></label>
            <input id="supply" v-model.number="source" type="range" min="-5" max="5" step="0.1" :aria-valuetext="source + ' 伏'" />
            <div class="limits"><span>−5 V</span><span>0 V</span><span>+5 V</span></div>
            <output for="supply" aria-live="polite">
              <strong>{{ source > 0.7 ? '导通' : source === 0.7 ? '模型分界点' : '截止' }}</strong>
              <MathFormula :tex="'U_D='+drop.toFixed(1)+'\\,\\mathrm V'" />
              <MathFormula :tex="'I_D='+milliamps.toFixed(1)+'\\,\\mathrm{mA}'" />
            </output>
            <p>固定使用恒压降模型。观察电源电压越过 <MathFormula tex="0.7\,\mathrm V" /> 后，二极管压降和电流各自怎样变化。</p>
          </div>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>模拟半波整流</h2>
      <p>利用二极管的单向导电性，让交流输入的一个半周在负载上产生同一方向的脉冲，另一个半周基本被阻断，这种电路叫作<strong>半波整流电路</strong>。</p>
      <LessonExample label="程序题 · 从输入波形算出负载电压">
        <p>电阻 <MathFormula tex="R=1\,\mathrm{k\Omega}" />，输入是峰值为 <MathFormula tex="2\,\mathrm V" /> 的正弦电压。采用 <MathFormula tex="0.7\,\mathrm V" /> 恒压降模型，反偏时忽略漏电且没有击穿。输出取电阻两端电压 <MathFormula tex="U_R" />。</p>
        <SeriesCircuit />
        <p>用 Python 把一个周期等分为 8 段，包含起点和终点，共计算 9 组输入与输出。输出峰值是多少？负半周的输出是什么？</p>
        <template #solution>
          <p>输入高于导通压降时，电阻分到剩余的电压。其余时间电流为零，电阻上也没有电压。把两种情况合并得到</p>
          <MathFormula display tex="U_R=\max(0,U_S-0.7\,\mathrm V)" />
          <p>用 <MathFormula tex="k=0,1,\ldots,8" /> 给采样点编号。编号为 <MathFormula tex="k" /> 时，相位为 <MathFormula tex="\frac{2\pi k}{8}" />。下面把过零点的浮点计算误差归零，电压单位为伏。</p>
          <pre><code>from math import pi, sin

for k in range(9):
    angle = 2 * pi * k / 8
    u = 2 * sin(angle)
    if abs(u) &lt; 1e-12:
        u = 0.0
    out = max(0, u - 0.7)
    print(k, round(u, 2),
          round(out, 2))</code></pre>
          <RectifiedWave />
          <p>当 <MathFormula tex="k=2" /> 时，输入达到正峰值，输出为 <MathFormula tex="(2-0.7)\,\mathrm V=1.3\,\mathrm V" />。整个负半周输出均为零。正半周刚开始和快结束时，输入也低于模型的导通压降，因此输出脉冲比半个周期略短。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.symbol { max-width: 330px; }
.experiment { padding: 12px; border-radius: 10px; background: var(--surface); }
.experiment input { display: block; margin: 0; width: 100%; min-height: 36px; accent-color: var(--accent); }
.limits { display: flex; justify-content: space-between; font-size: 13px; color: var(--muted); }
.experiment output { display: flex; flex-wrap: wrap; gap: 4px 16px; align-items: baseline; margin-top: 12px; }
.experiment strong { color: var(--accent); }
.experiment p { margin: 6px 0 0; color: var(--muted); font-size: 14px; }
</style>
