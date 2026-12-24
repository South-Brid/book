export default {
  title: '模电基础', path: '/books/analog-electronics',
  coverIntro: '观察半导体中的电子和空穴，理解二极管导电与三极管放大。',
  author: '自编讲义', edition: '入门版', format: '交互图解',
  order: 3, mark: 'Si', colors: { accent: '#a44920', tint: '#fff2e8', deep: '#50250f' },
  lessons: [
    {
      slug: 'semiconductors', group: '第一章 半导体基础', number: '第一节',
      title: '本征半导体与杂质半导体',
      description: '从硅晶格看电子和空穴的来源，比较 N 型硅与 P 型硅',
      load: () => import('./lessons/Semiconductors.vue'),
    },
    {
      slug: 'pn-junction', group: '第一章 半导体基础', number: '第二节',
      title: 'PN 结的形成与单向导电性',
      description: '从扩散、漂移看耗尽层的形成，比较零偏、正偏与反偏',
      load: () => import('./lessons/PnJunction.vue'),
    },
    {
      slug: 'diode', group: '第一章 半导体基础', number: '第三节',
      title: '半导体二极管',
      description: '识别阳极和阴极，读伏安曲线，计算串联电流和半波整流输出',
      load: () => import('./lessons/Diode.vue'),
    },
    {
      slug: 'diode-small-signal', group: '第一章 半导体基础', number: '第四节',
      title: '二极管微变等效电路',
      description: '从静态工作点的切线求微变电阻，画小信号等效电路并计算交流响应',
      load: () => import('./lessons/DiodeSmallSignal.vue'),
    },
    {
      slug: 'zener-diode', group: '第一章 半导体基础', number: '第五节',
      title: '稳压二极管',
      description: '利用反向击穿稳压，观察负载分流，计算限流电阻和最大管耗',
      load: () => import('./lessons/ZenerDiode.vue'),
    },
    {
      slug: 'transistor', group: '第一章 半导体基础', number: '第六节',
      title: '三极管的结构与直流放大倍数',
      description: '认识三个区、两个结和三个电极，跟踪载流子，计算直流放大倍数并判断适用条件',
      load: () => import('./lessons/Transistor.vue'),
    },
  ],
}
