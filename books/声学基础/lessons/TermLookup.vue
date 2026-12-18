<script setup>
import { computed, ref, shallowRef } from 'vue'
import { termId } from './Concepts.vue'

const props = defineProps({ book: { type: Object, required: true } })
const query = ref('')
const showAll = ref(false)
const entries = shallowRef(null)
const loading = ref(false)
const failed = ref(false)

async function prepare() {
  if (entries.value || loading.value) return
  loading.value = true
  failed.value = false
  try {
    const pages = await Promise.all(props.book.lessons.map(lesson => lesson.load()))
    entries.value = pages.flatMap(({ terms }, i) => {
      const lesson = props.book.lessons[i]
      return terms.map(([name, unit, meaning]) => ({
        name, unit, meaning, group: lesson.group, title: lesson.title,
        to: { path: props.book.path + '/' + lesson.slug, hash: '#' + termId(name) },
      }))
    })
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}
function select(text) {
  query.value = text
  showAll.value = !text
  prepare()
}
function close() {
  query.value = ''
  showAll.value = false
}
const clean = value => value.toLowerCase().replace(/[\s·]/g, '').replace(/[μµ]/g, 'u')
const results = computed(() => {
  if (!entries.value) return []
  const key = clean(query.value)
  const matches = item => clean(item.name).includes(key) || clean(item.unit).includes(key)
  return entries.value.filter(matches).concat(entries.value.filter(item => !matches(item) && clean(item.meaning).includes(key)))
})
</script>

<template>
  <div class="lookup" @keydown.esc="close">
    <p v-if="book.intro">{{ book.intro }}</p>
    <div class="bar">
      <label for="term-query">术语与单位</label>
      <input id="term-query" v-model="query" type="search" placeholder="输入中文、缩写或单位" autocomplete="off"
        @focus="prepare" @input="showAll = false; prepare()" />
      <button v-for="item in book.keywords" :key="item" @click="select(item)">{{ item }}</button>
      <button class="all" @click="showAll ? close() : select('')">{{ showAll ? '收起' : '全部术语' }}</button>
    </div>
    <div v-if="showAll || query.trim()" class="panel">
      <div class="status" aria-live="polite">
        <span v-if="failed">暂时没能加载词条。<button @click="prepare">重试</button></span>
        <span v-else-if="loading">正在加载词条…</span>
        <span v-else-if="!results.length">没找到这个词，试试简称或单位。</span>
        <span v-else>找到 {{ results.length }} 条 · 点击词条回到讲义</span>
        <button v-if="!showAll" @click="close">清空</button>
      </div>
      <div v-if="entries" class="matches">
        <RouterLink v-for="item in results" :key="item.to.path + item.name" :to="item.to">
          <span><strong>{{ item.name }}</strong><b>{{ item.unit }}</b></span>
          <span>{{ item.meaning }}</span>
          <small>{{ item.group }} · {{ item.title }} →</small>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lookup { margin-top: 1.15rem; }
.lookup > p { font-size: .95rem; margin: 0 0 1rem; }
.bar, .status { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem; }
label { font-weight: bold; color: var(--deep); margin-right: .5rem; }
input,button { font: inherit; background: white; border: 1px solid var(--line); border-radius: .65rem; padding: .45rem .9rem; }
input { flex: 1 1 200px; min-width: 0; }
button { cursor: pointer; color: var(--accent); font-size: .9rem; }
button:hover { background: var(--tint); }
.all { background: var(--deep); color: white; }
.all:hover { background: var(--accent); }
.panel { margin-top: .75rem; background: white; border: 1px solid var(--line); border-radius: .8rem; overflow: hidden; }
.status { justify-content: space-between; font-size: .9rem; padding: .65rem 1rem; background: var(--tint); }
.status button { padding: .15rem .65rem; }
.matches { max-height: 53vh; overflow: auto; }
.matches a { display: grid; gap: .25rem; padding: .85rem 1rem; color: var(--ink); text-decoration: none; line-height: 1.6; }
.matches a + a { border-top: 1px solid var(--line); }
.matches a:hover, .matches a:focus-visible { background: var(--pale,#eff8fa); }
.matches b { font-size: .9rem; font-weight: 500; margin-left: .7rem; color: var(--accent); }
.matches small { color: var(--muted); }
@media (max-width: 600px) {
  label { font-size: .94rem; }
  input { flex-basis: 55%; padding-inline: .55rem; font-size: .92rem; }
  button { padding-inline: .55rem; }
}
</style>
