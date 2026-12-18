<script>
export const termId = name => 'term-' + name.replace(/\s/g, '-')
</script>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <dl class="concepts" aria-label="概念、常用单位和含义">
    <div v-for="[name, unit, meaning] in items" :key="name" :id="termId(name)"
      :class="{ highlighted: route.hash === '#' + termId(name) }">
      <dt><strong>{{ name }}</strong><span>{{ unit }}</span></dt>
      <dd>{{ meaning }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.concepts { background: white; border: 1px solid var(--line); margin: 1rem 0; border-radius: 12px; }
.concepts > div { display: grid; grid-template-columns: minmax(125px, 26%) 1fr; gap: .3rem 1.15rem; align-items: center; padding: .85rem 1.1rem; scroll-margin-top: 80px; }
.concepts > div + div { border-top: 1px solid var(--line); }
.concepts .highlighted { background: var(--tint); outline: 2px solid var(--accent); border-radius: 10px; }
.concepts dt { color: var(--deep); line-height: 1.5; overflow-wrap: anywhere; }
.concepts dt span { display: block; color: var(--accent); font-size: .85rem; margin-top: .16rem; }
.concepts dd { margin: 0; line-height: 1.7; font-size: .96rem; }
@media (max-width: 640px) {
  .concepts > div { grid-template-columns: 1fr; padding: .8rem .9rem; }
  .concepts dt { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 .7rem; }
}
</style>
