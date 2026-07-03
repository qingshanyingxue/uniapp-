<template>
  <!-- #ifdef H5 || APP-PLUS -->
  <wd-toast />
  <!-- #endif -->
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
