<script setup>
import { RouterLink } from 'vue-router'
import './review.css'

defineProps({ items: Array, path: String, offline: Boolean })
// 说明文字中用 $…$ 写行内公式，拆开后奇数段是公式。
const pieces = text => text.split('$')
</script>

<template>
  <ol class="review-cards">
    <li v-for="[anchor, kind, name, ask, when, formulas] in items" :key="name">
      <div class="review-name">
        <span :data-kind="kind">{{ kind }}</span>
        <RouterLink v-if="!offline" :to="path + '#' + anchor">{{ name }}</RouterLink>
        <a v-else-if="path !== undefined" :href="path + '#' + anchor">{{ name }}</a>
        <b v-else>{{ name }}</b>
      </div>
      <p class="review-ask"><template v-for="(part, i) in pieces(ask)" :key="i"><MathFormula v-if="i % 2" :tex="part" /><template v-else>{{ part }}</template></template></p>
      <p class="review-when"><b>条件</b><span><template v-for="(part, i) in pieces(when)" :key="i"><MathFormula v-if="i % 2" :tex="part" /><template v-else>{{ part }}</template></template></span></p>
      <div class="review-result">
        <MathFormula v-for="tex in formulas" :key="tex" display :tex="tex" />
      </div>
    </li>
  </ol>
</template>
