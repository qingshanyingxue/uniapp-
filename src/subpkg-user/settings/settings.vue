<template>
  <view class="container">
    <!-- 通知设置 -->
    <view class="section">
      <view class="section-title">通知设置</view>
      <wd-cell-group border>
        <wd-cell title="消息通知">
          <template #value>
            <wd-switch v-model="settings.notify" size="24px" @change="onNotifyChange" />
          </template>
        </wd-cell>
        <wd-cell title="订单通知">
          <template #value>
            <wd-switch v-model="settings.orderNotify" size="24px" @change="onOrderNotifyChange" />
          </template>
        </wd-cell>
        <wd-cell title="活动推送">
          <template #value>
            <wd-switch v-model="settings.promoNotify" size="24px" @change="onPromoNotifyChange" />
          </template>
        </wd-cell>
        <wd-cell title="震动提醒">
          <template #value>
            <wd-switch v-model="settings.vibrate" size="24px" @change="onVibrateChange" />
          </template>
        </wd-cell>
      </wd-cell-group>
    </view>

    <!-- 隐私设置 -->
    <view class="section">
      <view class="section-title">隐私设置</view>
      <wd-cell-group border>
        <wd-cell title="展示个人信息">
          <template #value>
            <wd-switch v-model="settings.showProfile" size="24px" />
          </template>
        </wd-cell>
        <wd-cell title="允许陌生人消息">
          <template #value>
            <wd-switch v-model="settings.strangerMsg" size="24px" />
          </template>
        </wd-cell>
        <wd-cell title="黑名单管理" is-link @tap="goBlacklist" />
      </wd-cell-group>
    </view>

    <!-- 通用设置 -->
    <view class="section">
      <view class="section-title">通用</view>
      <wd-cell-group border>
        <wd-cell title="清除缓存" is-link @tap="clearCache">
          <template #value>
            <text class="cache-size">{{ cacheSize }}</text>
          </template>
        </wd-cell>
        <wd-cell title="检查更新" is-link @tap="checkUpdate">
          <template #value>
            <wd-tag type="success" size="small" round>v{{ appVersion }}</wd-tag>
          </template>
        </wd-cell>
        <wd-cell title="用户协议" is-link @tap="goUserAgreement" />
        <wd-cell title="隐私政策" is-link @tap="goPrivacyPolicy" />
        <wd-cell title="关于我们" is-link @tap="goAbout" />
      </wd-cell-group>
    </view>

    <!-- 危险操作 -->
    <view class="section danger-section">
      <wd-button type="error" plain block round @tap="logout">退出登录</wd-button>
      <view style="height: 24rpx;" />
      <wd-button type="error" block round @tap="deleteAccount">注销账号</wd-button>
    </view>
  </view>
</template>

<script setup>
const appVersion = ref('1.0.0')
const cacheSize = ref('23.5MB')

const settings = ref({
  notify: true,
  orderNotify: true,
  promoNotify: false,
  vibrate: true,
  showProfile: true,
  strangerMsg: false,
})

const onNotifyChange = (v) => { onSwitch('notify', v, '消息通知') }
const onOrderNotifyChange = (v) => { onSwitch('orderNotify', v, '订单通知') }
const onPromoNotifyChange = (v) => { onSwitch('promoNotify', v, '活动推送') }
const onVibrateChange = (v) => { onSwitch('vibrate', v, '震动提醒') }

const onSwitch = (key, val, label) => {
  uni.showToast({ title: label + (val ? ' 已开启' : ' 已关闭'), icon: 'none' })
}

const clearCache = () => {
  uni.showModal({
    title: '清除缓存',
    content: '确定要清除 ' + cacheSize.value + ' 缓存吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '清除中...' })
        setTimeout(() => {
          uni.hideLoading()
          cacheSize.value = '0KB'
          uni.showToast({ title: '清除成功', icon: 'success' })
        }, 1000)
      }
    }
  })
}

const checkUpdate = () => {
  uni.showLoading({ title: '检查中...' })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '已是最新版本', icon: 'none' })
  }, 1500)
}

const goBlacklist = () => { uni.showToast({ title: '黑名单管理', icon: 'none' }) }
const goUserAgreement = () => { uni.showToast({ title: '用户协议', icon: 'none' }) }
const goPrivacyPolicy = () => { uni.showToast({ title: '隐私政策', icon: 'none' }) }
const goAbout = () => { uni.showToast({ title: '关于我们', icon: 'none' }) }

const logout = () => {
  uni.showModal({
    title: '退出登录',
    content: '确定要退出当前账号吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '已退出登录', icon: 'success' })
        setTimeout(() => { uni.reLaunch({ url: '/pages/home/home' }) }, 1500)
      }
    }
  })
}

const deleteAccount = () => {
  uni.showModal({
    title: '注销账号',
    content: '注销后所有数据将被清除且无法恢复，确定要注销吗？',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '注销申请已提交', icon: 'none' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 40rpx; }
.section { margin-bottom: 16rpx; }
.section-title { font-size: 26rpx; color: #999; padding: 24rpx 32rpx 12rpx; }
.cache-size { font-size: 26rpx; color: #999; }
.danger-section { padding: 40rpx 32rpx; }
</style>
