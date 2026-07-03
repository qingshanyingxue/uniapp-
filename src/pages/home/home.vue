<template>
  <view class="container">
    <!-- 顶部搜索栏 -->
    <view class="header">
      <wd-search placeholder="搜索内容" @search="onSearch" />
    </view>

    <!-- 轮播图 -->
    <swiper class="banner" indicator-dots autoplay circular>
      <swiper-item v-for="item in banners" :key="item.id">
        <view class="banner-item" :style="{ background: item.color }">
          <text class="banner-text">{{ item.title }}</text>
        </view>
      </swiper-item>
    </swiper>

    <!-- 功能入口 -->
    <view class="grid-menu">
      <view class="grid-item" v-for="menu in menus" :key="menu.name" @click="handleMenuClick(menu)">
        <view class="grid-icon" :style="{ background: menu.color }">{{ menu.icon }}</view>
        <text class="grid-label">{{ menu.name }}</text>
      </view>
    </view>

    <!-- 列表 -->
    <view class="section">
      <text class="section-title">推荐内容</text>
      <view class="list">
        <view class="list-item" v-for="item in listData" :key="item.id" @click="goDetail(item.id)">
          <view class="list-info">
            <text class="list-title">{{ item.title }}</text>
            <text class="list-desc">{{ item.desc }}</text>
          </view>
          <wd-icon name="arrow-right" size="16px" color="#999" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { navigateTo, showToast } from '@/utils/index'

const banners = ref([
  { id: 1, title: '欢迎使用 UniApp', color: 'linear-gradient(135deg, #667eea, #764ba2)' },
  { id: 2, title: 'Vue3 + Setup 语法', color: 'linear-gradient(135deg, #f093fb, #f5576c)' },
  { id: 3, title: 'wot-design-uni 组件库', color: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
])

const menus = ref([
  { name: '扫一扫', icon: '📷', color: '#4facfe' },
  { name: '付款码', icon: '💳', color: '#f5576c' },
  { name: '卡包', icon: '🎫', color: '#667eea' },
  { name: '更多', icon: '⋯', color: '#43e97b' },
])

const listData = ref([
  { id: 1, title: 'UniApp 跨端开发', desc: '一套代码，多端运行' },
  { id: 2, title: 'Composition API', desc: 'Vue3 setup 语法糖' },
  { id: 3, title: 'wot-design-uni', desc: '高质量 UI 组件库' },
  { id: 4, title: '工具方法封装', desc: 'request/navigate/storage 等' },
])

const onSearch = (val) => {
  showToast(`搜索：${val}`)
}

const handleMenuClick = (menu) => {
  showToast(`点击了：${menu.name}`)
}

const goDetail = (id) => {
  navigateTo(`/pages/index/index?id=${id}`)
}
</script>

<style lang="scss" scoped>
.container {
  padding-bottom: 20rpx;
}

.header {
  padding: 20rpx 24rpx;
}

.banner {
  height: 320rpx;
  margin: 0 24rpx;
  border-radius: 16rpx;
  overflow: hidden;

  .banner-item {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16rpx;
  }

  .banner-text {
    color: #fff;
    font-size: 36rpx;
    font-weight: bold;
  }
}

.grid-menu {
  display: flex;
  flex-wrap: wrap;
  padding: 30rpx 24rpx;

  .grid-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12rpx;
  }

  .grid-icon {
    width: 90rpx;
    height: 90rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36rpx;
  }

  .grid-label {
    font-size: 24rpx;
    color: #333;
  }
}

.section {
  margin: 0 24rpx;

  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
    display: block;
  }

  .list-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 28rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
  }

  .list-title {
    font-size: 30rpx;
    color: #333;
    display: block;
  }

  .list-desc {
    font-size: 24rpx;
    color: #999;
    margin-top: 8rpx;
    display: block;
  }
}
</style>
