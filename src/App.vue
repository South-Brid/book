<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { groupLessons, palette } from './course'

const route = useRoute()
const book = computed(() => route.meta.book)
const lesson = computed(() => book.value?.lessons[route.meta.index])
const previous = computed(() => book.value?.lessons[route.meta.index - 1])
const next = computed(() => book.value?.lessons[route.meta.index + 1])
// A book may hold many lessons; the menu lists the ones that sit beside the open lesson.
const nearby = computed(() => lesson.value &&
  groupLessons(book.value).find(group => group.lessons.some(item => item.index === route.meta.index)))
</script>

<template>
  <div :style="palette(book)">
    <header class="topbar">
      <div class="frame">
        <RouterLink to="/" class="brand" aria-label="学习书架首页">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26"><rect x="1" y="3" width="6" height="20" rx="1.5" fill="#2747D4"/><rect x="10" y="3" width="6" height="20" rx="1.5" fill="#141A2B"/><rect x="18.2" y="4.2" width="6" height="19" rx="1.5" transform="rotate(10 21 14)" fill="#0B7A62"/></svg>
          <span v-if="!book">学习书架</span>
        </RouterLink>
        <RouterLink v-if="book && !lesson" :to="book.path" class="brand">{{ book.title }}</RouterLink>
        <template v-if="lesson">
          <details :key="route.path" class="switcher">
            <summary>{{ book.title }} · {{ lesson.number }}</summary>
            <nav :aria-label="nearby.name + '的课程'">
              <strong>{{ nearby.name }}</strong>
              <RouterLink v-if="nearby.review" :to="nearby.reviewPath">本章汇总</RouterLink>
              <RouterLink v-for="item in nearby.lessons" :key="item.slug" :to="item.path"
                :aria-current="item.index === route.meta.index ? 'page' : undefined">
                <span>{{ String(item.index + 1).padStart(2, '0') }}</span>{{ item.title }}
              </RouterLink>
              <RouterLink :to="book.path" class="all">全部 {{ book.lessons.length }} 课</RouterLink>
            </nav>
          </details>
          <span class="step">
            <RouterLink v-if="previous" :to="book.path + '/' + previous.slug" :title="previous.title">‹ 上一课</RouterLink>
            <RouterLink v-if="next" :to="book.path + '/' + next.slug" :title="next.title">下一课 ›</RouterLink>
          </span>
        </template>
      </div>
    </header>
    <main class="frame"><RouterView :key="route.path" /></main>
  </div>
</template>
