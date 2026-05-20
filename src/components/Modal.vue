<template>
  <Teleport to="body">
    <div v-if="visible" class="modal-overlay">
      <div class="modal-content" :class="result">
        <div class="modal-icon">{{ result === 'win' ? '🎉' : '💣' }}</div>
        <h2>{{ result === 'win' ? '恭喜你，赢了！' : '游戏结束！' }}</h2>
        <div class="modal-time" v-if="timeSpent > 0">用时：{{ timeSpent }} 秒</div>
        <button @click="handleConfirm">确定</button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  result: {
    type: String,
    default: null  // 'win' 或 'lose'
  },
  timeSpent: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['confirm'])

function handleConfirm() {
  emit('confirm')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 30px 40px;
  border-radius: 12px;
  text-align: center;
  min-width: 250px;
}

.modal-content.win {
  border-top: 4px solid green;
}

.modal-content.lose {
  border-top: 4px solid red;
}

.modal-icon {
  font-size: 48px;
  margin-bottom: 10px;
}

.modal-time {
  margin: 15px 0;
  font-weight: bold;
  color: #1F4E79;
}

.modal-content button {
  margin-top: 15px;
  padding: 8px 24px;
  background-color: #1F4E79;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>