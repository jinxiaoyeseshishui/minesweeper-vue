<template>
  <div>
    时间: {{ timer }} 秒
    <button @click="$emit('restart')">重新开始</button>
    <button @click="$emit('back')">返回</button>
  </div>
</template>

<script setup>
defineProps(['timer'])
</script>
<style scoped>
button {
  margin: 40px;
  padding: 20px;
  cursor: pointer;
  background-color: #1F4E79;
  color: white;
  border: none;
  font-size: 14px;
}
</style>