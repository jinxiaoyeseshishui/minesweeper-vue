<template>
  <td
    class="cell"
    :class="{ open: isOpen }"
    @click="$emit('leftClick', x, y)"
    @contextmenu.prevent="$emit('rightClick', x, y)"
  >
    {{ content }}
  </td>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps(['x', 'y', 'board', 'visited', 'minesBoard', 'flags', 'gameOver'])

const isOpen = computed(
  () =>
    props.visited[props.x][props.y] || (props.gameOver && props.minesBoard[props.x][props.y] === 1),
)

const content = computed(() => {
  if (props.flags[props.x][props.y] && !props.visited[props.x][props.y]) return '🚩'
  if (props.gameOver && props.minesBoard[props.x][props.y] === 1) return '💣'
  if (!props.visited[props.x][props.y]) return ''

  const val = props.board[props.x][props.y]
  return val === 0 ? '' : val
})
</script>
<style scoped>
.cell {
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
}

.cell.open {
  background-color: #eee;
  color: black;
}
</style>
