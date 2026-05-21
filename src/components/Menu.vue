<template>
  <div id="menu">
    <h1>扫雷游戏</h1>
    <button @click="$emit('start', 'easy')">初级</button>
    <button @click="$emit('start', 'medium')">中级</button>
    <button @click="$emit('start', 'hard')">高级</button>
  </div>
</template>
<style scoped>
:global(body) {
  margin: 0;
  font-family: sans-serif;
  background-color: #f5f5f5;
}

.gameInterface {
  display: flex;
  flex-direction: column;
  align-items: center;
}

button {
  margin: 40px;
  padding: 20px;
  cursor: pointer;
  background-color: #1f4e79;
  color: white;
  border: none;
  font-size: 14px;
}
</style>
