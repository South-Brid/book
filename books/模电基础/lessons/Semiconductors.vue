<script setup>
import { ref } from 'vue'
import SiliconLattice from './SiliconLattice.vue'

const material = ref('pure')
</script>

<template>
  <article class="lesson-body semiconductors">
    <section id="intrinsic" data-group="本征半导体">
      <h2>硅晶体靠什么导电？</h2>
      <p class="definition"><strong>本征半导体</strong>是纯净、晶体结构完整的半导体。硅（Si）和锗（Ge）都是常见的半导体材料。能在材料中移动并传递电荷的对象称为<strong>载流子</strong>，硅中的载流子有自由电子和空穴两种。</p>
      <p>硅原子最外层有 4 个价电子。在硅晶体中，每个硅原子与相邻的 4 个硅原子各共用一对电子，形成 4 个<strong>共价键</strong>。参与成键的电子通常受共价键束缚。</p>
      <p>受热时，有些电子获得足够的能量，脱离共价键，成为能在晶体中运动的<strong>自由电子</strong>。原来的键中少了一个电子，留下一个<strong>空穴</strong>。这个成对产生自由电子和空穴的过程叫作<strong>本征激发</strong>。</p>
      <p>先看本征硅右侧的共价键，再切换到掺磷和掺硼，比较电子从哪里来、到哪里去。</p>
      <SiliconLattice id="lattice" v-model="material" />
    </section>

    <section id="holes" data-group="本征半导体">
      <h2>空穴为什么也能导电？</h2>
      <p>把相邻的成键位置想成一排座位。一个位置空了，右边的电子可以向左填补它。这个电子原来的位置随即空出来，空穴就向右移动了一格。</p>
      <figure class="motion">
        <div class="positions" role="img" aria-label="一排五个位置，空穴最初在第三位。第四位和第五位的电子依次向左填补，空穴依次移到第四位和第五位。">
          <div v-for="(step, index) in ['起始', '第一次填补', '第二次填补']" :key="step" class="step-row">
            <span>{{ step }}</span>
            <i v-for="pos in 5" :key="pos" :class="{ vacancy: pos === 3 + index }"></i>
          </div>
        </div>
        <figcaption>从上往下看，实心点代表电子，空心圈代表空穴。电子依次向左填补，空穴从第 3 位移到第 5 位。图中只画出一种可能的移动过程。</figcaption>
      </figure>
      <p>少了一个带负电的电子，空穴就表现为带一个单位正电荷的载流子。在外加电场中，<strong>自由电子逆着电场方向漂移，空穴顺着电场方向漂移</strong>。两者带电符号相反，漂移方向也相反，所以产生的常规电流方向相同。</p>
    </section>

    <section id="balance" data-group="本征半导体">
      <h2>电子和空穴为什么一样多？</h2>
      <p>每次本征激发都产生一个自由电子和一个空穴。自由电子也可以重新填入空穴，使两者同时减少一个，这个过程叫作<strong>复合</strong>。</p>
      <p>用 <MathFormula tex="n" /> 表示单位体积内的自由电子数，用 <MathFormula tex="p" /> 表示单位体积内的空穴数。在热平衡下，本征半导体满足</p>
      <MathFormula display tex="n=p=n_i" />
      <p><MathFormula tex="n_i" /> 是该材料在当前温度下的本征载流子浓度。室温下，本征硅的载流子很少，导电能力较弱。温度升高后，更多电子能挣脱共价键，自由电子和空穴的浓度一起增大。</p>
    </section>

    <section id="doping" data-group="杂质半导体">
      <h2>掺杂怎样改变导电能力？</h2>
      <p class="definition">在纯净的半导体中有控制地加入少量特定元素，叫作<strong>掺杂</strong>。掺杂后形成的半导体叫作<strong>杂质半导体</strong>。</p>
      <p>用一个杂质原子替换晶格中的硅原子，只要它的价电子数与硅的 4 个不同，就可能额外提供电子或引入空穴。即使杂质原子只占很小的比例，它们提供的载流子也可能远多于室温下本征激发产生的载流子。</p>
      <p>浓度较高的一种载流子称为<strong>多数载流子（多子）</strong>，浓度较低的称为<strong>少数载流子（少子）</strong>。室温下，硅中的磷原子容易失去电子，硼原子容易得到电子。杂质原子因得失电子变成带电离子的过程叫作<strong>杂质电离</strong>。</p>
    </section>

    <section id="n-type" data-group="杂质半导体">
      <h2>N 型半导体 · 磷多出一个电子</h2>
      <p>磷（P）有 5 个价电子。它取代硅原子后，用其中 4 个参与周围的共价键。第 5 个电子受束缚很弱，在室温下很容易成为自由电子，磷原子则变为固定在晶格中的正离子 <MathFormula tex="\mathrm{P}^{+}" />。</p>
      <p>磷和砷等能提供电子的杂质称为<strong>施主杂质</strong>。磷释放的是多出的第 5 个电子，4 个共价键依然完整，因此这次电离没有同时产生空穴。<a href="#lattice" @click="material = 'donor'">查看掺磷晶格图</a></p>
      <p>当 <MathFormula tex="n&gt;p" /> 时，<strong>自由电子是多子，空穴是少子</strong>，称为 N 型半导体。N 取自英文 negative，指多子带负电。</p>
    </section>

    <section id="p-type" data-group="杂质半导体">
      <h2>P 型半导体 · 硼少一个电子</h2>
      <p>硼（B）有 3 个价电子。它取代硅原子后，要让周围 4 个共价键都配齐电子，还缺 1 个。硼可以接受邻近共价键中的一个电子，变为固定在晶格中的负离子 <MathFormula tex="\mathrm{B}^{-}" />。提供电子的那个键中就留下了一个空穴。</p>
      <p>硼和铝等能接受电子的杂质称为<strong>受主杂质</strong>。被硼接受的电子留在受主上，留下的空穴可以移动。<a href="#lattice" @click="material = 'acceptor'">查看掺硼晶格图</a></p>
      <p>当 <MathFormula tex="p&gt;n" /> 时，<strong>空穴是多子，自由电子是少子</strong>，称为 P 型半导体。P 取自英文 positive，指多子带正电。</p>
    </section>

    <section id="comparison" data-group="对照与辨析">
      <h2>室温下三种硅晶体的对比</h2>
      <p>记住硅有 4 个价电子。五价原子多出一个，容易提供电子。三价原子缺少一个，容易接受电子。掺杂后仍有本征激发，所以 N 型硅中也有空穴，P 型硅中也有自由电子。</p>
      <table aria-label="室温下本征硅、典型 N 型硅和 P 型硅的对比">
        <thead>
          <tr><th scope="col">对比项</th><th scope="col">本征硅</th><th scope="col">N 型硅</th><th scope="col">P 型硅</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">掺入元素</th><td>无</td><td>磷、砷</td><td>硼、铝</td></tr>
          <tr><th scope="row">杂质类型</th><td>无</td><td>五价施主</td><td>三价受主</td></tr>
          <tr><th scope="row">典型浓度关系</th><td><MathFormula tex="n=p" /></td><td><MathFormula tex="n\gg p" /></td><td><MathFormula tex="p\gg n" /></td></tr>
          <tr><th scope="row">多子</th><td rowspan="2">两者等量</td><td>自由电子</td><td>空穴</td></tr>
          <tr><th scope="row">少子</th><td>空穴</td><td>自由电子</td></tr>
          <tr><th scope="row">导电能力</th><td>较弱</td><td>通常较强</td><td>通常较强</td></tr>
          <tr><th scope="row">整体电性</th><td>电中性</td><td>电中性</td><td>电中性</td></tr>
        </tbody>
      </table>
    </section>

    <section id="neutrality" data-group="对照与辨析">
      <h2>掺杂后为什么仍然电中性？</h2>
      <p>判断晶体的总电荷，要同时计入能移动的载流子和固定的杂质离子。用 <MathFormula tex="e" /> 表示元电荷，下面分别计算一次杂质电离产生的两部分电荷之和。</p>
      <p><strong>掺磷时</strong>，磷失去一个电子，固定的正离子和释放的自由电子电荷相抵。</p>
      <MathFormula display tex="\underbrace{(+e)}_{\text{磷正离子}}+\underbrace{(-e)}_{\text{自由电子}}=0" />
      <p><strong>掺硼时</strong>，硼接受一个电子，固定的负离子和留下的空穴电荷相抵。</p>
      <MathFormula display tex="\underbrace{(-e)}_{\text{硼负离子}}+\underbrace{(+e)}_{\text{空穴}}=0" />
      <p>因此，N 型和 P 型描述的是多数载流子的电性。原本电中性的整块硅，即使经过掺杂，只要没有从外界得到或失去净电荷，仍然保持电中性。</p>
      <LessonExample label="自测 · 升温与掺磷">
        <p>有两块纯硅。甲通过升温增加自由电子，乙在室温下通过掺磷增加自由电子。甲中一次本征激发和乙中一个磷原子电离，都产生了一个自由电子。哪一个过程还产生了空穴？另一个过程中与电子电荷相抵的正电荷在哪里？</p>
        <template #solution>
          <p>甲的电子来自共价键，离开后原处缺一个电子，所以同时产生一个空穴。这个空穴可以随邻近电子的填补而移动。</p>
          <p>乙释放的是磷多出的第 5 个价电子。原来的 4 个共价键依然完整，留下的正电荷在固定的磷正离子上。乙中仍有少量热激发产生的空穴。</p>
        </template>
      </LessonExample>
    </section>

    <section id="programming" data-group="程序应用">
      <h2>按载流子浓度分类</h2>
      <LessonExample label="程序题 · 给仿真数据标注多子">
        <p>硅器件仿真程序导出三组理想热平衡数据，每组依次给出自由电子浓度 <MathFormula tex="n" /> 和空穴浓度 <MathFormula tex="p" />，单位均为 <MathFormula tex="\mathrm{cm}^{-3}" />。</p>
        <ul>
          <li>甲　<MathFormula tex="(10^{10},10^{10})" /></li>
          <li>乙　<MathFormula tex="(10^{15},10^{5})" /></li>
          <li>丙　<MathFormula tex="(10^{5},10^{15})" /></li>
        </ul>
        <p>用 Python 依次输出样品名、导电类型和多数载流子的名称。两种浓度相等时，在样品名后输出“两者等量”。</p>
        <template #solution>
          <p>直接比较同一组的两项浓度。若 <MathFormula tex="n&gt;p" />，多子是自由电子。若 <MathFormula tex="p&gt;n" />，多子是空穴。</p>
          <pre><code>samples = [
    ("甲", 10**10, 10**10),
    ("乙", 10**15, 10**5),
    ("丙", 10**5, 10**15),
]

