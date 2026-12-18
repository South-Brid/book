<script setup>
import { books, groupLessons, palette, totalLength } from '../course'

// A card names a book's first few groups; the book's own page lists every lesson.
const shown = 5
const shelf = books.map(book => ({ ...book, groups: groupLessons(book), length: totalLength(book) }))
const lessonCount = books.reduce((total, book) => total + book.lessons.length, 0)
</script>

<template>
  <div class="home-title">
    <h1>选一本，接着学。</h1>
    <p>{{ books.length }} 本 · {{ lessonCount }} 课</p>
  </div>
  <div class="shelf">
    <section v-for="book in shelf" :key="book.path" class="subject" :style="palette(book)">
      <RouterLink :to="book.path" class="subject-head">
        <i aria-hidden="true" lang="en">{{ book.mark }}</i>
        <small>{{ book.format }}</small>
        <h2>{{ book.title }}</h2>
        <p>{{ book.author }} · {{ book.lessons.length }} 课<template v-if="book.length"> · {{ book.length }}</template></p>
      </RouterLink>
      <RouterLink v-for="(group, order) in book.groups.slice(0, shown)" :key="group.name"
        :to="book.path + '#group-' + (order + 1)" class="group-row">
        <span class="ordinal">{{ String(order + 1).padStart(2, '0') }}</span>
        <strong>{{ group.name }}</strong>
        <span class="timecode">{{ group.lessons.length }} 课</span>
      </RouterLink>
      <RouterLink v-if="book.groups.length > shown" :to="book.path" class="group-row more">
        <span></span><span>还有 {{ book.groups.length - shown }} 组</span>
      </RouterLink>
    </section>
  </div>
</template>
