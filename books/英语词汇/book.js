const component = () => import('./lessons/EnglishVocabulary.vue')
// Every vocabulary lesson shares one page; its words arrive as that page's props.
const vocabulary = (words, source) => () => Promise.all([component(), words()])
  .then(([page, data]) => ({ default: page.default, props: { ...data, source } }))

const lesson = (slug, group, number, title, duration, description, episode, words) => {
  const source = 'https://www.bilibili.com/cheese/play/' + episode
  return { slug, group, number, title, duration, description, source, load: vocabulary(words, source) }
}

export default {
  title: '英语词汇', path: '/books/english-vocabulary',
  coverIntro: '按词族学习考研英语词汇，跟读例句并辨析近义词。',
  author: '刘晓艳', edition: '28考研英语基础三件套', format: '词汇读本',
  order: 2, mark: 'act', outline: 'chips', colors: { accent: '#0b7a62', tint: '#e6f4f0', deep: '#0c3b33' },
  lessons: [
    lesson('unit-1-lesson-1', 'Unit 1', '第一课', 'Unit 1 Lesson 1', '57:48',
      '49 个词，从 ambition 到 awkward', 'ep2940741', () => import('./lessons/unit-1-lesson-1')),
    lesson('unit-1-lesson-2', 'Unit 1', '第二课', 'Unit 1 Lesson 2', '46:22',
      '43 个新词，1 个回顾词，从 embarrass 到 unleash', 'ep2940742', () => import('./lessons/unit-1-lesson-2')),
  ],
}
