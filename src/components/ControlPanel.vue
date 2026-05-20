<template>
  <div class="control-panel">
    <div>
      时间:<span>{{ timer }}</span
      >秒
    </div>
    <button @click="handleRestart">重新开始</button>
    <button @click="handleBackMenu">返回难度选择</button>
  </div>
</template>

<script setup>
const props = defineProps({
  timer: {
    type: Number,
    default: 0,
  },
})
const emit = defineEmits(['restart', 'backToMenu'])

function handleRestart() {
  emit('restart')
}
function handleBackMenu() {
  emit('backToMenu')
}
</script>
<style scoped>
.control-panel {
  display: flex;
  gap: 20px;
  align-items: center;
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: bold;
}

.control-panel button {
  margin: 0;
  padding: 8px 16px;
  font-size: 14px;
}
</style>
