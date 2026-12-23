<script setup>
import { nextTick, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { groupLessons, ordinal } from '../course'
const content = ref(null)
const page = shallowRef(null)
const groups = ref([])
const current = ref('')
const expanded = ref(false)
const toggle = ref(null)
let sections = []
let observer
function trackSection() {
  if (!sections.length) return
  const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const threshold = Math.max(92, toggle.value.getBoundingClientRect().bottom + 12)
  const section = atEnd ? sections.at(-1) : sections.findLast(el => el.getBoundingClientRect().top <= threshold)
  current.value = (section || sections[0]).id
}
function closeOutline() {
  if (expanded.value) {
    expanded.value = false
    toggle.value?.focus({ preventScroll: true })
  }
}
// A heading such as “定义 2 · 增量” puts its kind before the dot; the outline shows that as a tag.
const kind = /^(定义|定理|准则|推论|例|第[一二]类)/
function heading(section) {
  if (section.dataset.title) return { tag: section.dataset.tag, parts: [{ text: section.dataset.title }] }
  const parts = Array.from(section.querySelector('h2').childNodes, node => ({
    tex: node.querySelector?.('annotation[encoding="application/x-tex"]')?.textContent,
    text: node.textContent,
  }))
  const [lead, ...rest] = parts[0].tex ? [] : parts[0].text.split(' · ')
  if (!rest.length || !(lead === section.dataset.group || kind.test(lead))) return { parts }
  parts[0] = { text: rest.join(' · ') }
  return { tag: kind.test(lead) ? lead : undefined, parts }
}
// A lesson's page is fetched when it is opened, so the outline is read once it has rendered.
onMounted(async () => {
  page.value = await lesson.load()
  await nextTick()
  if (!content.value) return
  sections = Array.from(content.value.querySelectorAll('article > section[id]'))
  const outline = []
  for (const section of sections) {
    const name = section.dataset.group || ''
    if (outline.at(-1)?.name !== name) {
      outline.push({ name, items: [] })
      if (name) section.dataset.groupStart = ordinal(outline.length)
    }
    outline.at(-1).items.push({
      id: section.id, ...heading(section),
      // Several examples that share one bare label, such as “板书题”, tell the reader nothing apart.
      kids: Array.from(section.querySelectorAll('[data-kid]'), (el, index) => {
        el.id ||= section.id + '-' + (index + 1)
        return { id: el.id, text: el.dataset.kid }
      }).filter((kid, _, all) => all.filter(other => other.text === kid.text).length === 1),
    })
  }
  groups.value = outline
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  trackSection()
  window.addEventListener('scroll', trackSection, { passive: true })
  observer = new ResizeObserver(trackSection)
  sections.forEach(el => observer.observe(el))
})
onUnmounted(() => {
  window.removeEventListener('scroll', trackSection)
  observer?.disconnect()
})
const props = defineProps({ book: { type: Object, required: true }, index: { type: Number, required: true } })
const lesson = props.book.lessons[props.index]
const chapter = groupLessons(props.book).find(group => group.lessons.some(item => item.index === props.index))
const previous = props.book.lessons[props.index - 1]
const next = props.book.lessons[props.index + 1]
</script>
<template>
  <div class="reader-grid">
    <nav class="outline" aria-label="本课鸟瞰图" @keydown.esc="closeOutline">
      <strong class="outline-label">本课鸟瞰图</strong>
      <button ref="toggle" type="button" class="outline-toggle" aria-controls="outline-links"
        :aria-expanded="expanded" @click="expanded = !expanded">
        本课鸟瞰图 <span>{{ expanded ? '收起' : '展开' }}</span>
      </button>
      <div id="outline-links" :class="{ expanded, chips: book.outline === 'chips' }">
        <div v-for="(group, order) in groups" :key="order" class="outline-group">
          <h2 v-if="group.name"><span>{{ ordinal(order + 1) }}</span>{{ group.name }}</h2>
          <div :class="{ branch: group.name }">
            <template v-for="item in group.items" :key="item.id">
              <a :href="'#' + item.id" :aria-current="item.id === current ? 'location' : undefined" @click="closeOutline">
                <small v-if="item.tag">{{ item.tag }}</small>
                <span><template v-for="(part, n) in item.parts" :key="n"><MathFormula v-if="part.tex" :tex="part.tex" /><template v-else>{{ part.text }}</template></template></span>
              </a>
              <div v-if="item.id === current && item.kids.length" class="kids">
                <a v-for="kid in item.kids" :key="kid.id" :href="'#' + kid.id" @click="closeOutline">{{ kid.text }}</a>
              </div>
            </template>
          </div>
        </div>
      </div>
    </nav>
    <div ref="content" class="reader-content">
      <header class="reader-title">
        <div class="eyebrow">{{ lesson.group }} · {{ lesson.number }}
          <RouterLink v-if="chapter.review" class="review-link" :to="chapter.reviewPath + '#' + lesson.slug">本章汇总</RouterLink>
          <RouterLink v-if="book.glossary" class="review-link" :to="book.path">查术语与单位</RouterLink>
        </div>
        <h1>{{ lesson.title }}</h1>
        <p>{{ book.author }} · {{ book.edition }} <a v-if="lesson.source" class="tc" :href="lesson.source">原课 {{ lesson.duration }}</a></p>
      </header>
      <component :is="page.default" v-if="page" v-bind="page.props" />
      <footer v-if="previous || next" class="paging">
        <RouterLink v-if="previous" :to="book.path + '/' + previous.slug"><small>‹ 上一课</small>{{ previous.title }}</RouterLink>
        <RouterLink v-if="next" class="next" :to="book.path + '/' + next.slug"><small>下一课 ›</small>{{ next.title }}</RouterLink>
      </footer>
    </div>
  </div>
</template>
