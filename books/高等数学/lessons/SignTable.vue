<script setup>
// 讨论导数符号的表格。首行是 x 的分段，其余每行一个函数，首列是名称。文字中用 $…$ 写公式。
defineProps({ rows: { type: Array, required: true }, caption: { type: String, required: true } })
const pieces = text => text.split('$')
const arrows = { '↗': '上升', '↘': '下降' }
</script>

<template>
  <div class="sign-table" tabindex="0" role="region" :aria-label="caption">
    <table>
      <tbody>
        <tr v-for="(row, r) in rows" :key="r">
          <component :is="c && r ? 'td' : 'th'" v-for="(cell, c) in row" :key="c" :scope="r ? (c ? undefined : 'row') : 'col'"
            :class="{ up: '↗凹'.includes(cell), down: '↘凸'.includes(cell) }">
            <span v-if="arrows[cell]" role="img" :aria-label="arrows[cell]">{{ cell }}</span>
            <template v-for="(part, i) in pieces(cell)" v-else :key="i"><MathFormula v-if="i % 2" :tex="part" /><template v-else>{{ part }}</template></template>
          </component>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.sign-table { overflow-x: auto; margin: 1em 0; }
table { min-width: 100%; border-collapse: collapse; font-size: 15px; }
th, td { padding: 8px 10px; border: 1px solid #ebd7ae; background: #fff; text-align: center; font-weight: 400; white-space: nowrap; }
tr:first-child > *, tr > :first-child { background: #fdf1d8; }
.up { color: #244eb4; font-weight: 700; }
.down { color: #b03923; font-weight: 700; }
@media (max-width: 480px) { th, td { padding: 6px 5px; } table { font-size: 13.5px; } }
</style>
