<template>
  <Menu v-if="showMenu" @start="initGame" />

  <div v-else class="gameInterface">
    <ControlPanel :timer="timer" @restart="restartGame" @back="backToMenu" />

    <Board
      :board="board"
      :visited="visited"
      :minesBoard="minesBoard"
      :flags="flags"
      :gameOver="gameOver"
      @leftClick="clickCell"
      @rightClick="rightClick"
    />
  </div>
</template>

<script setup>
import { useMinesweeper } from './composables/useMinesweeper'
import Menu from './components/Menu.vue'
import Board from './components/Board.vue'
import ControlPanel from './components/ControlPanel.vue'

const {
  showMenu,
  board,
  visited,
  minesBoard,
  flags,
  timer,
  gameOver,
  initGame,
  restartGame,
  backToMenu,
  clickCell,
  rightClick,
  rows,
  cols,
} = useMinesweeper()
</script>
