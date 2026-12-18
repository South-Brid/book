export default {
  title: '水声学原理', path: '/books/underwater-acoustics',
  author: '原著 刘伯胜、黄益旺、陈文剑、雷家煜', edition: '第三版 · 全 9 章', format: '水声学入门 · 动画图解',
  order: 5, mark: 'dB', colors: { accent: '#285b9c', tint: '#e6f1ff', deep: '#112f55' },
  intro: '水声学研究声音怎样在水中发出、传播和接收。跟着一次发声，看看海水、目标和背景噪声怎样改变屏幕上的读数。原书绪论见书页 1–2，PDF 14–15。',
  glossary: () => import('../声学基础/lessons/TermLookup.vue'),
  keywords: ['TL', '声速', '混响'],
  lessons: [
    {
      slug: 'sonar', group: '第 1 章　声呐方程', number: '第 1 课',
      title: '声呐方程里，声音走了几趟',
      description: '切换主动和被动，分清声源级、传播损失和目标强度',
      load: () => import('./lessons/Sonar.vue'),
    },
    {
      slug: 'ocean', group: '第 2 章　海洋的声学特性', number: '第 2 课',
      title: '声速剖面怎么读',
      description: '跟着探头下潜，看温度、盐度和压力怎样影响声速',
      load: () => import('./lessons/Ocean.vue'),
    },
    {
      slug: 'rays', group: '第 3 章　海洋中的声传播理论', number: '第 3 课',
      title: '声线为什么会拐弯',
      description: '切换上下水层的声速，观察声音的传播方向',
      load: () => import('./lessons/Rays.vue'),
    },
    {
      slug: 'channels', group: '第 4 章　典型传播条件下的声传播', number: '第 4 课',
      title: '深海声道和浅海有什么不同',
      description: '比较深海中的折返和浅海中的多次反射',
      load: () => import('./lessons/Channels.vue'),
    },
    {
      slug: 'target', group: '第 5 章　声波在声呐目标上的反射和散射', number: '第 5 课',
      title: '同一条鱼，转个身回波就变了',
      description: '改变鱼的朝向，分清目标强度和屏幕上的回波强弱',
      load: () => import('./lessons/Target.vue'),
    },
    {
      slug: 'reverb', group: '第 6 章　海洋中的混响', number: '第 6 课',
      title: '一个脉冲，为什么拖出一片回声',
      description: '对比单个回波和许多小回波叠成的海洋混响',
      load: () => import('./lessons/Reverb.vue'),
    },
    {
      slug: 'noise', group: '第 7 章　水下噪声', number: '第 7 课',
      title: '没发声，水听器怎么也有信号',
      description: '切换风浪和船机声，学会看噪声背景与频带',
      load: () => import('./lessons/Noise.vue'),
    },
    {
      slug: 'fluctuation', group: '第 8 章　声传播起伏', number: '第 8 课',
      title: '设备没动，读数怎么忽高忽低',
      description: '比较重复测量，分清声传播起伏和长期变化',
      load: () => import('./lessons/Fluctuation.vue'),
    },
    {
      slug: 'tomography', group: '第 9 章　水声科技进展简介', number: '第 9 课',
      title: '怎样用声音了解海水',
      description: '让声音从两端同时出发，读出水流给传播时间带来的差别',
      load: () => import('./lessons/Tomography.vue'),
    },
  ],
}
