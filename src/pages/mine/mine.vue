<template>
  <view class="container">
    <!-- 用户信息卡片 -->
    <view class="user-card" @tap="goProfile">
      <view class="avatar-wrap">
        <wd-icon name="person" size="60px" color="#fff" />
      </view>
      <view class="user-info">
        <text class="username">{{ userInfo.name }}</text>
        <text class="user-desc">{{ userInfo.desc }}</text>
      </view>
    </view>

    <!-- 数据统计 -->
    <view class="stat-bar">
      <view class="stat-item" v-for="stat in stats" :key="stat.label" :data-label="stat.label" :data-value="stat.value" @tap="onStatClick">
        <text class="stat-num">{{ stat.value }}</text>
        <text class="stat-label">{{ stat.label }}</text>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="menu-group" v-for="group in menuGroups" :key="group.title">
      <text class="menu-group-title">{{ group.title }}</text>
      <wd-cell-group border>
        <wd-cell
          v-for="item in group.items"
          :key="item.label"
          :title="item.label"
          :icon="item.icon"
          is-link
          @tap="onMenuClick"
          :data-label="item.label"
        />
      </wd-cell-group>
    </view>

    <!-- 退出按钮 -->
    <view class="logout-wrap">
      <wd-button block type="error" plain @tap="handleLogout">退出登录</wd-button>
    </view>
  </view>
</template>

<script setup>
import { showToast, showConfirm, setStorage, getStorage, removeStorage } from '@/utils/index'

const userInfo = reactive({
  name: '用户昵称',
  desc: '这是一段个性签名',
})

const stats = ref([
  { label: '收藏', value: 128 },
  { label: '关注', value: 56 },
  { label: '粉丝', value: 1024 },
  { label: '获赞', value: 8888 },
])

const menuGroups = ref([
  {
    title: '我的服务',
    items: [
      { label: '我的订单', icon: 'goods' },
      { label: '收货地址', icon: 'location' },
      { label: '优惠券', icon: 'coupon' },
    ],
  },
  {
    title: '其他',
    items: [
      { label: '设置', icon: 'setting' },
      { label: '帮助与反馈', icon: 'warning' },
      { label: '关于我们', icon: 'info-circle' },
    ],
  },
])

const onStatClick = (e) => {
  const label = e?.currentTarget?.dataset?.label || ''
  const value = e?.currentTarget?.dataset?.value || ''
  showToast(`${label}：${value}`)
}

const goProfile = () => {
  uni.navigateTo({ url: '/subpkg-user/profile/profile' })
}

// 菜单项对应的分包路由映射
const menuRoutes = {
  '收货地址': '/subpkg-user/address/address',
  '优惠券': '/subpkg-activity/coupon/coupon',
  '设置': '/subpkg-user/settings/settings',
}

const onMenuClick = (e) => {
  const label = e?.currentTarget?.dataset?.label || ''
  const url = menuRoutes[label]
  if (url) {
    uni.navigateTo({ url })
  } else {
    showToast(`${label}：开发中`)
  }
}

const handleLogout = async () => {
  const confirmed = await showConfirm('确定要退出登录吗？')
  if (confirmed) {
    removeStorage('token')
    showToast('已退出登录')
  }
}
</script>

<style lang="scss" scoped>
.container {
  background: #f5f6fa;
  min-height: 100vh;
  padding-bottom: 40rpx;
}

.user-card {
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 60rpx 30rpx 40rpx;
  display: flex;
  align-items: center;
  gap: 24rpx;

  .avatar-wrap {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .username {
    font-size: 36rpx;
    font-weight: bold;
    color: #fff;
    display: block;
  }

  .user-desc {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 8rpx;
    display: block;
  }
}

.stat-bar {
  background: #fff;
  margin: -20rpx 24rpx 24rpx;
  border-radius: 16rpx;
  padding: 30rpx 0;
  display: flex;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);

  .stat-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8rpx;
  }

  .stat-num {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }

  .stat-label {
    font-size: 24rpx;
    color: #999;
  }
}

.menu-group {
  margin: 0 24rpx 24rpx;

  .menu-group-title {
    font-size: 26rpx;
    color: #999;
    display: block;
    margin: 20rpx 8rpx;
  }
}

.logout-wrap {
  margin: 40rpx 24rpx;
}
</style>
