const m = String.raw

export default {
  sets: [
    { title: '常用数集与集合关系', rows: [
      ['sets', '属于与包含', m`x\in S,\quad A\subseteq B`, '属于描述元素和集合。包含表示前一个集合的每个元素都在后一个集合中。'],
      ['sets', '自然数与整数', m`\mathbb N^+\subsetneq\mathbb N\subsetneq\mathbb Z`, '从左到右依次为正整数、含零的自然数、全体整数。'],
      ['sets', '有理数与实数', [m`\mathbb Z\subsetneq\mathbb Q\subsetneq\mathbb R`, m`\frac pq,\quad p,q\in\mathbb Z,\ q\ne0`], '能写成整数之比的数是有理数。实数还包括无理数。'],
    ] },
    { title: '区间、邻域与界', rows: [
      ['interval', '开闭区间', [m`(a,b):\ a<x<b`, m`[a,b]:\ a\le x\le b`], '圆括号排除端点，方括号包含端点。左右端点分别判断。'],
      ['interval', '半开区间与射线', [m`[a,b):\ a\le x<b`, m`(-\infty,b]:\ x\le b`], '无穷远处没有可取的端点，永远写圆括号。'],
      ['near', '邻域', [m`|x-a|<\delta,\quad\delta>0`, m`(a-\delta,a+\delta)`], '到中心的距离小于半径。包括中心，排除两个边界点。'],
      ['near', '去心邻域', m`0<|x-a|<\delta`, '从邻域中去掉中心。求一点处的极限时只需看这些点。'],
      ['bounds', '有界集', m`\forall x\in S,\quad m\le x\le M`, '存在固定的实数下界和上界，能同时夹住所有元素。界可以在集合外。'],
    ] },
  ],
  functions: [
    { title: '定义域、运算与反函数', rows: [
      ['definition', '函数与相等', m`y=f(x),\quad x\in D`, '每个允许的输入只有一个输出。两函数相等要求定义域相同，且逐点取值相同。'],
      ['pieces', '分段函数', m`f(x)=\begin{cases}g(x)&x<a\\h(x)&x\ge a\end{cases}`, '先定位输入所在区间，再用该段公式。分界点归入带等号的一段。'],
      ['combine', '四则运算', [m`x\in D_f\cap D_g`, m`\frac{f(x)}{g(x)}:\ g(x)\ne0`], '先取公共定义域。做除法还要剔除分母为零的点。'],
      ['combine', '复合函数', [m`(f\circ g)(x)=f(g(x))`, m`x\in D_g,\quad g(x)\in D_f`], '先算内层，再把结果送入外层。两步都要有定义。'],
      ['inverse', '反函数', m`y=f(x)\iff x=f^{-1}(y)`, '原函数在所选定义域上一一对应到值域，才能从输出唯一地找回输入。'],
      ['trig', '反正弦与反余弦', [m`\arcsin x\in[-\frac\pi2,\frac\pi2]`, m`\arccos x\in[0,\pi]`], '输入在负一到一之间，含端点。反正弦递增，反余弦递减。'],
      ['trig', '反正切与反余切', [m`\arctan x\in(-\frac\pi2,\frac\pi2)`, m`\operatorname{arccot}x\in(0,\pi)`], '可输入任意实数。按本课选取的主值区间，反正切递增，反余切递减。'],
    ] },
    { title: '函数性质与基本类型', rows: [
      ['properties', '有界性', m`|f(x)|\le M,\quad M>0`, '同一个常数要能限制所考察范围内全部函数值的绝对值。'],
      ['properties', '严格单调', [m`x_1<x_2`, m`f(x_1)<f(x_2)`], '任取两点都保持大小次序就是严格递增。若次序总是相反，则严格递减。'],
      ['parity', '奇偶性', [m`f(-x)=f(x)`, m`f(-x)=-f(x)`], '先查定义域是否关于原点对称。上式为偶函数，下式为奇函数。'],
      ['parity', '周期性', m`f(x+T)=f(x),\quad T>0`, '定义域平移一个周期后不变，所有对应点的函数值相同。周期未必最小。'],
      ['elementary', '常数与幂', m`y=c,\quad y=x^r`, '幂函数的定义域取决于指数。实数范围内偶次根要求被开方数非负，负指数排除零。'],
      ['elementary', '指数与对数', [m`y=a^x\iff x=\log_a y`, m`a>0,\quad a\ne1,\quad y>0`], '两者互逆。底数大于一时都递增，底数在零和一之间时都递减。'],
      ['elementary', '初等函数', m`f\pm g,\quad fg,\quad\frac fg,\quad f\circ g`, '从基本初等函数出发，经有限次四则运算与复合，在所讨论区间上能用一个式子表示。'],
    ] },
  ],
}

