<script setup>
import JunctionDiagram from './JunctionDiagram.vue'
import './electronics.css'
</script>

<template>
  <article class="lesson-body electronics">
    <section id="diffusion" data-group="PN 结的形成">
      <h2>电子和空穴往哪边走？</h2>
      <p>在同一块硅晶体上，左边掺硼形成 P 区，右边掺磷形成 N 区。P 区的空穴多，N 区的自由电子多。两区交界附近形成的特殊过渡区域就叫作 <strong>PN 结</strong>。</p>
      <p class="definition">载流子不断做无规则的热运动。当两边浓度不同时，同一段时间内从浓度高的一侧越过分界面的粒子通常更多。由浓度差造成的这种净迁移叫作<strong>扩散</strong>。</p>
      <p>先只看浓度差。空穴从 P 区向 N 区扩散，电子从 N 区向 P 区扩散。越过交界面的电子遇到空穴，会发生<strong>复合</strong>，于是结附近能移动的载流子变少了。</p>
      <JunctionDiagram />
    </section>

    <section id="depletion" data-group="PN 结的形成">
      <h2>耗尽层里还剩下什么？</h2>
      <p>第一节中，掺硼产生的空穴与硼负离子电荷相抵，掺磷产生的自由电子与磷正离子电荷相抵。跨过交界面的是能移动的载流子，杂质离子仍固定在原来的晶格位置。</p>
      <ul>
        <li><strong>P 侧</strong>失去一部分空穴，靠近交界面的受主负离子显出净负电荷。</li>
        <li><strong>N 侧</strong>失去一部分电子，靠近交界面的施主正离子显出净正电荷。</li>
      </ul>
      <div class="definition">
        <p>这片可移动载流子很少、固定离子的电荷占主导的区域叫作<strong>耗尽层</strong>，也叫<strong>空间电荷区</strong>。这里“耗尽”的是大部分可移动载流子，固定离子仍然存在。</p>
        <p>电场由正电荷指向负电荷，因此<strong>内电场从 N 区指向 P 区</strong>，在图中从右指向左。</p>
      </div>
      <p>内电场把带正电的空穴推向 P 区，把带负电的电子推向 N 区。两种多子要继续扩散到对面，都需要克服这个电场的阻碍。这就是 PN 结的<strong>势垒</strong>。</p>
    </section>

    <section id="equilibrium" data-group="PN 结的形成">
      <h2>有内电场，为什么没有净电流？</h2>
      <p>载流子在电场作用下的定向运动叫作<strong>漂移</strong>。在结区，内电场会把靠近耗尽层的 P 区少子电子扫向 N 区，把 N 区少子空穴扫向 P 区。它们形成的电流与扩散电流相反。</p>
      <table aria-label="P 区在左、N 区在右时，跨结粒子运动和常规电流方向">
        <thead><tr><th scope="col">运动</th><th scope="col">空穴</th><th scope="col">电子</th><th scope="col">常规电流</th></tr></thead>
        <tbody>
          <tr><th scope="row">扩散</th><td>P → N</td><td>N → P</td><td>P → N</td></tr>
          <tr><th scope="row">漂移</th><td>N → P</td><td>P → N</td><td>N → P</td></tr>
        </tbody>
      </table>
      <p>读表时先看粒子的运动方向。空穴带正电，电流与运动同向。电子带负电，电流与运动反向。所以向左扩散的电子和向右扩散的空穴都产生向右的电流。</p>
      <p>随着空间电荷积累，内电场变强，多子继续扩散也越来越困难。没有外加电压、没有光照等外部激励时，PN 结最终达到<strong>热平衡</strong>。取从 P 到 N 为电流正方向，两种带符号的电流满足</p>
      <MathFormula display tex="I_{\text{扩散}}+I_{\text{漂移}}=0" />
      <p>这是动态平衡。载流子仍在运动，扩散电流和漂移电流大小相等、方向相反，外电路测得的净电流为零。</p>
      <p class="reference">延伸阅读　<a href="https://left.engr.usu.edu/courses/5420/PN%20Junctions.html">犹他州立大学《PN 结》</a>中的零偏与热平衡示意图。</p>
    </section>

    <section id="bias" data-group="偏置和单向导电性">
      <h2>电源接法如何改变势垒？</h2>
      <p>给 PN 结两端施加直流电压叫作<strong>偏置</strong>。把 P 端和 N 端相对同一参考点的外部电位分别记为 <MathFormula tex="V_P" /> 和 <MathFormula tex="V_N" />，规定外加电压为</p>
      <MathFormula display tex="U_{PN}=V_P-V_N" />
      <p>两端电位相等时称为<strong>零偏</strong>。即使外加电压为零，结内仍有固定离子和内电场。切换下面三种接法，比较中间耗尽层的宽度和净电流的方向。</p>
      <JunctionDiagram view="bias" />
    </section>

    <section id="forward" data-group="偏置和单向导电性">
      <h2>正向偏置 · P 端电位较高</h2>
      <p>把 P 端接电源正极，N 端接负极，<MathFormula tex="U_{PN}&gt;0" />，叫作<strong>正偏</strong>。外加电场与内电场方向相反，结区势垒降低，耗尽层变窄。</p>
      <p>更多空穴能从 P 区进入 N 区，更多电子能从 N 区进入 P 区。两者共同形成从 P 到 N 的正向电流。正向电压很小时，电流也可能很小。继续增大正向电压，电流会迅速增大。</p>
    </section>

    <section id="reverse" data-group="偏置和单向导电性">
      <h2>反向偏置 · N 端电位较高</h2>
      <p>把 P 端接负极，N 端接正极，<MathFormula tex="U_{PN}&lt;0" />，叫作<strong>反偏</strong>。外加电场与内电场同向，结区势垒升高，耗尽层变宽，多子更难跨过结区。</p>
      <p>少子仍能在电场作用下漂移，形成从 N 到 P 的微小反向电流。反向电压足够大时会发生<strong>反向击穿</strong>，反向电流急剧增大。</p>
      <p class="definition"><strong>单向导电性</strong>指 PN 结在足够的正偏下容易导电，在尚未击穿的反偏下电流通常很小。把反向电流近似为零，适用于可以忽略漏电的电路分析。</p>
      <LessonExample label="自测 · 两端电位都是正值">
        <p>一个未击穿的硅 PN 结，P 端对地电位为 <MathFormula tex="1.2\,\mathrm V" />，N 端对地电位为 <MathFormula tex="2.0\,\mathrm V" />。求外加电压，判断偏置方向、耗尽层相对零偏时的宽度变化，以及微小净电流的方向。</p>
        <template #solution>
          <MathFormula display tex="U_{PN}=(1.2-2.0)\,\mathrm V=-0.8\,\mathrm V" />
          <p>两端对地电位虽然都为正，P 端却比 N 端低，所以是反偏。势垒升高，耗尽层变宽，微小反向电流从 N 端流向 P 端。</p>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>从双通道记录识别偏置</h2>
      <LessonExample label="程序题 · 检查三组采样值">
        <p>仿真程序同时记录 PN 结两端对地电位。每组数据按 <MathFormula tex="(V_P,V_N)" /> 排列，以毫伏为单位，依次为 <MathFormula tex="(250,250)" />、<MathFormula tex="(100,-400)" /> 和 <MathFormula tex="(-500,-100)" />。</p>
        <p>用 Python 输出每组的外加电压和偏置状态。假定反偏时没有击穿。只知道偏置状态，能否算出准确电流？</p>
        <template #solution>
          <p>用同一时刻的 P 端读数减去 N 端读数，根据差值的正、负、零分类。数据已是整数毫伏，可以直接比较。</p>
          <pre><code>samples = [
    (250, 250),
    (100, -400),
    (-500, -100),
]
for vp, vn in samples:
    u = vp - vn
    if u &gt; 0:
        state = "正偏"
    elif u &lt; 0:
        state = "反偏"
    else:
        state = "零偏"
    print(u, "mV", state)</code></pre>
          <p>三组结果依次是 <MathFormula tex="0\,\mathrm{mV}" />（零偏）、<MathFormula tex="500\,\mathrm{mV}" />（正偏）、<MathFormula tex="-400\,\mathrm{mV}" />（反偏）。要从非零电压求出实际电流，还需要该器件在相应温度下的伏安特性。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>
