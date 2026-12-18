<script setup>
import { defineAsyncComponent } from 'vue'
import { groupLessons, totalLength } from '../course'

const props = defineProps({ book: { type: Object, required: true } })
const groups = groupLessons(props.book)
const length = totalLength(props.book)
const Glossary = props.book.glossary && defineAsyncComponent(props.book.glossary)
</script>

<template>
  <header class="subject-head book-head">
    <i aria-hidden="true" lang="en">{{ book.mark }}</i>
    <small>{{ book.format }}</small>
    <h1>{{ book.title }}</h1>
    <p>{{ book.author }} · {{ book.edition }} · {{ book.lessons.length }} 课<template v-if="length"> · {{ length }}</template></p>
  </header>
  <Glossary v-if="Glossary" :book="book" />
  <div class="catalog">
    <nav v-if="groups.length > 1" class="jump" :aria-label="book.title + '的分组'">
      <a v-for="(group, order) in groups" :key="group.name" :href="'#group-' + (order + 1)">
        <span class="ordinal">{{ String(order + 1).padStart(2, '0') }}</span>{{ group.name }}
        <small>{{ group.lessons.length }}</small>
      </a>
    </nav>
    <div>
      <section v-for="(group, order) in groups" :id="'group-' + (order + 1)" :key="group.name" class="lesson-group">
        <h2><span>{{ group.name }}</span><small>{{ group.lessons.length }} 课</small></h2>
        <RouterLink v-if="group.review" :to="group.reviewPath" class="lesson-row review-row">
          <span class="ordinal" aria-hidden="true">∑</span>
          <span><strong>本章汇总</strong><span>公式、含义与适用条件 · 按知识点查阅</span></span>
          <span aria-hidden="true">→</span>
        </RouterLink>
        <RouterLink v-for="lesson in group.lessons" :key="lesson.slug" :to="lesson.path" class="lesson-row">
          <span class="ordinal">{{ String(lesson.index + 1).padStart(2, '0') }}</span>
          <span>
            <strong>{{ lesson.title }}</strong>
            <span><MathFormula v-if="lesson.definition" :tex="lesson.definition" /> {{ lesson.description }}</span>
          </span>
          <span v-if="lesson.duration" class="timecode">{{ lesson.duration }}</span>
        </RouterLink>
      </section>
    </div>
  </div>
</template>
