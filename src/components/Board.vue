<template>
  <table class="board">
    <tbody>
      <tr v-for="i in rows" :key="i">
        <Cell
          v-for="j in cols"
          :key="`${i}${j}`"
          :x="i - 1"
          :y="j - 1"
          :value="getBoardValue(i - 1, j - 1)"
          :isVisited="getVisited(i - 1, j - 1)"
          :hasFlag="getFlag(i - 1, j - 1)"
          @click="handleCellClick"
          @rightClick="handleCellRightClick"
        />
      </tr>
    </tbody>
  </table>
</template>
<script setup>
import Cell from './Cell.vue'

const props = defineProps({
  rows: {
    type: Number,
    required: true,
  },
  cols: {
    type: Number,
    required: true,
  },
  board: {
    type: Array,
    required: true,
  },
  visited: {
    type: Array,
    required: true,
  },
  flagBoard: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['cellClick', 'cellRightClick'])

function getBoardValue(x, y) {
  return props.board[x]?.[y] ?? -1
}
function getVisited(x, y) {
  return props.visited[x]?.[y] ?? false
}
function getFlag(x, y) {
  return props.flagBoard[x]?.[y] ?? false
}
function handleCellClick({ x, y }) {
  emit('cellClick', { x, y })
}
function handleCellRightClick({ x, y }) {
  emit('cellRightClick', { x, y })
}
</script>
<style scoped>
table.board {
  border-collapse: collapse;
}
</style>
