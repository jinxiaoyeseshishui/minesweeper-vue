import { ref, onUnmounted } from 'vue'
export const difficultyLevel = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 16, cols: 16, mines: 40 },
  hard: { rows: 16, cols: 30, mines: 99 },
}

export const numColors = {
  1: 'blue',
  2: 'green',
  3: 'red',
  4: 'darkblue',
  5: 'darkred',
  6: 'cyan',
  7: 'black',
  8: 'gray',
}
const dy = [-1, -1, -1, 0, 0, 1, 1, 1]
const dx = [-1, 0, 1, -1, 1, -1, 0, 1]

export function useMinesweeper() {
  const showMenu = ref(true)
  const currentLevel = ref(difficultyLevel.easy)
  const board = ref([])
  const visited = ref([])
  const minesBoard = ref([])
  const flagChessBoard = ref([])
  const timer = ref(0)
  const gameStarted = ref(false)
  const gameOver = ref(false)

  let timerIntercal = null
  let rows = 9,
    cols = 9,
    mines = 10
  function initArray(row, col, defaultValue) {
    const arr = Array(row)
    for (let i = 0; i < row; i++) {
      arr[i] = Array(col).fill(defaultValue)
    }
    return arr
  }
  function initBoard() {
    rows = currentLevel.value.rows
    cols = currentLevel.value.cols
    mines = currentLevel.value.mines
    board.value = initArray(rows, cols, -1)
    visited.value = initArray(rows, cols, false)
    minesBoard.value = initArray(rows, cols, 0)
    flagChessBoard.value = initArray(rows, cols, false)
    gameStarted.value = false
    gameOver.value = false
    timer.value = 0
    if (timerIntercal) {
      clearInterval(timerIntercal)
      timerIntercal = null
    }
  }
  function initMines(mineCount) {
    let count = 0
    while (count < mineCount) {
      const x = Math.floor(Math.random() * rows)
      const y = Math.floor(Math.random() * cols)
      if (minesBoard.value[x][y] !== 1) {
        minesBoard.value[x][y] = 1
        count++
      }
    }
  }
  function countMines(x, y) {
    let count = 0
    for (let i = 0; i < 8; i++) {
      const nx = x + dx[i]
      const ny = y + dy[i]
      if (nx >= 0 && nx < rows && ny >= 0 && ny < cols && minesBoard.value[nx][ny] === 1) {
        count++
      }
    }
    return count
  }
  function dfs(x, y) {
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
    const mineCount = countMines(x, y)
    board.value[x][y] = mineCount
    if (mineCount === 0) {
      for (let i = 0; i < 8; i++) {
        let nx = x + dx[i]
        let ny = y + dy[i]
        if (nx >= 0 && nx < rows && ny >= 0 && ny < cols && !visited.value[nx][ny]) {
          dfs(nx, ny)
        }
      }
    }
  }

  function revealAllMines() {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (minesBoard.value[i][j] === 1) {
          const cell = document.getElementById(`cell-${i}-${j}`)
          if (cell) {
            cell.textContent = '💣'
            cell.classList.add('open')
          }
        }
      }
    }
  }
  function isWin() {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (minesBoard.value[i][j] !== 1 && !visited.value[i][j]) {
          return false
        }
      }
    }
    return true
  }
  function startTimer() {
    if (!gameStarted.value) {
      gameStarted.value = true
      timerIntercal = setInterval(() => {
        timer.value++
      }, 1000)
    }
  }
  function initGame(level) {
    if (typeof level === 'string') {
      showMenu.value = false
      currentLevel.value = difficultyLevel[level]
    }
    initBoard()
    initMines(currentLevel.value.mines)
  }
  function restartGame() {
    initBoard()
    initGame(currentLevel.value.name)
  }
  function backToMenu() {
    showMenu.value = true
    if (timerIntercal) {
      clearInterval(timerIntercal)
      timerIntercal = null
    }
  }
  onUnmounted(() => {
    if (timerIntercal) {
      clearInterval(timerIntercal)
    }
  })
  return {
    //状态
    showMenu,
    currentLevel,
    board,
    visited,
    minesBoard,
    flagChessBoard,
    gameStarted,
    gameOver,
    timer,
    //常量
    rows,
    cols,
    mines,

    //方法
    initArray,
    initBoard,
    initMines,
    countMines,
    dfs,
    revealAllMines,
    isWin,
    startTimer,
    initGame,
    restartGame,
    backToMenu,

    getRows: () => rows,
    getCols: () => cols,
    getMines: () => mines,
    dx,
    dy,
    numColors,
  }
}