// 汇总页的主体。每项依次为小节 id、类别、名称、解决的问题、使用条件、结论公式。
export const core = {
  'sets': [
    ['interval', '定义', '区间', '怎样写清一段连续的数，端点算不算在内？',
      '圆括号不含端点，方括号包含端点。无穷远处永远用圆括号。',
      [m`(a,b)=\{x\mid a<x<b\}`, m`[a,b]=\{x\mid a\le x\le b\}`]],
    ['near', '定义', '邻域与去心邻域', '怎样准确地说“在某一点附近”？',
      m`半径 $\delta>0$。去心邻域去掉中心 $a$，求极限时用它。`,
      [m`U(a,\delta)=\{x\mid|x-a|<\delta\}`, m`\mathring U(a,\delta)=\{x\mid0<|x-a|<\delta\}`]],
    ['bounds', '定义', '有界集', '怎样说明一组数不会无限变大或变小？',
      '$m,M$ 是固定的实数，可以不属于集合 $S$。',
      [m`\forall x\in S,\quad m\le x\le M`]],
  ],
  'functions': [
    ['definition', '定义', '函数', '怎样判断两个式子是不是同一个函数？',
      '每个输入只对应一个输出。两个函数相同，要求定义域相同，并且每一点的取值都相同。',
      [m`y=f(x),\quad x\in D`]],
    ['combine', '定义', '复合函数', '一个函数的结果再送进另一个函数，怎样表示？',
      '$x$ 在 $g$ 的定义域内，且 $g(x)$ 落在 $f$ 的定义域内。',
      [m`(f\circ g)(x)=f(g(x))`]],
    ['inverse', '定义', '反函数', '已知结果，怎样倒推出原来的输入？',
      '在所选定义域上，不同的输入对应不同的输出。',
      [m`y=f(x)\iff x=f^{-1}(y)`]],
    ['properties', '定理', '严格单调函数的反函数', '怎样快速判断一个函数有没有反函数？',
      '$f$ 在区间 $I$ 上严格单调。',
      [m`f\text{ 严格递增}\Rightarrow f^{-1}\text{ 严格递增}`, m`f\text{ 严格递减}\Rightarrow f^{-1}\text{ 严格递减}`]],
    ['trig', '公式', '反三角函数的取值范围', '由三角函数值求角，答案有无数个时取哪一个？',
      m`反正弦、反余弦要求 $-1\le x\le1$。反正切、反余切可取任意实数。`,
      [m`\arcsin x\in\left[-\frac\pi2,\frac\pi2\right]`, m`\arccos x\in[0,\pi]`, m`\arctan x\in\left(-\frac\pi2,\frac\pi2\right)`, m`\operatorname{arccot}x\in(0,\pi)`]],
    ['parity', '定义', '奇偶性与周期性', '能不能只研究一小段图像，就知道整体的样子？',
      '奇偶性要求定义域关于原点对称。周期 $T>0$，且定义域平移 $T$ 后不变。',
      [m`\text{偶函数}\quad f(-x)=f(x)`, m`\text{奇函数}\quad f(-x)=-f(x)`, m`\text{周期函数}\quad f(x+T)=f(x)`]],
  ],
}
