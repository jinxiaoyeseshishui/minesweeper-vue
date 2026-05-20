<template>
  <div>
    <!-- 难度选择菜单 -->
    <div id="menu" v-if="showMenu">
      <h1>扫雷游戏</h1>
      <div class="control">
        <button @click="initGame('easy')">初级难度</button><br />
        <button @click="initGame('medium')">中级难度</button><br />
        <button @click="initGame('hard')">高级难度</button><br />
      </div>
    </div>

    <!-- 游戏主界面 -->
    <div class="gameInterface" v-else>
      <!-- 控制面板 -->
      <ControlPanel 
        :timer="timer"
        @restart="restartGame"
        @backToMenu="backToMenu"
      />

      <!-- 棋盘 -->
      <Board 
        :rows="rows"
        :cols="cols"
        :board="board"
        :visited="visited"
        :flagBoard="flagChessBoard"
        @cellClick="handleCellClick"
        @cellRightClick="handleCellRightClick"
      />
    </div>

    <!-- 结果弹窗 -->
    <Modal 
      :visible="modalVisible"
      :result="modalResult"
      :timeSpent="timer"
      @confirm="handleModalConfirm"
    />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import Board from './components/Board.vue'
import ControlPanel from './components/ControlPanel.vue'
import Modal from './components/Modal.vue'
import { useMinesweeper } from './composables/useMinesweeper.js'

// 使用游戏 Hook
const {
  showMenu,
  board,
  visited,
  minesBoard,
  flagChessBoard,
  timer,
  gameStarted,
  gameOver,
  initGame,
  restartGame,
  backToMenu,
  startTimer,
  dfs,
  isWin,
  revealAllMines,
  getRows,
  getCols,
  getMines
} = useMinesweeper()

// 局部响应式数据
const rows = ref(9)
const cols = ref(9)
const modalVisible = ref(false)
const modalResult = ref(null)

let timerInterval = null

// 更新行列值（从 Hook 中获取）
function updateDimensions() {
  rows.value = getRows()
  cols.value = getCols()
}

// 点击格子
function handleCellClick({ x, y }) {
  if (gameOver.value || flagChessBoard.value[x][y] || visited.value[x][y]) return

  startTimer()

  if (minesBoard.value[x][y] === 1) {
    gameOver.value = true
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
    revealAllMines()
    modalResult.value = 'lose'
    modalVisible.value = true
    return
  } else {
    dfs(x, y)
    // 更新所有已翻开格子的显示
    for (let i = 0; i < rows.value; i++) {
      for (let j = 0; j < cols.value; j++) {
        if (visited.value[i][j]) {
          const cell = document.getElementById(`cell-${i}-${j}`)
          if (cell && !cell.classList.contains('open')) {
            cell.classList.add('open')
            const val = board.value[i][j]
            cell.textContent = val === 0 ? '' : val
            if (val > 0) {
              const numColors = {
                1: 'blue', 2: 'green', 3: 'red', 4: 'darkblue',
                5: 'darkred', 6: 'cyan', 7: 'black', 8: 'gray'
              }
              cell.style.color = numColors[val]
            }
          }
        }
      }
    }
    if (isWin()) {
      gameOver.value = true
      if (timerInterval) {
        clearInterval(timerInterval)
        timerInterval = null
      }
      modalResult.value = 'win'
      modalVisible.value = true
      return
    }
  }
}

// 右键插旗
function handleCellRightClick({ x, y }) {
  if (gameOver.value || visited.value[x][y]) return
  flagChessBoard.value[x][y] = !flagChessBoard.value[x][y]
  const cell = document.getElementById(`cell-${x}-${y}`)
  if (cell) {
    cell.textContent = flagChessBoard.value[x][y] ? '🚩' : ''
  }
}

// 弹窗确认
function handleModalConfirm() {
  modalVisible.value = false
  modalResult.value = null
}

// 监听游戏开始计时
function startGameTimer() {
  if (!gameStarted.value && !gameOver.value) {
    timerInterval = setInterval(() => {
      if (!gameOver.value) {
        timer.value++
      }
    }, 1000)
  }
}

// 覆盖 startTimer 逻辑
const originalStartTimer = startTimer
const newStartTimer = () => {
  if (!gameStarted.value && !gameOver.value) {
    gameStarted.value = true
    timerInterval = setInterval(() => {
      if (!gameOver.value) {
        timer.value++
      }
    }, 1000)
  }
}

// 包装 initGame 以更新维度
const wrappedInitGame = (level) => {
  initGame(level)
  updateDimensions()
}

// 包装 restartGame
const wrappedRestartGame = () => {
  restartGame()
  updateDimensions()
  modalVisible.value = false
  modalResult.value = null
}

// 包装 backToMenu
const wrappedBackToMenu = () => {
  backToMenu()
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})
</script>

<style>
body {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  margin: 0;
  font-family: sans-serif;
  background-color: #f5f5f5;
}

h1 {
  text-align: center;
  color: #1F4E79;
  font-size: 20px;
}

.gameInterface {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  flex-grow: 1;
}

.control {
  text-align: center;
  margin-bottom: 20px;
}

button {
  margin: 40px;
  padding: 20px;
  cursor: pointer;
  background-color: #1F4E79;
  color: white;
  border: none;
  font-size: 14px;
}

#menu {
  display: block;
}
</style>