<template>
  <td
    :id="`cell-${x}-${y}`"
    :class="cellClass"
    :style="cellStyle"
    @click="handleClick"
    @contextmenu.prevent="handleRightClick"
  >
    {{ cellContent }}
  </td>
</template>
<script setup>
import { computed } from 'vue'
import { numColors } from '../composables/useMinesweeper.js'

const props = defineProps({
  x: Number,
  y: Number,
  value: Number,
  isVisited: Boolean,
  hasFlag: Boolean,
})

const emit = defineEmits(['click', 'rightClick'])
const cellClass = computed(() => {
  return props.isVisited ? 'cell open' : 'cell'
})
const cellStyle = computed(() => {
  if (!props.isVisited) return {}
  const color = numColors[props.value]
  return color ? { color } : {}
})
const cellContent = computed(() => {
  if (props.hasFlag && !props.isVisited) {
    return '🚩'
  }
  if (props.isVisited) {
    const value = props.value
    if (value === 0) {
      return ''
    }
    if (value > 0) {
      return value
    }
  }
  return ''
})
function handleClick() {
  emit('click', { x: props.x, y: props.y })
}
function handleRightClick() {
  emit('rightClick', { x: props.x, y: props.y })
}
</script>
<style scoped>
/* 未打开状态 */
td.cell {
  width: 35px;
  height: 35px;
  border: 2px solid #ccc;

  text-align: center;
  vertical-align: middle;
  font-weight: bold;
  cursor: pointer;
  user-select: none;

  background-color: #3300ff;
  color: white;
  transition: background-color 0.2s;
}

/* 打开状态 */
td.cell.open {
  background-color: #eee;
  color: black;
}
</style>
