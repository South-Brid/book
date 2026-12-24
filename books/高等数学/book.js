import './plots.css'

const bookPath = '/books/advanced-mathematics'
const lessons = [
  {
    slug: 'sets', group: '预备知识', number: '第一课', title: '数集', duration: '22:28',
    description: '常用数集、区间、邻域与有界集',
    load: () => import('./lessons/Sets.vue'),
  },
  {
    slug: 'functions', group: '预备知识', number: '第二课', title: '函数', duration: '1:40:51',
    description: '分段函数、复合与反函数、函数性质与初等函数',
    load: () => import('./lessons/Functions.vue'),
  },
  {
    slug: 'limits', group: '极限', number: '第三课', title: '数列的极限', duration: '1:15:05',
    definition: String.raw`\varepsilon\text{–}N`,
    description: '定义、极限证明、收敛与子列',
    load: () => import('./lessons/Limits.vue'),
  },
  {
    slug: 'function-limits', group: '极限', number: '第四课', title: '函数的极限', duration: '57:05',
    definition: String.raw`\varepsilon\text{–}\delta`,
    description: '定义、无穷远处的极限、左右极限与海涅定理',
    load: () => import('./lessons/FunctionLimits.vue'),
  },
  {
    slug: 'infinitesimals', group: '极限', number: '第五课', title: '无穷小与无穷大', duration: '30:19',
    description: '无穷小的和与积、极限与误差、无穷大及倒数关系',
    load: () => import('./lessons/Infinitesimals.vue'),
  },
  {
    slug: 'limit-rules', group: '极限', number: '第六课', title: '极限的运算法则', duration: '46:32',
    description: '四则运算、因式分解与约分、有理化、最高次项与复合函数',
    load: () => import('./lessons/LimitRules.vue'),
  },
  {
    slug: 'limit-criteria', group: '极限', number: '第七课', title: '极限存在准则与两个重要极限', duration: '54:53',
    description: '夹逼准则、单调有界定理、嵌套根式与两个重要极限的应用',
    load: () => import('./lessons/LimitCriteria.vue'),
  },
  {
    slug: 'infinitesimal-comparison', group: '极限', number: '第八课', title: '无穷小的比较', duration: '48:53',
    description: '无穷小的阶、常用等价式的证明、等价替换与相减时的抵消',
    load: () => import('./lessons/InfinitesimalComparison.vue'),
  },
  {
    slug: 'continuity', group: '连续', number: '第九课', title: '函数的连续性与间断点', duration: '1:01:33',
    description: '增量与连续、左右连续、区间端点及间断点的分类与判别',
    load: () => import('./lessons/Continuity.vue'),
  },
  {
    slug: 'continuous-functions', group: '连续', number: '第十课', title: '初等函数的连续性与连续函数的性质', duration: '55:45',
    description: '四则运算与复合、初等函数的极限、闭区间上的最值、介值与零点',
    load: () => import('./lessons/ContinuousFunctions.vue'),
  },
  {
    slug: 'derivatives', group: '导数与微分', number: '第十一课', title: '导数概念', duration: '1:18:34',
    description: '差商与导数、基本求导公式、单侧导数、切线与法线、可导与连续',
    load: () => import('./lessons/Derivatives.vue'),
  },
  {
    slug: 'differentiation-rules', group: '导数与微分', number: '第十二课', title: '函数的求导法则', duration: '1:16:51',
    description: '和差积商、反函数求导、链式法则、基本导数公式与抽象函数求导',
    load: () => import('./lessons/DifferentiationRules.vue'),
  },
  {
    slug: 'higher-derivatives', group: '导数与微分', number: '第十三课', title: '高阶导数', duration: '26:10',
    description: '二阶导数、常用函数的高阶导数、莱布尼茨公式与乘积的五十阶导数',
    load: () => import('./lessons/HigherDerivatives.vue'),
  },
  {
    slug: 'implicit-parametric', group: '导数与微分', number: '第十四课', title: '隐函数及由参数方程确定的函数的导数', duration: '44:24',
    description: '隐函数的直接求导法、对数求导法、参数方程的一阶与二阶导数、椭圆切线和摆线',
    load: () => import('./lessons/ImplicitParametric.vue'),
  },
  {
    slug: 'differentials', group: '导数与微分', number: '第十五课', title: '微分', duration: '52:50',
    description: '微分的定义与几何意义、可微与可导、微分的运算法则、一阶微分形式不变性与近似计算',
    load: () => import('./lessons/Differentials.vue'),
  },
  {
    slug: 'mean-value-theorems', group: '微分中值定理与导数的应用', number: '第十六课', title: '微分中值定理', duration: '56:36',
    description: '罗尔、拉格朗日与柯西中值定理，构造辅助函数、证明不等式和恒等式',
    load: () => import('./lessons/MeanValueTheorems.vue'),
  },
  {
    slug: 'lhopital', group: '微分中值定理与导数的应用', number: '第十七课', title: '洛必达法则', duration: '1:12:37',
    description: '两类商的极限、连续使用的条件、增长速度比较、乘积与差式的变形、幂指式取对数',
    load: () => import('./lessons/LHopital.vue'),
  },
  {
    slug: 'taylor', group: '微分中值定理与导数的应用', number: '第十八课', title: '泰勒公式', duration: '34:58',
    description: '用高次多项式逼近函数、两种余项、七个常用展开式，求极限与证明不等式',
    load: () => import('./lessons/Taylor.vue'),
  },
  {
    slug: 'monotonicity-concavity', group: '微分中值定理与导数的应用', number: '第十九课', title: '单调性与凹凸性', duration: '1:26:40',
    description: '用一阶导数判断升降、用二阶导数判断凹凸，求单调区间与拐点，证明不等式',
    load: () => import('./lessons/MonotonicityConcavity.vue'),
  },
]

export default {
  title: '高等数学', path: bookPath, author: '宋浩',
  coverIntro: '借助图像理解极限与连续性，用导数描述函数的变化率。',
  edition: '3.0 版', format: '图解讲义',
  order: 1, mark: 'lim', colors: { accent: '#2747d4', tint: '#edf1ff', deep: '#111a3d' },
  reviews: {
    预备知识: () => import('./reviews/preliminaries.js'),
    极限: () => import('./reviews/limits.js'),
    连续: () => import('./reviews/continuity.js'),
    导数与微分: () => import('./reviews/derivatives.js'),
    微分中值定理与导数的应用: () => import('./reviews/derivative-applications.js'),
  },
  lessons: lessons.map((lesson, index) => ({
    ...lesson, source: 'https://www.bilibili.com/video/BV193JS62EPF/?p=' + (index + 1),
  })),
}
