import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import '@fontsource/noto-serif-sc/600.css'
import '@fontsource/noto-serif-sc/900.css'
import App from './App.vue'
import Shelf from './views/Shelf.vue'
import Book from './views/Book.vue'
import Reader from './views/Reader.vue'
import MathFormula from './components/MathFormula.vue'
import LessonExample from './components/LessonExample.vue'
import { books, groupLessons } from './course'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Shelf, meta: { title: '学习书架' } },
    ...books.flatMap(book => [
      { path: book.path, component: Book, props: { book }, meta: { book, title: book.title } },
      ...groupLessons(book).filter(group => group.review).map(group => ({
        path: group.reviewPath, component: () => import('./views/ChapterReview.vue'),
        props: { book, group }, meta: { book, review: true, title: group.name + ' · 本章汇总' },
      })),
      ...book.lessons.map((lesson, index) => ({
        path: book.path + '/' + lesson.slug, component: Reader, props: { book, index },
        meta: { book, index, title: lesson.number + ' · ' + lesson.title },
      })),
    ]),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) {
      const el = document.getElementById(to.hash.slice(1))
      if (el) {
        // Match the spacing used by native anchors and scrollIntoView after a lesson loads.
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
        return { el, top: padding + (parseFloat(getComputedStyle(el).scrollMarginTop) || 0) }
      }
    }
    return { top: 0 }
  },
})
// Earlier review links pointed the second lesson's excerpt at the first lesson.
router.beforeEach(to => {
  if (to.path === '/books/english-vocabulary/unit-1-lesson-1' && to.query.until === '16m20s') {
    return { path: '/books/english-vocabulary/unit-1-lesson-2', replace: true }
  }
})
router.afterEach(to => {
  document.title = to.path === '/' ? to.meta.title : to.meta.title + '｜学习书架'
})
createApp(App).component('MathFormula', MathFormula).component('LessonExample', LessonExample).use(router).mount('#app')