for name, n, p in samples:
    if n &gt; p:
        tag = "N 型，自由电子"
    elif p &gt; n:
        tag = "P 型，空穴"
    else:
        tag = "两者等量"
    print(name, tag)</code></pre>
          <p>甲的两者等量，符合本征硅的浓度关系。乙是 N 型，丙是 P 型。仅凭甲的两项浓度相等，还不能断定样品没有掺杂，因为施主和受主的作用也可能相互抵消。</p>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
h2, th { text-wrap: balance; }
.motion { max-width: 480px; margin: 1em 0; }
.positions { display: grid; gap: 12px; padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
.step-row { display: grid; grid-template-columns: 5.5em repeat(5, 1fr); align-items: center; font-size: 14px; }
.step-row i { justify-self: center; width: 14px; height: 14px; border-radius: 50%; background: #2164b4; }
.step-row .vacancy { background: transparent; border: 2px solid var(--accent); }
.motion figcaption { margin-top: 8px; font-size: 14px; line-height: 1.65; color: var(--muted); }
table { width: 100%; table-layout: fixed; border-spacing: 0; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
th, td { padding: 10px 6px; text-align: center; }
thead th { color: var(--deep); background: var(--tint); }
tbody :is(th, td) { border-top: 1px solid var(--line); }
tbody th { font-weight: 500; }
@media (max-width: 480px) {
  th, td { font-size: 14px; padding: 8px 2px; }
  .semiconductors :is(.definition, .lesson-example) { padding-inline: 12px; }
  .semiconductors :deep(.solution-body) { padding-inline: 10px; }
  .semiconductors pre { padding-inline: 8px; }
}
</style>
