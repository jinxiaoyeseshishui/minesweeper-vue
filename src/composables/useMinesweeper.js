import { ref, onUnmounted } from 'vue'

export function useMinesweeper() {
  const difficultyLevel = {
    easy: { rows: 9, cols: 9, mines: 10 },
    medium: { rows: 16, cols: 16, mines: 40 },
    hard: { rows: 16, cols: 30, mines: 99 },
  }

  const dx = [-1, -1, -1, 0, 0, 1, 1, 1]
  const dy = [-1, 0, 1, -1, 1, -1, 0, 1]

  const showMenu = ref(true)
  const currentLevel = ref(difficultyLevel.easy)

  const board = ref([])
  const visited = ref([])
  const minesBoard = ref([])
  const flags = ref([])

  const timer = ref(0)
  const gameStarted = ref(false)
  const gameOver = ref(false)

  let timerInterval = null

  function createArray(rows, cols, value) {
    return Array.from({ length: rows }, () => Array(cols).fill(value))
  }

  function initBoard() {
    const rows = currentLevel.value.rows
    const cols = currentLevel.value.cols

    board.value = createArray(rows, cols, -1)
    visited.value = createArray(rows, cols, false)
    minesBoard.value = createArray(rows, cols, 0)
    flags.value = createArray(rows, cols, false)

    timer.value = 0
    gameStarted.value = false
    gameOver.value = false

    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  function initMines() {
    const rows = currentLevel.value.rows
    const cols = currentLevel.value.cols
    const mines = currentLevel.value.mines

    let count = 0
    while (count < mines) {
      const x = Math.floor(Math.random() * rows)
      const y = Math.floor(Math.random() * cols)

      if (minesBoard.value[x][y] !== 1) {
        minesBoard.value[x][y] = 1
        count++
      }
    }
  }

  function initGame(level) {
    currentLevel.value = difficultyLevel[level]
    showMenu.value = false
    initBoard()
    initMines()
  }

  function restartGame() {
    initBoard()
    initMines()
  }

  function backToMenu() {
    showMenu.value = true
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  function startTimer() {
    if (!gameStarted.value) {
      gameStarted.value = true
      timerInterval = setInterval(() => {
        timer.value++
      }, 1000)
    }
  }

  function countMines(x, y) {
    let count = 0
    const rows = currentLevel.value.rows
    const cols = currentLevel.value.cols

    for (let i = 0; i < 8; i++) {
      const nx = x + dx[i]
      const ny = y + dy[i]

      if (
        nx >= 0 &&
        nx < rows &&
        ny >= 0 &&
        ny < cols &&
        minesBoard.value[nx][ny] === 1
      ) {
        count++
      }
    }

    return count
  }

  function dfs(x, y) {
    const rows = currentLevel.value.rows
    const cols = currentLevel.value.cols

    if (
      x < 0 ||
      x >= rows ||
      y < 0 ||
      y >= cols ||
      visited.value[x][y] ||
      minesBoard.value[x][y] === 1
    ) {
      return
    }

    visited.value[x][y] = true

    const count = countMines(x, y)
    board.value[x][y] = count

    if (count === 0) {
      for (let i = 0; i < 8; i++) {
        dfs(x + dx[i], y + dy[i])
      }
    }
  }

  function clickCell(x, y) {
    if (
      gameOver.value ||
      flags.value[x][y] ||
      visited.value[x][y]
    ) {
      return
    }

    startTimer()

    if (minesBoard.value[x][y] === 1) {
      gameOver.value = true
      clearInterval(timerInterval)
      timerInterval = null
      setTimeout(() => alert('游戏结束！'), 10)
      return
    }

    dfs(x, y)

    if (isWin()) {
      gameOver.value = true
      clearInterval(timerInterval)
      timerInterval = null
      setTimeout(() => alert('恭喜你，赢了！'), 10)
    }
  }

  function rightClick(x, y) {
    if (gameOver.value || visited.value[x][y]) return
    flags.value[x][y] = !flags.value[x][y]
  }

  function isWin() {
    const rows = currentLevel.value.rows
    const cols = currentLevel.value.cols

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (minesBoard.value[i][j] !== 1 && !visited.value[i][j]) {
          return false
        }
      }
    }

    return true
  }

  onUnmounted(() => {
    if (timerInterval) clearInterval(timerInterval)
  })

  return {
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
  }
}