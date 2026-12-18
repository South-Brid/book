<script setup>
import { RouterLink } from 'vue-router'
import './review.css'
defineProps({ table: Object, path: String, offline: Boolean })
</script>

<template>
  <table class="review-table">
    <caption>{{ table.title }}</caption>
    <thead><tr><th scope="col">知识点</th><th scope="col">公式与记号</th><th scope="col">含义与适用条件</th></tr></thead>
    <tbody>
      <tr v-for="[anchor, label, formulas, meaning] in table.rows" :key="label">
        <th scope="row">
          <RouterLink v-if="!offline" :to="path + '#' + anchor">{{ label }}</RouterLink>
          <a v-else-if="path !== undefined" :href="path + '#' + anchor">{{ label }}</a>
          <template v-else>{{ label }}</template>
        </th>
        <td class="review-math">
          <MathFormula v-for="tex in [formulas].flat()" :key="tex" :tex="tex" />
        </td>
        <td>{{ meaning }}</td>
      </tr>
    </tbody>
  </table>
</template>
