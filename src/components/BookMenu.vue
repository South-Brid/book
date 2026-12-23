<script setup>
import { groupLessons } from '../course'

const props = defineProps({ book: { type: Object, required: true }, lesson: Object })
const groups = groupLessons(props.book)

function showCurrent({ newState, currentTarget }) {
  if (newState !== 'open') return
  const list = currentTarget.querySelector('.chapters')
  const active = list.querySelector('[aria-current="page"]')
  if (active) list.scrollTop = active.offsetTop - (list.clientHeight - active.offsetHeight) / 2
}

function closeOnLink(event) {
  if (event.target.closest('a')) event.currentTarget.hidePopover()
}
</script>

<template>
  <button class="switcher" type="button" popovertarget="book-menu">
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
      <path d="M2 4h1m4 0h11M2 10h1m4 0h11M2 16h1m4 0h11" />
    </svg>
    全书目录
    <span>{{ book.title }} · {{ lesson?.number || '本章汇总' }}</span>
  </button>
  <nav id="book-menu" popover="auto" :aria-label="book.title + '全书目录'" @toggle="showCurrent" @click="closeOnLink">
    <header>
      <strong>{{ book.title }}</strong>
      <RouterLink :to="book.path">课程首页 →</RouterLink>
    </header>
    <div class="chapters">
      <section v-for="group in groups" :key="group.lessons[0].slug">
        <div class="chapter">
          <h2>{{ group.name }}</h2>
          <RouterLink v-if="group.review" :to="group.reviewPath">本章汇总</RouterLink>
        </div>
        <RouterLink v-for="item in group.lessons" :key="item.slug" class="lesson" :to="item.path">
          <span class="ordinal">{{ String(item.index + 1).padStart(2, '0') }}</span>
          {{ item.title }}
        </RouterLink>
      </section>
    </div>
  </nav>
</template>

<style scoped>
.switcher {
  display: flex; align-items: center; gap: 9px; min-height: 42px; padding: 0 13px;
  background: var(--surface); border: 1px solid var(--line); border-radius: 10px;
  font: inherit; font-size: 15px; font-weight: 600; color: var(--deep); cursor: pointer;
}
.switcher span {
  padding-left: 12px; margin-left: 3px; border-left: 1px solid var(--line);
  color: var(--muted); font-size: 14px; font-weight: 400;
}
.switcher:hover, .switcher:has(+ :popover-open) { background: var(--tint); border-color: var(--accent); }
#book-menu {
  position: fixed; inset: calc(var(--bar-height) + 8px) auto auto max(72px, (100% - 1160px) / 2 + 40px);
  margin: 0; padding: 0; width: min(390px, 100% - 28px); color: var(--ink);
  background: var(--surface); border: 1px solid var(--line); border-radius: 14px;
  box-shadow: 0 16px 48px -12px #141a2b42;
}
header, .chapter { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
header { padding: 10px 18px; border-bottom: 1px solid var(--line); }
.chapters {
  position: relative; max-height: min(66dvh, 100dvh - var(--bar-height) - 84px);
  overflow: auto; overscroll-behavior: contain; padding: 4px 8px 10px;
}
section + section { margin-top: 6px; border-top: 1px solid var(--line); }
.chapter { padding: 6px 10px 2px; min-height: 40px; }
h2 { margin: 0; color: var(--muted); font-size: 13px; }
a { border-radius: 8px; text-decoration: none; }
header a, .chapter a { flex: none; padding: 4px 6px; font-size: 13px; }
.lesson {
  display: flex; align-items: baseline; gap: 12px; padding: 10px; color: var(--ink);
  font-size: 15px; line-height: 1.55; overflow-wrap: anywhere;
}
.ordinal { flex: none; white-space: nowrap; }
a:hover { background: var(--panel); }
a[aria-current] { color: var(--accent); background: var(--tint); font-weight: 700; }
@media (max-width: 700px) {
  #book-menu { left: 54px; }
}
@media (max-width: 560px) {
  .switcher { padding: 0 9px; gap: 6px; font-size: 14px; }
  .switcher span { display: none; }
  #book-menu { left: 14px; }
}
</style>
