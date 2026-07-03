<template>
  <!-- 全局 Toast，所有页面共享 -->
  <wd-toast />
</template>

<script setup>
onLaunch(() => {
  console.log('App Launch')
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style>
/* 每个页面公共css */
</style>
