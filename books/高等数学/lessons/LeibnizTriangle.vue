<script setup>
import { computed, ref } from 'vue'

const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]
const selected = ref({ n: 3, k: 1 })
const edge = computed(() => selected.value.k === 0 || selected.value.k === selected.value.n)

function isSource(row, column) {
  const { n, k } = selected.value
  return !edge.value && row === n - 1 && (column === k - 1 || column === k)
}

const coefficient = computed(() => {
  const { n, k } = selected.value
  const sum = edge.value ? '' : `${rows[n - 1][k - 1]}+${rows[n - 1][k]}=`
  return `C_{${n}}^{${k}}=${sum}${rows[n][k]}`
})

const term = computed(() => {
  const { n, k } = selected.value
  const factor = rows[n][k] === 1 ? '' : rows[n][k]
  const simplified = `${factor}u${"'".repeat(n - k)}v${"'".repeat(k)}`
  return `C_{${n}}^{${k}}u^{(${n - k})}v^{(${k})}=${simplified}`
})
</script>

<template>
  <figure class="leibniz-triangle">
    <div class="triangle" role="group" aria-label="选择杨辉三角中的系数">
      <div v-for="(row, n) in rows" :key="n" class="row">
        <MathFormula :tex="'n=' + n" />
        <div class="cells">
          <button v-for="(value, k) in row" :key="k" type="button"
            :class="{ source: isSource(n, k) }"
            :aria-pressed="selected.n === n && selected.k === k"
            :aria-label="`第${n}行第${k + 1}项，系数${value}${isSource(n, k) ? '，上方加数' : ''}`"
            @click="selected = { n, k }">
            <MathFormula :tex="String(value)" />
          </button>
        </div>
      </div>
    </div>
    <div class="result" aria-live="polite" aria-atomic="true">
      <div>{{ edge ? '边界系数' : '上方相加' }} <MathFormula :tex="coefficient" /></div>
      <div>对应项 <MathFormula :tex="term" /></div>
    </div>
    <figcaption>
      <strong>补充图解 · 杨辉三角</strong>　按乘积的求导阶数 <MathFormula tex="n" /> 从上往下看。每行从左到右，<MathFormula tex="v" /> 的求导阶数 <MathFormula tex="k" /> 从 <MathFormula tex="0" /> 增至 <MathFormula tex="n" />。选一个系数，实心框标出所选项，虚线框标出它上方的两个加数。边界上的系数恒为 <MathFormula tex="1" />。
    </figcaption>
  </figure>
</template>

<style scoped>
.leibniz-triangle {
  width: min(100%, 430px);
  margin: 1em auto;
  padding: 14px;
  background: var(--surface);
  border-radius: 12px;
}
.triangle { max-width: 310px; margin: auto; }
.row { display: grid; grid-template-columns: 48px 1fr; align-items: center; color: var(--muted); }
.row + .row { margin-top: 8px; }
.cells { display: flex; justify-content: center; gap: 8px; }
button {
  width: min(48px, calc((100% - 24px) / 4));
  min-height: 40px;
  padding: 0;
  border: 1px solid var(--axis);
  border-radius: 10px;
  color: var(--ink);
  background: var(--surface);
  font: inherit;
  font-size: 18px;
  cursor: pointer;
}
button:hover { background: var(--tint); }
button.source { border: 2px dashed #087268; color: #065a52; background: #e8f7f3; }
button[aria-pressed="true"] { color: white; background: var(--accent); border: 3px solid var(--accent); }
.result { margin: 14px 0 8px; padding: 8px; border-radius: 8px; background: var(--tint); text-align: center; }
.result > div { display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 0 10px; }
figcaption { font-size: 14px; line-height: 1.65; color: var(--muted); }
</style>
