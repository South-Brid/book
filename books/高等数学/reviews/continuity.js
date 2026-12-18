const m = String.raw

export default {
  continuity: [
    { title: '连续性的三种判断方法', rows: [
      ['increments', '增量', [m`\Delta x=x-x_0`, m`\Delta y=f(x_0+\Delta x)-f(x_0)`], '输入的变化量是新旧自变量之差，输出的变化量是相应两个函数值之差。'],
      ['continuous-increments', '增量法', m`\lim_{\Delta x\to0}\Delta y=0`, '在考察点有定义，输入的改变量趋于零时，函数值的改变量也趋于零。'],
      ['point-value', '极限法', m`\lim_{x\to x_0}f(x)=f(x_0)`, '依次检查点值存在、极限存在、两者相等。少一个条件都不连续。'],
      ['one-sided', '左右连续', [m`f(x_0^-)=f(x_0)`, m`f(x_0^+)=f(x_0)`], '上式为左连续，下式为右连续。分段函数在内部分界点需同时满足两式。'],
      ['interval', '闭区间连续', [m`f(a^+)=f(a)`, m`f(b^-)=f(b)`], '区间内部各点连续，左端点只查右连续，右端点只查左连续。'],
    ] },
    { title: '间断点分类 · 先看两侧，再看点值', rows: [
      ['removable', '第一类 · 可去', m`f(a^-)=f(a^+)=L\in\mathbb R`, '点值缺失或与共同极限不等。把这一点的函数值改为共同极限就能补成连续。'],
      ['jump', '第一类 · 跳跃', m`f(a^-)\ne f(a^+)`, '两侧极限均为有限数，但彼此不等。只改点值无法消除跳跃。'],
      ['second-kind', '第二类 · 无穷', m`|f(x)|\to+\infty`, '至少一侧满足此式。判断时要分别看左右两侧趋近的方向。'],
      ['second-kind', '第二类 · 振荡', m`\lim_{x\to a^-}f(x)\ \text{或}\ \lim_{x\to a^+}f(x)`, '至少一个单侧极限因持续振荡而不存在。若振幅缩至零，仍可能有极限。'],
    ] },
  ],
  'continuous-functions': [
    { title: '连续性的保持与直接代入', rows: [
      ['arithmetic', '四则运算', m`f\pm g,\quad fg,\quad\frac fg`, '两函数在同一点连续，和、差、积也连续。商还要求该点分母非零。'],
      ['inverse', '反函数', m`f^{-1}:f(I)\to I`, '在区间上连续且严格单调的函数，其反函数在对应值域上连续，单调方向不变。'],
      ['composition', '复合函数', m`\lim_{x\to a}f(g(x))=f(g(a))`, '内层在输入点连续，外层在内层对应的输出点连续，且复合式有定义。'],
      ['elementary', '初等函数', m`\lim_{x\to a}f(x)=f(a)`, '在定义域内连续，可直接代入。先查分母、根式和对数的限制，端点按定义域内的方向趋近。'],
      ['variable-power', '幂指函数', [m`u^v=e^{v\ln u},\quad u>0`, m`u\to a>0,\quad v\to b\in\mathbb R`, m`\Rightarrow u^v\to a^b`], '底数趋于正数、指数趋于有限值时可直接代入。遇到未定式时，先求指数与底数自然对数乘积的极限。'],
    ] },
    { title: '闭区间定理 · 共同前提是在整个闭区间上连续', rows: [
      ['extrema', '有界与最值', [m`m\le f(x)\le M,\quad x\in[a,b]`, m`f([a,b])=[m,M]`], '函数有界，且最小值和最大值都能取到。结合介值定理，两个最值之间的值也全部能取到。'],
      ['intermediate', '介值定理', m`\exists\,\xi\in(a,b),\quad f(\xi)=C`, '目标值严格介于两端函数值之间，区间内部就至少有一点取到它。'],
      ['zeros', '零点定理', [m`f(a)f(b)<0`, m`\Rightarrow\exists\,\xi\in(a,b),\ f(\xi)=0`], '端点异号保证内部至少有一个零点。若还严格单调，则零点唯一。端点同号不能排除零点。'],
    ] },
  ],
}
