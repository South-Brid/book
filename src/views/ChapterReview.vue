<script setup>
import { nextTick, onMounted, shallowRef } from 'vue'
import ReviewCards from '../components/ReviewCards.vue'
import ReviewTable from '../components/ReviewTable.vue'

const props = defineProps({ book: Object, group: Object })
const review = shallowRef(null)

onMounted(async () => {
  review.value = await props.group.review()
  await nextTick()
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
})
</script>

<template>
  <div class="catalog chapter-review">
    <nav class="jump" aria-label="本章汇总目录">
      <a v-for="lesson in group.lessons" :key="lesson.slug" :href="'#' + lesson.slug">
        <span class="ordinal">{{ String(lesson.index + 1).padStart(2, '0') }}</span>{{ lesson.title }}
      </a>
    </nav>
    <div>
      <header class="reader-title">
        <div class="eyebrow">{{ book.title }} · 本章汇总</div>
        <h1>{{ group.name }}</h1>
        <p>每条先写它解决什么问题，再写条件，底色框里是结论。点击名称回到讲义。</p>
      </header>
      <template v-if="review">
        <section v-for="lesson in group.lessons" :id="lesson.slug" :key="lesson.slug">
          <h2><RouterLink :to="lesson.path">{{ lesson.number }} · {{ lesson.title }}</RouterLink></h2>
          <ReviewCards :items="review.core[lesson.slug]" :path="lesson.path" />
          <details class="review-more">
            <summary>更多细节与易错点</summary>
            <ReviewTable v-for="table in review.default[lesson.slug]" :key="table.title" :table="table" :path="lesson.path" />
          </details>
        </section>
      </template>
      <p v-else>正在加载本章汇总…</p>
    </div>
  </div>
</template>

<style scoped>
.chapter-review section{scroll-margin-top:12px;padding-top:16px}
.chapter-review h2{font:600 24px/1.45 var(--serif);margin:0 0 12px}
.chapter-review h2 a{color:var(--ink);text-decoration:none}
.chapter-review h2 a:hover{color:var(--accent)}
.chapter-review .reader-title{padding:0}
</style>
