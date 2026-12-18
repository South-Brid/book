<script setup>
import { computed } from 'vue'
const props = defineProps({ label: { type: String, required: true } })
// “板书例 · 直线的增量” reads as a kind and a name; a label without the dot is all name.
const parts = computed(() => {
  const at = props.label.indexOf(' · ')
  return at < 0 ? { name: props.label } : { kind: props.label.slice(0, at), name: props.label.slice(at + 3) }
})
</script>

<template>
  <div class="lesson-example" :data-kid="label">
    <h3><span v-if="parts.kind" class="kind">{{ parts.kind }}</span>{{ parts.name }}</h3>
    <slot />
    <details>
      <summary :aria-label="label + '的解答'"><span class="when-open title">解答</span><span class="pill"><span class="when-closed">查看解答</span><span class="when-open">收起</span></span></summary>
      <div class="solution-body"><slot name="solution" /></div>
    </details>
  </div>
</template>

<style scoped>
.lesson-example { margin-block: 1.1rem; padding: 1.25rem 1.4rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); scroll-margin-top: 1rem; }
h3 { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .65rem; margin: 0 0 .6rem; font-size: 1.05rem; line-height: 1.5; }
.kind { padding: .1rem .6rem; border-radius: 6px; background: var(--ink); color: #fff; font-size: .75rem; font-weight: 700; white-space: nowrap; }
.lesson-example > details { margin-top: .9rem; }
.lesson-example > details > summary { display: flex; align-items: center; width: fit-content; list-style: none; cursor: pointer; }
.lesson-example > details > summary::-webkit-details-marker { display: none; }
.pill { display: inline-flex; align-items: center; min-height: 40px; padding: 0 1.1rem; border: 1px solid var(--accent); border-radius: 10px; background: var(--surface); color: var(--accent); font-size: .88rem; font-weight: 500; transition: background .15s; }
summary:hover .pill { background: var(--tint); }
.lesson-example > details[open] { min-width: 0; overflow: hidden; border: 1px solid #ebd7ae; border-radius: 12px; background: #fff8ea; color: var(--ink); }
.lesson-example > details[open] > summary { width: auto; justify-content: space-between; padding: .5rem .6rem 0 1.2rem; }
.lesson-example > details[open] .pill { min-height: 32px; border-color: #ebd7ae; background: transparent; color: #8a5a00; }
.solution-body { padding: .5rem 1.2rem 1.1rem; }
.solution-body > :deep(:first-child) { margin-top: 0; }
.solution-body > :deep(:last-child) { margin-bottom: 0; }
.title { color: #8a5a00; font-size: .8rem; font-weight: 700; letter-spacing: .1em; }
.lesson-example > details[open] :deep(figure), .lesson-example > details[open] :deep(.board) { border: 0; background: #fff; border-radius: 8px; }
.lesson-example > details[open] :deep(table) { background: transparent; }
.lesson-example > details:not([open]) .when-open,
.lesson-example > details[open] .when-closed { display: none; }
</style>
