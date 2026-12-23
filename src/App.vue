<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BookMenu from './components/BookMenu.vue'
import { palette } from './course'

const route = useRoute()
const book = computed(() => route.meta.book)
const lesson = computed(() => book.value?.lessons[route.meta.index])
const previous = computed(() => book.value?.lessons[route.meta.index - 1])
const next = computed(() => book.value?.lessons[route.meta.index + 1])
const reading = computed(() => Boolean(lesson.value || route.meta.review))
</script>

<template>
  <div :style="palette(book)" :class="{ 'book-page': book && !reading }">
    <header class="topbar" :class="{ reading }">
      <div class="frame">
        <RouterLink to="/" class="brand" aria-label="学习书架首页">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26"><rect x="1" y="3" width="6" height="20" rx="1.5" fill="#2747D4"/><rect x="10" y="3" width="6" height="20" rx="1.5" fill="#141A2B"/><rect x="18.2" y="4.2" width="6" height="19" rx="1.5" transform="rotate(10 21 14)" fill="#0B7A62"/></svg>
          <span v-if="!reading">学习书架</span>
        </RouterLink>
        <BookMenu v-if="reading" :key="route.path" :book="book" :lesson="lesson" />
        <nav v-if="lesson" class="step" aria-label="相邻课程">
          <RouterLink v-if="previous" :to="book.path + '/' + previous.slug" :title="previous.title">‹ 上一课</RouterLink>
          <RouterLink v-if="next" :to="book.path + '/' + next.slug" :title="next.title">下一课 ›</RouterLink>
        </nav>
      </div>
    </header>
    <main class="frame"><RouterView :key="route.path" /></main>
  </div>
</template>
