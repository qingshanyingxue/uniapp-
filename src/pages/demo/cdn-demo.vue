<template>
  <view class="cdn-demo">
    <view class="header">
      <text class="title">CDN 库使用演示</text>
    </view>

    <!-- Axios 演示 -->
    <view class="section">
      <view class="section-title">
        <text>1. Axios HTTP 请求</text>
      </view>
      <wd-button type="primary" @click="testAxios" block>测试 Axios 请求</wd-button>
      <view v-if="axiosResult" class="result-box">
        <text class="result-label">请求结果：</text>
        <text class="result-text">{{ axiosResult }}</text>
      </view>
    </view>

    <!-- Day.js 演示 -->
    <view class="section">
      <view class="section-title">
        <text>2. Day.js 日期处理</text>
      </view>
      <wd-button type="success" @click="testDayjs" block>测试 Day.js</wd-button>
      <view v-if="dayjsResult" class="result-box">
        <text class="result-label">格式化结果：</text>
        <text class="result-text">{{ dayjsResult }}</text>
      </view>
    </view>

    <!-- wot-design-uni 组件演示 -->
    <view class="section">
      <view class="section-title">
        <text>3. wot-design-uni 组件</text>
      </view>
      
      <wd-button type="warning" @click="showToast" block>显示 Toast</wd-button>
      
      <view class="component-demo">
        <wd-badge :value="badgeCount">
          <wd-button>徽标: {{ badgeCount }}</wd-button>
        </wd-badge>
        <wd-button type="primary" size="small" @click="badgeCount++">增加</wd-button>
      </view>

      <wd-progress :percentage="progressValue" class="progress-demo" />
      <wd-button type="info" size="small" @click="updateProgress" block>
        更新进度 ({{ progressValue }}%)
      </wd-button>
    </view>

    <!-- 综合演示 -->
    <view class="section">
      <view class="section-title">
        <text>4. 综合使用示例</text>
      </view>
      <wd-button type="error" @click="comprehensiveTest" block>
        综合测试 (Axios + Day.js + 组件)
      </wd-button>
      <view v-if="comprehensiveResult" class="result-box comprehensive">
        <view v-for="(item, index) in comprehensiveResult" :key="index" class="result-item">
          <text class="item-label">{{ item.label }}:</text>
          <text class="item-value">{{ item.value }}</text>
        </view>
      </view>
    </view>

    <!-- CDN 状态说明 -->
    <view class="section info-section">
      <view class="section-title">
        <text>💡 CDN 状态说明</text>
      </view>
      <view class="info-box">
        <view class="info-item">
          <text class="info-icon">✅</text>
          <text class="info-text">Axios: CDN 已启用 (H5 生产环境)</text>
        </view>
        <view class="info-item">
          <text class="info-icon">✅</text>
          <text class="info-text">Day.js: CDN 已启用 (H5 生产环境)</text>
        </view>
        <view class="info-item">
          <text class="info-icon">❌</text>
          <text class="info-text">wot-design-uni: 无法 CDN (打包使用)</text>
        </view>
        <view class="info-item">
          <text class="info-icon">ℹ️</text>
          <text class="info-text">开发环境使用本地依赖</text>
        </view>
      </view>
    </view>

    <!-- Toast 组件必须在 useToast provide 之后挂载 -->
    <wd-toast />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import dayjs from 'dayjs'
import { useToast } from 'wot-design-uni'

const toast = useToast()

// Axios 相关
const axiosResult = ref('')

// Day.js 相关
const dayjsResult = ref('')

// wot-design-uni 相关
const badgeCount = ref(5)
const progressValue = ref(30)

// 综合测试结果
const comprehensiveResult = ref(null)

/**
 * 测试 Axios
 */
const testAxios = async () => {
  try {
    toast.loading('请求中...')
    
    // 使用公开的测试 API
    const response = await axios.get('https://api.github.com/users/github')
    
    toast.close()
    
    axiosResult.value = `成功！用户名: ${response.data.login}, 
仓库数: ${response.data.public_repos}, 
粉丝数: ${response.data.followers}`
    
    toast.success('Axios 请求成功')
  } catch (error) {
    toast.close()
    axiosResult.value = `请求失败: ${error.message}`
    toast.error('请求失败')
  }
}

