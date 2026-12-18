const m = String.raw

export default {
  limits: [
    { title: '数列收敛的定义与判别', rows: [
      ['sequence', '数列与子列', m`\{a_n\},\quad a_{n_1},a_{n_2},\ldots`, '子列按严格递增的下标抽取无限多项，保留原顺序。'],
      ['epsilon', '收敛定义', [m`\forall\varepsilon>0,\ \exists N\in\mathbb N`, m`n>N\Rightarrow |a_n-A|<\varepsilon`], '无论误差要求多小，都能找到一个下标，此后每一项都满足要求。'],
      ['proof', '按定义证明', m`|a_n-A|<\varepsilon`, '从误差不等式找出下标的充分条件，再选取整数门槛，正向验证。'],
      ['properties', '唯一性与有界性', [m`a_n\to A`, m`\exists M>0,\ \forall n,\ |a_n|\le M`], '收敛数列的极限唯一，且整个数列有界。仅有界不能推出收敛。'],
      ['properties', '保号性', [m`a_n\to A>0`, m`\exists N,\ \forall n>N,\ a_n>0`], '正极限保证从某项起各项为正。负极限同理。各项都为正时，极限仍可能为零。'],
      ['properties', '保不等式性', [m`a_n\to A,\quad b_n\to B`, m`a_n\le b_n\Rightarrow A\le B`], '从某项起满足不等式即可。取极限后，严格不等号可能变成等号。'],
      ['subsequence', '子列判别', m`a_n\to A\Rightarrow a_{n_k}\to A`, '所有子列都趋于同一极限。找出两条极限不同的子列即可证明原数列发散。'],
      ['subsequence', '奇偶子列', [m`a_n\to A`, m`\iff a_{2k-1}\to A,\ a_{2k}\to A`], '奇数项和偶数项覆盖全部项。两列都收敛且极限相同，就能推出原数列收敛。'],
    ] },
  ],
  'function-limits': [
    { title: '函数极限的趋近方式与性质', rows: [
      ['infinity', '无穷远处', [m`\forall\varepsilon>0,\ \exists X>0`, m`|x|>X\Rightarrow |f(x)-A|<\varepsilon`], '这里同时考察正、负两个方向。只考察正无穷或负无穷时只需控制相应的一端。'],
      ['epsilon-delta', '一点处', [m`\forall\varepsilon>0,\ \exists\delta>0`, m`0<|x-a|<\delta`, m`\Rightarrow |f(x)-A|<\varepsilon`], '对定义域内所有足够接近该点的输入，输出误差都符合要求。中心点本身不参与。'],
      ['one-sided', '左右极限', [m`\lim_{x\to a}f(x)=A`, m`\iff f(a^-)=f(a^+)=A`], '在两侧都能趋近时，左右极限都存在且相等，双侧极限才存在。'],
      ['properties', '局部性质', m`\lim_{x\to a}f(x)=A\in\mathbb R`, '有限极限唯一，函数在某个去心邻域内有界。极限非零时，附近函数值与极限同号。'],
      ['properties', '保不等式性', m`f(x)\le g(x)\Rightarrow A\le B`, '两函数在同一过程中分别趋于有限值，且附近保持左侧次序，则极限也保持该次序。'],
      ['heine', '海涅定理', [m`x_n\to a,\quad x_n\ne a`, m`f(x_n)\to A`], '函数极限为该值，当且仅当定义域内每条符合上式的数列都使下式成立。'],
    ] },
  ],
  infinitesimals: [
    { title: '同一趋近过程中的无穷小与无穷大', rows: [
      ['infinitesimal', '无穷小', m`\alpha\to0`, '极限为零的变量。判断前先明确自变量趋向哪里。'],
      ['finite-sum', '有限和', m`\alpha_1+\cdots+\alpha_k\to0`, '各项都是无穷小，且项数固定。项数不断增加时需另行判断。'],
      ['bounded-product', '有界量乘无穷小', [m`|g|\le M,\quad \alpha\to0`, m`g\alpha\to0`], '只要乘数在趋近过程中有界，即使它自身没有极限，乘积也趋于零。'],
      ['limit-error', '极限与误差', m`f\to A\iff f-A\to0`, '有限极限问题可以转化为误差是否趋于零。'],
      ['infinite', '无穷大', m`|f|\to+\infty`, '绝对值最终超过任意给定正数。要写正无穷或负无穷，还需确定符号。'],
      ['infinite-arithmetic', '无穷大的积与和', [m`|fg|\to+\infty`, m`|f+h|\to+\infty`], '上式要求两个因子都是无穷大。下式中第一项是无穷大，第二项有界。'],
      ['infinite-arithmetic', '未定式', m`0\cdot\infty,\quad \infty-\infty`, '仅凭形式无法确定极限。先通分、提取主项或有理化，再比较增长速度。'],
      ['reciprocals', '倒数关系', m`|f|\to+\infty\iff\frac1f\to0`, '在倒数有定义的范围内，无穷大与非零无穷小互为倒数。'],
    ] },
  ],
  'limit-rules': [
    { title: '运算法则与常见变形', rows: [
      ['arithmetic', '和、差、积', [m`f\to A,\quad g\to B`, m`f\pm g\to A\pm B,\quad fg\to AB`], '同一趋近过程中两个有限极限都存在，才能直接分开计算。'],
      ['arithmetic', '商', m`\frac fg\to\frac AB,\quad B\ne0`, '分子、分母各有有限极限，且分母的极限不为零。'],
      ['factoring', '零比零', m`\frac{(x-a)P(x)}{(x-a)Q(x)}=\frac{P(x)}{Q(x)}`, '在原式有定义的去心邻域中约去公共因子，再检查剩余分母。'],
      ['conjugate', '根式差', m`\sqrt u-\sqrt v=\frac{u-v}{\sqrt u+\sqrt v}`, '两根式有意义且根式和非零时，乘共轭式可以消去分子中的根号差。'],
      ['leading-terms', '无穷远的有理式', [m`\frac{P_m(x)}{Q_n(x)}\sim\frac{a_m}{b_n}x^{m-n}`, m`|x|\to+\infty`], '只保留分子、分母的最高次项，所得式子与原式之比趋于一。分子次数低则趋零，同次取首项系数比，次数高则还要判断符号。'],
      ['growing-sum', '变项数求和', m`\sum_{k=1}^n k=\frac{n(n+1)}2`, '项数随下标增加时，先用求和公式化简，再取极限。不能只看每一项的极限。'],
      ['parameters', '反求参数', [m`\frac fg\to A\in\mathbb R,\quad g\to0`, m`\Rightarrow f\to0`], '商有有限极限且分母趋零，分子也必须趋零。先据此筛选参数，再代回原式验证。'],
      ['composition', '复合函数', [m`g(x)\to u_0,\quad\lim_{u\to u_0}f(u)=A`, m`f(g(x))\to A`], '若只知道外层极限，内层在附近要避开目标值。外层在该点连续时可取到目标值。'],
    ] },
  ],
  'limit-criteria': [
    { title: '存在准则与两个重要极限', rows: [
      ['squeeze-sequences', '数列夹逼', [m`a_n\le b_n\le c_n`, m`a_n,c_n\to A\Rightarrow b_n\to A`], '从某项起夹住中间数列，两端收敛到同一值即可。'],
      ['squeeze-functions', '函数夹逼', [m`g(x)\le f(x)\le h(x)`, m`g(x),h(x)\to A\Rightarrow f(x)\to A`], '不等式只需在趋近过程中最终成立。常用绝对值估计夹住振荡项。'],
      ['monotone', '单调有界', [m`a_n\le a_{n+1}\le M`, m`m\le a_{n+1}\le a_n`], '递增有上界或递减有下界的数列必收敛。递推题先证明收敛，再对递推式取极限。'],
      ['sine-limit', '第一重要极限', m`\lim_{u\to0}\frac{\sin u}{u}=1`, '角用弧度表示。正弦内的量趋于零，且与分母是同一个量。'],
      ['exponential-limit', '第二重要极限', [m`\lim_{u\to0}(1+u)^{\frac1u}=e`, m`\lim_{x\to\pm\infty}\left(1+\frac1x\right)^x=e`], '把底数写成一加无穷小，再把指数配成该无穷小的倒数。取正整数数列也成立。'],
      ['exponential-examples', '幂指型极限', [m`u\to0,\quad uv\to L\in\mathbb R`, m`(1+u)^v\to e^L`], '底数最终为正。用底数减一所得的增量乘指数，先求这个乘积的极限。'],
    ] },
  ],
  'infinitesimal-comparison': [
    { title: '无穷小的阶 · 两者都趋于零，分母非零', rows: [
      ['order', '高阶与低阶', [m`\frac\beta\alpha\to0\iff\beta=o(\alpha)`, m`\left|\frac\beta\alpha\right|\to+\infty`], '上式中分子趋零更快，是高阶无穷小。下式中分子趋零更慢，是低阶无穷小。'],
      ['same-order', '同阶与等价', [m`\frac\beta\alpha\to c,\quad 0<|c|<\infty`, m`c=1\iff\beta\sim\alpha`], '比值趋于有限非零常数就是同阶。只有趋于一时，才可按等价量替换。'],
      ['same-order', '指定阶数', m`\frac{\beta}{\alpha^k}\to c,\quad k>0`, '幂有意义且比值趋于有限非零常数时，分子相对于基准无穷小的阶数就是该指数。'],
    ] },
    { title: '常用等价无穷小 · 内层量趋于零', rows: [
      ['formulas', '三角与反三角', [m`\sin u\sim u,\quad\tan u\sim u`, m`\arcsin u\sim u,\quad\arctan u\sim u`], '角用弧度。替换时保留完整的内层表达式。'],
      ['formulas', '余弦差', m`1-\cos u\sim\frac{u^2}{2}`, '这是二阶无穷小。相减顺序反过来，右边也要变号。'],
      ['formulas', '指数与对数', [m`e^u-1\sim u`, m`\ln(1+u)\sim u`, m`a^u-1\sim u\ln a`], '一般指数式的底数是固定正数且不等于一，别漏掉自然对数因子。'],
      ['formulas', '幂与根式', [m`(1+u)^r-1\sim ru`, m`\sqrt{1+u}-1\sim\frac u2`], '指数是固定非零常数。平方根对应的系数为二分之一。'],
      ['replacement', '等价替换', [m`\alpha\sim\alpha_1,\quad\beta\sim\beta_1`, m`\lim\frac\alpha\beta=\lim\frac{\alpha_1}{\beta_1}`], '商有定义且一侧极限存在时可替换乘除因子。加减项若首项抵消，应先变形再判断。'],
    ] },
  ],
}
