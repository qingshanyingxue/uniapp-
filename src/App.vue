<template>
  <!-- #ifdef H5 || APP-PLUS -->
  <wd-toast />
  <!-- #endif -->
</template>

<script setup>
import { printEnv } from '@/config/env'

onLaunch(() => {
  console.log('App Launch')
  printEnv() // 开发环境下打印环境变量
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
