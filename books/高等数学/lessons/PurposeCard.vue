<script setup>
// 放在定理或公式正上方。ask 写它要解决的问题，正文写它让人能做什么。
defineProps({ ask: { type: String, required: true } })
</script>

<template>
  <aside class="purpose-card">
    <span class="tag">解决什么问题</span>
    <strong>{{ ask }}</strong>
    <p><slot /></p>
  </aside>
</template>

<style scoped>
.purpose-card { margin: 16px 0 10px; padding: 14px 18px; border: 1px solid #bfe0d4; border-radius: 14px; background: #eef8f4; }
.tag { display: block; color: #04715c; font-size: .8rem; font-weight: 700; }
strong { display: block; margin-top: 2px; font-size: 1.05rem; line-height: 1.6; }
.purpose-card p { margin: 4px 0 0; }
.purpose-card + :deep(.theorem) { margin-top: 0; }
@media (max-width: 480px) { .purpose-card { padding: 12px; } }
</style>
