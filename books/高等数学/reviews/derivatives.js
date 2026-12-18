const m = String.raw

export default {
  derivatives: [
    { title: '导数的定义与记号', rows: [
      ['secant', '差商', m`k=\frac{f(x_0+h)-f(x_0)}h`, '非零增量对应的平均变化率，也是两点间割线的斜率。位置对时间的差商是平均速度。'],
      ['definition', '一点处的导数', [m`\Delta y=f(a+h)-f(a)`, m`f'(a)=\lim_{h\to0}\frac{\Delta y}h`, m`=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`], '函数在该点附近有定义，差商的双侧极限存在且有限。所得的数是瞬时变化率。'],
      ['point-examples', '对称差商', m`\begin{aligned}&\lim_{h\to0}\frac{f(a+h)-f(a-h)}{2h}\\[3pt]&=f'(a)\end{aligned}`, '前提是该点可导。分母若只写一个增量，结果要乘二。仅有对称差商的极限不能保证可导。'],
      ['derivative-function', '导函数', [m`y'=f'(x)=\frac{dy}{dx}`, m`f'(x_0)=\left.f'(x)\right|_{x=x_0}`], '在开区间逐点求导，得到随输入改变的新函数。代入指定点得到该点的导数。'],
    ] },
    { title: '本节求导公式', rows: [
      ['integer-powers', '常数与恒等函数', m`(C)'=0,\quad (x)'=1`, '常数不随输入改变。恒等函数的输出增量与输入增量相同。'],
      ['integer-powers', '正整数次幂', m`(x^n)'=nx^{n-1}`, '正整数指数适用于整个实轴。一次幂的导数恒为一。'],
      ['real-powers', '实数次幂', m`(x^\mu)'=\mu x^{\mu-1}`, '指数固定，正底数时统一适用。零点与负半轴要结合具体函数判断。'],
      ['real-powers', '根式与倒数', [m`(\sqrt x)'=\frac1{2\sqrt x}`, m`(\sqrt[3]x)'=\frac1{3\sqrt[3]{x^2}}`, m`\left(\frac1x\right)'=-\frac1{x^2}`], '平方根要求正输入。立方根和倒数的导数在非零实数处成立。'],
      ['sine-log', '正弦与余弦', [m`(\sin x)'=\cos x`, m`(\cos x)'=-\sin x`], '自变量用弧度表示。余弦求导后带负号。'],
      ['sine-log', '对数', [m`(\log_a x)'=\frac1{x\ln a}`, m`(\ln x)'=\frac1x`], '真数为正，底数为正且不等于一。自然对数的底数是自然常数。'],
    ] },
    { title: '单侧导数与可导性判断', rows: [
      ['one-sided', '左右导数', m`f'_\pm(a)=\lim_{x\to a^\pm}\frac{f(x)-f(a)}{x-a}`, '负号从左取，正号从右取。分段点两边都要减去同一个实际点值。'],
      ['criterion', '定理 1 · 一点可导', m`f'_-(a)=f'_+(a)\in\mathbb R`, '左右导数都存在且相等，是内点可导的充要条件。共同值就是该点导数。'],
      ['criterion', '闭区间可导', m`(a,b),\quad f'_+(a),\quad f'_-(b)`, '开区间内部处处可导，左端存在右导数，右端存在左导数。'],
    ] },
    { title: '切线、法线与连续性', rows: [
      ['geometry', '切线', m`y-y_0=f'(x_0)(x-x_0)`, '切点在曲线上，导数是切线斜率。只给曲线外一点时，先设切点，再代入已知点。'],
      ['geometry', '法线', m`y-y_0=-\frac{x-x_0}{f'(x_0)}`, '切线斜率有限且非零时，法线过切点，斜率取切线斜率的负倒数。'],
      ['special-lines', '特殊方向', [m`y=y_0,\quad x=x_0`, m`x=x_0,\quad y=y_0`], '每行先列切线再列法线。上行为水平切线，下行为竖直切线。竖直切线没有有限斜率。'],
      ['continuity', '定理 2 · 可导与连续', m`\Delta y=\frac{\Delta y}{\Delta x}\Delta x\to0`, '可导必连续，不连续必不可导。连续未必可导，绝对值函数在原点就是反例。'],
    ] },
  ],
  'differentiation-rules': [
    { title: '定理 1 · 四则运算与三角函数的导数', rows: [
      ['arithmetic', '和、差与常数倍', [m`(u\pm v)'=u'\pm v'`, m`(Cu)'=Cu'`], '两个函数在同一点可导，就能逐项求导。与自变量无关的常数因子可以提出。'],
      ['product-quotient', '积', m`(uv)'=u'v+uv'`, '两个因子都可导。每次只对一个因子求导，另一个保持原样，再把两项相加。'],
      ['product-quotient', '商', m`\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`, '分子、分母都可导，且该点分母非零。先对分子求导的那一项在减号前。'],
      ['trig-quotients', '正切与余切', [m`(\tan x)'=\sec^2x`, m`(\cot x)'=-\csc^2x`], '角用弧度表示。正切要求余弦非零，余切要求正弦非零。'],
      ['trig-quotients', '正割与余割', [m`(\sec x)'=\sec x\tan x`, m`(\csc x)'=-\csc x\cot x`], '正割是余弦的倒数，余割是正弦的倒数。各自的分母都要非零。'],
    ] },
    { title: '定理 2 · 反函数与对应点', rows: [
      ['inverse', '反函数求导', [m`x=f(y),\quad y=f^{-1}(x)`, m`(f^{-1})'(x)=\frac1{f'(y)}`], '直接函数在区间内严格单调、可导且导数处处非零，则反函数在对应值域内可导。'],
      ['inverse-trig', '反正弦与反余弦', [m`(\arcsin x)'=\frac1{\sqrt{1-x^2}}`, m`(\arccos x)'=-\frac1{\sqrt{1-x^2}}`, m`-1<x<1`], '两个端点处函数有定义，但没有有限导数。反余弦在区间内部的导数为负。'],
      ['inverse-trig', '反正切与反余切', [m`(\arctan x)'=\frac1{1+x^2}`, m`(\operatorname{arccot}x)'=-\frac1{1+x^2}`, m`\operatorname{arccot}x\in(0,\pi)`], '两式适用于全体实数。反正切的导数为正，反余切的导数为负。'],
      ['exponential', '指数函数', [m`(a^x)'=a^x\ln a`, m`\lim_{h\to0}\frac{a^h-1}h=\ln a`], '底数为正且不等于一时，可对同底对数函数在对应点的导数取倒数，也可直接计算差商。'],
      ['corresponding-point', '指定点的导数', [m`f(a)=b`, m`(f^{-1})'(b)f'(a)=1`], '在定理条件下，先由反函数的输入找出原函数的输入，再对原函数在该点的导数取倒数。'],
    ] },
    { title: '定理 3 · 复合函数的链式法则', rows: [
      ['chain', '两层复合', [m`u=g(x),\quad y=f(u)`, m`\frac{dy}{dx}=f'(u)g'(x)`], '内层在给定点可导，外层在内层的输出值处可导。外层导数保留原来的输入，再乘内层导数。'],
      ['chain', '多个中间变量', [m`x\to v\to u\to y`, m`\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dv}\frac{dv}{dx}`], '每层在对应点可导。从外到内依次求导，每经过一层就多乘一个因子。'],
      ['chain-start', '复合幂与对数', [m`(u^n)'=nu^{n-1}u'`, m`(\ln u)'=\frac{u'}u`], '内层函数可导。上式取正整数次幂，下式要求真数为正。外层是平方还是对数，要看最后做了哪一步运算。'],
      ['chain-layers', '复合根式与指数', [m`(\sqrt u)'=\frac{u'}{2\sqrt u}`, m`(e^u)'=e^u u'`], '内层函数可导，根式公式还要求被开方数为正。内层还有复合时继续求导。'],
    ] },
    { title: '基本初等函数的导数公式', rows: [
      ['powers', '常数与幂函数', [m`(C)'=0`, m`(x^\mu)'=\mu x^{\mu-1}`], '常数的导数为零。固定实数指数的幂公式在正半轴统一成立，其他点按具体指数判断。'],
      ['exp-review', '自然指数函数', m`(e^x)'=e^x`, '每一点的切线斜率都等于该点的纵坐标，导函数与原函数的图像重合。'],
      ['log-review', '对数函数', [m`(\log_a x)'=\frac1{x\ln a}`, m`(\ln x)'=\frac1x`], '真数为正，底数为正且不等于一。换底后分母中的底数对数是常数。'],
      ['log-review', '绝对值的对数', m`(\ln|x|)'=\frac1x,\quad x\ne0`, '正半轴直接用自然对数公式。负半轴先把绝对值写成自变量的相反数，再用链式法则。'],
      ['trig-review', '正弦与余弦', [m`(\sin x)'=\cos x`, m`(\cos x)'=-\sin x`], '角用弧度表示。其余四个三角函数的导数可由商法则推出，反三角函数的导数用反函数法则推出。'],
    ] },
    { title: '法则的组合与求导变量', rows: [
      ['quotient-revisited', '把商写成积', [m`\frac uv=u\cdot\frac1v`, m`\left(\frac1v\right)'=-\frac{v'}{v^2}`], '分子、分母可导且分母非零。用链式法则求倒数的导数，再用乘积法则就能得到商法则。'],
      ['variable', '求导变量', [m`\frac{d f(u)}{du}=f'(u)`, m`\frac{d f(u)}{dx}=f'(u)\frac{du}{dx}`], '先看对哪个变量求导。对中间变量求导得到外层导数，对原自变量求导还要乘中间变量的导数。'],
      ['abstract', '两个复合函数相乘', [m`y=F(u)G(v)`, m`\begin{aligned}y'={}&F'(u)u'G(v)\\&+F(u)G'(v)v'\end{aligned}`], '各层在对应点可导。先按乘积法则拆成两项，再分别用链式法则，注意每个导函数的取值点。'],
    ] },
  ],
  'higher-derivatives': [
    { title: '高阶导数的定义与记号', rows: [
      ['second', '二阶导数', [m`y''=(y')'=f''(x)`, m`\frac{d^2y}{dx^2}=\frac d{dx}\left(\frac{dy}{dx}\right)`], '一阶导函数仍可导时，再对同一自变量求一次导数，得到二阶导数。'],
      ['orders', '高阶导数', [m`y^{(n)}=\left(y^{(n-1)}\right)'`, m`f^{(n)}(x)=\frac{d^ny}{dx^n}`], '二阶及以上的导数统称高阶导数。只要上一阶导函数仍可导，就能再求一阶。括号内的上标表示求导次数。'],
      ['evaluate', '指定点的导数', m`f''(a)=\left.\frac{d^2y}{dx^2}\right|_{x=a}`, '先求出所需阶数的导函数，再代入指定点。过早代入会把仍需求导的函数变成常数。'],
    ] },
    { title: '常用函数的高阶导数', rows: [
      ['exponential', '自然指数函数', [m`(e^x)^{(n)}=e^x`, m`(e^x)^n=e^{nx}`], '阶数取正整数。上式表示反复求导，每次都得到原函数。下式表示把函数值连乘。'],
      ['phase', '正弦与余弦', [m`(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}2\right)`, m`(\cos x)^{(n)}=\cos\left(x+\frac{n\pi}2\right)`], '角用弧度表示。每求导一次，相位增加四分之一个周期。求导四次后回到原函数。'],
      ['logarithm', '自然对数', [m`(\ln x)^{(n)}=\frac{(-1)^{n-1}(n-1)!}{x^n}`, m`x>0,\quad n\in\mathbb N^+`], '从一阶导数开始，每再求导一次就多一个负因子。奇数阶为正，偶数阶为负。'],
    ] },
    { title: '高阶导数的运算法则', rows: [
      ['linearity', '和差与常数倍', [m`(u\pm v)^{(n)}=u^{(n)}\pm v^{(n)}`, m`(Cu)^{(n)}=Cu^{(n)}`], '各项都能求到所需阶数时，可以逐项求导。与自变量无关的常数因子保留在外。'],
      ['leibniz', '莱布尼茨公式', [m`(uv)^{(n)}=\sum_{k=0}^n C_n^k u^{(n-k)}v^{(k)}`, m`u^{(0)}=u,\quad v^{(0)}=v`], '两个因子都能求到所需阶数时，逐项分配求导次数。每项的两个阶数之和等于总阶数，零阶表示保留原函数。'],
      ['leibniz', '组合数', [m`C_n^k=\frac{n!}{k!(n-k)!},\quad 0\le k\le n`, m`C_n^0=C_n^n=1`], '从全部求导步骤中选出作用在第二个因子上的步骤，选法数就是该项的系数。'],
      ['coefficients', '杨辉三角', [m`C_n^k=C_{n-1}^{k-1}+C_{n-1}^k`, m`0<k<n`], '每行两端为一，中间的数由上一行相邻两数相加得到。从第零行开始读，行号对应乘积的求导阶数。'],
      ['double-angle', '线性内层的正弦', [m`u=ax+b`, m`(\sin u)^{(n)}=a^n\sin\left(u+\frac{n\pi}2\right)`], '内层斜率和截距均为常数。每次用链式法则时，除了增加相位，还要乘一次内层斜率。'],
      ['polynomial-product', '多项式因子', [m`\deg u=m`, m`u^{(k)}=0\quad(k>m)`, m`0\le k\le\min(m,n)`], '将多项式放在乘积的第二个位置，用求和下标表示它的求导阶数。求导阶数超过多项式次数时，该项为零。因此，含二次多项式的乘积至多保留三项。'],
    ] },
  ],
  'implicit-parametric': [
    { title: '隐函数的直接求导法', rows: [
      ['implicit', '显函数与隐函数', [m`y=f(x)`, m`F(x,y)=0`], '显式直接给出因变量的值。方程可能有多个分支，选定一个分支后，每个自变量的值应当只对应一个函数值。'],
      ['direct', '两边同时求导', [m`[g(y)]'=g'(y)y'`, m`(xy)'=y+xy'`], '在可导的分支上，对自变量求导。遇到因变量的复合函数要用链式法则。合并含一阶导数的项，系数非零时即可解出导数。'],
      ['ellipse', '椭圆的切线斜率', [m`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1`, m`y'=-\frac{b^2x}{a^2y}\quad(y\ne0)`], '两条半轴的长度均为正。把切点的横、纵坐标同时代入斜率公式。切点在横轴上时，切线竖直。'],
      ['second', '隐函数的二阶导数', [m`(e^y)''=e^y[(y')^2+y'']`, m`(xy)''=2y'+xy''`], '在二阶可导的分支上，可以直接对一阶导数求导，也可以保留第一次求导所得的等式，两边再求导。最后用已知的一阶导数表达式消去结果中的一阶导数。'],
    ] },
    { title: '对数求导法', rows: [
      ['log-method', '两边取自然对数', [m`\ln y=g(x),\quad y>0`, m`\frac{y'}y=g'(x)`, m`y'=y\,g'(x)`], '把右端取对数并化简，再对等式两边求导。最后乘回原函数，才能得到所求的导数。'],
      ['power', '幂指函数', [m`y=u^v=e^{v\ln u}`, m`y'=u^v\left(v'\ln u+v\frac{u'}u\right)`], '底数为正，底数和指数都可导。改写成自然指数函数后，对内层的乘积求导。括号中第一项来自指数的变化，第二项来自底数的变化。'],
      ['factors', '积、商与幂的对数', [m`\ln(uv)=\ln u+\ln v`, m`\ln\frac uv=\ln u-\ln v`, m`\ln(u^r)=r\ln u`], '各因子为正，指数为常数。分子中的因子对应加法，分母中的因子对应减法，根式先改写为分数次幂。'],
      ['signs', '因子变号与零点', [m`(\ln|u|)'=\frac{u'}u,\quad u\ne0`], '可导因子为负时，先取绝对值再取对数。在原函数的零点不能取对数，须回到原式判断可导性。'],
    ] },
    { title: '由参数方程确定的函数的导数', rows: [
      ['parametric', '参数方程的一阶导数', [m`x=\varphi(t),\quad y=\psi(t)`, m`\frac{dy}{dx}=\frac{\psi'(t)}{\varphi'(t)}`], '两个坐标都是参数的可导函数，横坐标在所取区间内严格单调且在所求点导数非零。用纵坐标对参数的导数除以横坐标对参数的导数。'],
      ['ellipse-rate', '椭圆的参数表示', [m`x=a\cos t,\quad y=b\sin t`, m`\frac{dy}{dx}=-\frac ba\cot t`], '两条半轴的长度均为正。参数的正弦非零时可用此式求斜率。正弦为零时，切线竖直。'],
      ['cycloid', '摆线的一阶导数', [m`x=a(t-\sin t)`, m`y=a(1-\cos t)`, m`\frac{dy}{dx}=\frac{\sin t}{1-\cos t}=\cot\frac t2`], '滚圆半径为正。避开尖点后，用半角公式化简分子与分母。每拱的最高点处切线水平。'],
      ['second-param', '参数方程的二阶导数', [m`\frac{d^2y}{dx^2}=\frac1{\varphi'(t)}\frac d{dt}\left(\frac{dy}{dx}\right)`, m`=\frac{\psi''\varphi'-\psi'\varphi''}{(\varphi')^3}`], '两个坐标对参数二阶可导，横坐标对参数的一阶导数非零。先把斜率对参数求导，再除以横坐标对参数的一阶导数。'],
      ['cycloid-rate', '摆线的二阶导数', [m`\frac{d^2y}{dx^2}=-\frac1{a(1-\cos t)^2}`, m`a>0,\quad t\ne2k\pi,\ k\in\mathbb Z`], '每拱内部的二阶导数为负，切线斜率随横坐标增大而减小。尖点处两个坐标对参数的一阶导数都为零，不能套用公式。'],
      ['ellipse-line', '由参数确定切线', [m`x_0=\varphi(t_0),\quad y_0=\psi(t_0)`, m`k=\frac{\psi'(t_0)}{\varphi'(t_0)}`, m`y-y_0=k(x-x_0)`], '两个坐标对参数可导，且横坐标对参数的导数非零。把同一个参数值代入两个坐标式和斜率公式，再写点斜式。'],
    ] },
  ],
  differentials: [
    { title: '微分的定义与几何意义', rows: [
      ['definition', '定义 1 · 可微', [m`\Delta y=f(x_0+\Delta x)-f(x_0)`, m`\Delta y=A\Delta x+o(\Delta x)`, m`dy=A\Delta x`], '固定基点。若能把函数增量分成线性项和相对于自变量增量的高阶无穷小，函数就在该点可微。线性项就是微分，其系数与增量无关。'],
      ['geometry', '切线的纵向增量', [m`dy=f'(x_0)\Delta x`, m`\lim_{\Delta x\to0}\frac{\Delta y-dy}{\Delta x}=0`], '从切点出发，横坐标改变相同的量。曲线的纵坐标变化给出函数增量，切线的纵坐标变化给出微分。两者之差是线性近似的误差。'],
      ['equivalence', '定理 1 · 可微与可导', [m`A=\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}`, m`A=f'(x_0)`], '一元函数在区间内点可微的充要条件是它在该点可导。微分的线性系数就是导数。可微必连续，连续未必可微。'],
      ['notation', '微分与导数', [m`dx=\Delta x`, m`dy=df(x)=f'(x)\,dx`, m`\frac{dy}{dx}=f'(x)\quad(dx\ne0)`], '自变量的微分等于它的增量。只指定基点时保留自变量的微分，给出增量后再代入求值。'],
    ] },
    { title: '基本微分公式与运算法则', rows: [
      ['basic', '常数与幂函数', [m`dC=0`, m`d(x^\mu)=\mu x^{\mu-1}\,dx`], '常数的微分为零。指数为固定实数时，幂函数公式在正半轴统一适用，其他点结合具体指数判断。'],
      ['basic', '指数与对数函数', [m`d(a^x)=a^x\ln a\,dx`, m`d(e^x)=e^x\,dx`, m`d(\log_a x)=\frac{dx}{x\ln a}`, m`d(\ln x)=\frac{dx}x`], '底数为正且不等于一，对数的真数必须为正。底数的自然对数在指数函数的微分中作乘数，在对数函数的微分中作除数。'],
      ['basic', '三角函数', [m`d(\sin x)=\cos x\,dx`, m`d(\cos x)=-\sin x\,dx`, m`d(\tan x)=\sec^2x\,dx`, m`d(\cot x)=-\csc^2x\,dx`, m`d(\sec x)=\sec x\tan x\,dx`, m`d(\csc x)=-\csc x\cot x\,dx`], '角用弧度表示。正切和正割要求余弦非零，余切和余割要求正弦非零。余弦、余切、余割的微分都有负号。'],
      ['basic', '反三角函数', [m`d(\arcsin x)=\frac{dx}{\sqrt{1-x^2}}`, m`d(\arccos x)=-\frac{dx}{\sqrt{1-x^2}}`, m`d(\arctan x)=\frac{dx}{1+x^2}`, m`d(\operatorname{arccot}x)=-\frac{dx}{1+x^2}`], '反正弦和反余弦的微分要求输入的绝对值小于一。反正切和反余切的微分公式适用于全体实数。'],
      ['rules', '和差与常数倍', [m`d(u\pm v)=du\pm dv`, m`d(Cu)=C\,du`], '各项在同一点可导，微分可逐项计算。与自变量无关的常数因子可提出。'],
      ['rules', '乘积与商', [m`d(uv)=v\,du+u\,dv`, m`d\left(\frac uv\right)=\frac{v\,du-u\,dv}{v^2}`], '两个函数在同一点可导。乘积求微分时，每一项只对一个因子取微分。商还要求分母非零，含分子微分的项写在减号前。'],
      ['chain', '微分形式不变性', [m`y=f(u),\quad dy=f'(u)\,du`, m`u=g(x),\quad du=g'(x)\,dx`, m`dy=f'(u)g'(x)\,dx`], '各层在对应点可导。无论内层变量是自变量还是中间变量，第一行的一阶微分形式都成立。作为中间变量时，还要继续计算它的微分。'],
      ['reverse', '由微分反求函数', [m`dF(x)=f(x)\,dx`, m`F'(x)=f(x)`, m`d(F(x)+C)=dF(x)`], '先认出自变量，再找导数等于给定系数的函数。在同一区间内，所有满足条件的函数只相差一个常数。可求导检查系数和符号。'],
    ] },
    { title: '微分在近似计算中的应用', rows: [
      ['linearization', '估算函数增量', [m`\Delta y\approx dy=f'(x_0)\Delta x`, m`\lim_{\Delta x\to0}\frac{\Delta y}{dy}=1`], '函数在基点可导且导数非零时，随着自变量增量趋于零，函数增量与微分的比值趋于一。导数为零时，微分为零，不能作这个比值。'],
      ['linearization', '估算函数值', [m`\Delta x=x-x_0`, m`f(x)\approx f(x_0)+f'(x_0)\Delta x`], '选取靠近目标点且容易计算的可导点作为基点。用基点的函数值加上切线的纵向增量，估算目标点的函数值。'],
      ['roots', '平方根的线性近似', [m`\sqrt{x_0+h}\approx\sqrt{x_0}+\frac h{2\sqrt{x_0}}`, m`x_0>0,\quad h=x-x_0`], '在目标数附近找一个容易开平方的正数作为基点。把目标数减去基点，保留差的正负号。差的绝对值相对于基点要小。'],
    ] },
  ],
}
