<template>
  <view class="container">
    <wd-tabs v-model="activeTab" @change="onTabChange">
      <wd-tab v-for="cat in categories" :key="cat.id" :title="cat.name" />
    </wd-tabs>

    <!-- 分类内容 -->
    <view class="category-content">
      <view class="tag-group">
        <text class="group-title">{{ currentCategory?.name }}</text>
        <view class="tag-list">
          <wd-tag
            v-for="tag in currentTags"
            :key="tag"
            round
            :data-tag="tag"
            @tap="handleTagClick"
          >
            {{ tag }}
          </wd-tag>
        </view>
      </view>

      <!-- 占位卡片 -->
      <view class="card-list">
        <view class="card" v-for="i in 4" :key="i">
          <view class="card-img" :style="{ background: colors[i - 1] }"></view>
          <view class="card-info">
            <text class="card-title">项目 {{ i }}</text>
            <text class="card-desc">这是一段描述文本</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { showToast } from '@/utils/index'

const activeTab = ref(0)

const categories = ref([
  { id: 1, name: '热门' },
  { id: 2, name: '生活' },
  { id: 3, name: '科技' },
  { id: 4, name: '娱乐' },
])

const tagsMap = {
  热门: ['推荐', '精选', '爆款', '新品', '限时'],
  生活: ['美食', '旅行', '家居', '健身', '穿搭'],
  科技: ['AI', '前端', '后端', '移动端', '云计算'],
  娱乐: ['电影', '音乐', '游戏', '综艺', '动漫'],
}

const colors = ['#667eea', '#f5576c', '#4facfe', '#43e97b']

const currentCategory = computed(() => categories.value[activeTab.value])
const currentTags = computed(() => tagsMap[currentCategory.value?.name] || [])

const onTabChange = ({ index }) => {
  activeTab.value = index
}
console.log("currentCategory",currentCategory);

const handleTagClick = (e) => {
  const tag = e?.currentTarget?.dataset?.tag || ''
  showToast(`标签：${tag}`)
}
</script>

<style lang="scss" scoped>
.container {
  background: #f5f6fa;
  min-height: 100vh;
}

.category-content {
  padding: 24rpx;
}

.tag-group {
  margin-bottom: 30rpx;

  .group-title {
    font-size: 28rpx;
    font-weight: bold;
    display: block;
    margin-bottom: 16rpx;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
  }
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  gap: 20rpx;

  .card-img {
    width: 160rpx;
    height: 120rpx;
    border-radius: 12rpx;
    flex-shrink: 0;
  }

  .card-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 12rpx;
  }

  .card-title {
    font-size: 28rpx;
    color: #333;
    font-weight: 500;
  }

  .card-desc {
    font-size: 24rpx;
    color: #999;
  }
}
</style>
