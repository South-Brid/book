<script setup>
import { books, palette } from '../course'

const lessonCount = books.reduce((total, book) => total + book.lessons.length, 0)
</script>

<template>
  <div class="home-title">
    <h1>选一本，接着学。</h1>
    <p>{{ books.length }} 本 · {{ lessonCount }} 课</p>
  </div>
  <div class="shelf">
    <RouterLink v-for="book in books" :key="book.path" :to="book.path" class="subject" :style="palette(book)">
      <div class="subject-head">
        <i aria-hidden="true" lang="en">{{ book.mark }}</i>
        <h2>{{ book.title }}</h2>
      </div>
      <p class="cover-intro">
        {{ book.coverIntro }}
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 10h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </p>
    </RouterLink>
  </div>
</template>
