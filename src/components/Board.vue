<template>
  <table class="board">
    <tbody>
      <tr v-for="(row, i) in board" :key="i">
        <td v-for="(cell, j) in row" :key="j">
          <Cell
            :x="i"
            :y="j"
            :board="board"
            :visited="visited"
            :minesBoard="minesBoard"
            :flags="flags"
            :gameOver="gameOver"
            @leftClick="$emit('leftClick', i, j)"
            @rightClick="$emit('rightClick', i, j)"
          />
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import Cell from './Cell.vue'

defineProps(['board', 'visited', 'minesBoard', 'flags', 'gameOver'])

defineEmits(['leftClick', 'rightClick'])
</script>
<style scoped>
table.board {
  border-collapse: collapse;
}
</style>
