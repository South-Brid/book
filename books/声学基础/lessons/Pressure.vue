<script>
export const terms = [
  ['水听器', '接收器件，无单位', '相当于水下的麦克风，把水里的声音变成电信号。'],
  ['静压', '帕（Pa）', '水在静止时就有的压强。水越深，通常静压越大。'],
  ['声压', '帕（Pa）或微帕（μPa）', '声波让压强在静压上下变化，变化的这部分叫声压。低于静压时为负，1 帕等于 100 万微帕。'],
  ['声速', '米每秒（m/s）', '声波一秒能向前传播多远。水粒子只在原地附近来回动。'],
  ['波长', '米（m）', '在同一时刻，沿传播方向两个相邻波峰之间的距离。'],
  ['换能器', '器件，无单位', '能在声音与电信号之间转换的器件。水听器负责接收，发射换能器负责发声。'],
  ['通道', '按路计数', '独立记录的一路数据。通道号要对照接线表才能确认对应哪只探头。'],
  ['增益', '倍数或分贝（dB）', '信号经过设备或软件后被放大了多少。接收增益变了，声音本身可以没变。'],
  ['标定', '过程，无固定单位', '用已知的输入查出设备读数与真实物理量之间的对应关系。每个通道的换算关系可能不同。'],
]
</script>

<script setup>
import Concepts from './Concepts.vue'
import PressureWave from './PressureWave.vue'
import './acoustics.css'
</script>

<template>
  <article class="lesson-body acoustics">
    <section id="pressure" data-group="水里的声音">
      <h2>水听器的读数为什么有负值？</h2>
      <Concepts :items="terms.slice(0, 3)" />
      <p>波形跑到零线以下很正常。点播放，看看密集的亮带经过水听器时，声压怎样变化。</p>
      <p class="source">原书 §4.1–4.2 · 图 4-1-1 · 书页 108–109 · PDF 122–123</p>
      <PressureWave />
    </section>

    <section id="wavelength" data-group="水里的声音">
      <h2>周期和波长，分别看哪张图？</h2>
      <Concepts :items="terms.slice(3, 5)" />
      <p>看下图的波峰，间隔多久就是周期。暂停看上图的亮带，相邻两条中心隔多远就是波长。</p>
      <p>把频率从 1 000 Hz 调到 2 000 Hz。亮带向右移动的速度叫<strong>声速</strong>。这里声速不变，每秒通过水听器的亮带多了一倍，它们之间的距离就缩短了一半。</p>
      <p class="source">动画假设声速为每秒 1 500 米。实际项目要核对测量水域的声速设置。</p>
      <p class="source">原书 §4.5.1–4.5.2 · 式（4-5-7） · 书页 121–123 · PDF 135–137</p>
    </section>

    <section id="calibration" data-group="软件里的读数">
      <h2>“通道 3 的增益调高了”是什么意思？</h2>
      <Concepts :items="terms.slice(5)" />
      <p>假设四只水听器各录一路。先查接线表，确认通道 3 接的是哪只探头。调高采集前的放大倍数，原始波形会变高，水里的声音却可能一点都没变。</p>
      <p>想给纵轴标上“Pa”，先确认软件用了这一路的标定数据，也算进了录音当时的增益。</p>
      <p class="source">原书 §7.1.1 · 图 7-1-1 · 书页 252–253 · PDF 266–267 讲压强式传声器。工作场景与程序示例为补充内容。</p>
    </section>

    <section id="programming" data-group="软件应用">
      <h2>用 Python 给波形图换上正确的单位</h2>
        <LessonExample label="程序题 · 从采样计数还原声压">
          <p>某通道扣掉零偏后的三个采样值依次为 <MathFormula tex="0,\ 200,\ -200" />。每个计数代表 <MathFormula tex="0.01\,\mathrm{mV}" />，前置放大器把电压放大 <MathFormula tex="10" /> 倍，水听器每帕输出 <MathFormula tex="2\,\mathrm{mV}" />。假设在信号频带内响应平坦，无相位变化，信号未削顶。用 Python 求三个时刻的瞬时声压，单位为帕。</p>
          <template #solution>
            <p>先看第二个点。采集卡输入为 <MathFormula tex="200\times0.01=2\,\mathrm{mV}" />，还原到水听器输出为 <MathFormula tex="\frac{2}{10}=0.2\,\mathrm{mV}" />，对应的声压是 <MathFormula tex="\frac{0.2}{2}=0.1\,\mathrm{Pa}" />。</p>
            <pre><code>counts = [0, 200, -200]
mv_per_count = 0.01
gain = 10
mv_per_pa = 2
pressure = [n * mv_per_count / gain / mv_per_pa for n in counts]
print(pressure)</code></pre>
            <p>三个点依次为 <MathFormula tex="0,\ 0.1,\ -0.1\,\mathrm{Pa}" />。要保留正负号，才能看出水在什么时候挤紧、什么时候松开。</p>
          </template>
        </LessonExample>
    </section>
  </article>
</template>