/**
 * 测试 Day.js
 */
const testDayjs = () => {
  const now = dayjs()
  const formatted = now.format('YYYY年MM月DD日 HH:mm:ss')
  const relative = now.subtract(7, 'day').format('YYYY-MM-DD')
  const future = now.add(30, 'day').format('YYYY-MM-DD')
  
  dayjsResult.value = `当前时间: ${formatted}
7天前: ${relative}
30天后: ${future}
时间戳: ${now.unix()}`
  
  toast.success('Day.js 格式化成功')
}

/**
 * 显示 Toast
 */
const showToast = () => {
  toast.success('这是 wot-design-uni 的 Toast 组件！')
}

/**
 * 更新进度
 */
const updateProgress = () => {
  progressValue.value = Math.min(progressValue.value + 10, 100)
  if (progressValue.value === 100) {
    toast.success('进度已完成！')
    setTimeout(() => {
      progressValue.value = 0
    }, 1000)
  }
}

/**
 * 综合测试
 */
const comprehensiveTest = async () => {
  try {
    toast.loading('正在执行综合测试...')
    
    // 1. 使用 Day.js 获取当前时间
    const currentTime = dayjs().format('YYYY-MM-DD HH:mm:ss')
    
    // 2. 使用 Axios 获取数据
    const response = await axios.get('https://api.github.com/repos/vuejs/vue')
    
    // 3. 组合结果
    comprehensiveResult.value = [
      { label: '测试时间', value: currentTime },
      { label: '项目名称', value: response.data.name },
      { label: 'Star 数', value: response.data.stargazers_count },
      { label: 'Fork 数', value: response.data.forks_count },
      { label: '描述', value: response.data.description },
      { label: '创建时间', value: dayjs(response.data.created_at).format('YYYY-MM-DD') },
      { label: '更新时间', value: dayjs(response.data.updated_at).format('YYYY-MM-DD') }
    ]
    
    toast.close()
    toast.success('综合测试完成！')
  } catch (error) {
    toast.close()
    toast.error(`测试失败: ${error.message}`)
  }
}
</script>

<style lang="scss" scoped>
.cdn-demo {
  padding: 20rpx;
  background: #f5f5f5;
  min-height: 100vh;
}

.header {
  padding: 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 8rpx 16rpx rgba(102, 126, 234, 0.3);
}

.title {
  font-size: 40rpx;
  font-weight: bold;
  color: #fff;
  text-align: center;
  display: block;
}

.section {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-bottom: 15rpx;
  border-bottom: 2rpx solid #f0f0f0;
}

.result-box {
  margin-top: 20rpx;
  padding: 20rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
  border-left: 6rpx solid #667eea;
}

.result-label {
  font-size: 28rpx;
  font-weight: bold;
  color: #666;
  display: block;
  margin-bottom: 10rpx;
}

.result-text {
  font-size: 26rpx;
  color: #333;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}

.component-demo {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin: 20rpx 0;
}

.progress-demo {
  margin: 20rpx 0;
}

.comprehensive {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-left-color: #764ba2;
}

.result-item {
  margin-bottom: 15rpx;
  padding: 15rpx;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.item-label {
  font-size: 26rpx;
  font-weight: bold;
  color: #666;
  display: block;
  margin-bottom: 5rpx;
}

.item-value {
  font-size: 28rpx;
  color: #333;
  line-height: 1.5;
}

.info-section {
  background: linear-gradient(135deg, #fff5e6 0%, #ffe4b5 100%);
  border: 2rpx dashed #ff9800;
}

.info-box {
  padding: 10rpx 0;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.info-icon {
  font-size: 32rpx;
  margin-right: 15rpx;
}

.info-text {
  font-size: 26rpx;
  color: #666;
  flex: 1;
}
</style>
