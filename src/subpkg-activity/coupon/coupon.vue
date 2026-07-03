<template>
  <view class="container">
    <!-- 标签切换 -->
    <view class="tabs">
      <wd-tabs v-model="activeTab" @change="onTabChange">
        <wd-tab name="available" title="可使用" />
        <wd-tab name="used" title="已使用" />
        <wd-tab name="expired" title="已过期" />
      </wd-tabs>
    </view>

    <!-- 优惠券列表 -->
    <view v-if="currentCoupons.length > 0" class="coupon-list">
      <view
        class="coupon-card" v-for="c in currentCoupons" :key="c.id"
        :class="{ disabled: activeTab !== 'available' }"
      >
        <view class="coupon-left" :style="{ background: c.color }">
          <view class="coupon-amount">
            <text class="coupon-symbol">¥</text>
            <text class="coupon-num">{{ c.amount }}</text>
          </view>
          <text class="coupon-condition">满{{ c.minSpend }}可用</text>
        </view>
        <view class="coupon-right">
          <text class="coupon-name">{{ c.name }}</text>
          <text class="coupon-scope">{{ c.scope }}</text>
          <text class="coupon-date">{{ c.startDate }} - {{ c.endDate }}</text>
          <view v-if="activeTab === 'available'" class="coupon-btn">
            <wd-button size="small" type="primary" round @tap="handleUseCoupon" :data-name="c.name">立即使用</wd-button>
          </view>
          <view v-else class="coupon-status">
            <wd-tag :type="activeTab === 'used' ? 'default' : 'warning'" size="small" round plain>
              {{ activeTab === 'used' ? '已使用' : '已过期' }}
            </wd-tag>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <wd-icon name="coupon" size="80" color="#ddd" />
      <text class="empty-text">{{ emptyText }}</text>
      <wd-button v-if="activeTab === 'available'" size="small" plain @tap="getCoupon">去领券</wd-button>
    </view>

    <!-- 兑换优惠码 -->
    <view class="exchange-bar">
      <input class="exchange-input" v-model="exchangeCode" placeholder="输入优惠码兑换" />
      <wd-button size="small" type="primary" @tap="exchange">兑换</wd-button>
    </view>
  </view>
</template>

<script setup>
const activeTab = ref('available')
const exchangeCode = ref('')

const coupons = ref({
  available: [
    { id: 1, name: '新人专享券', amount: 50, minSpend: 200, scope: '全场通用', startDate: '2024.06.01', endDate: '2024.07.31', color: '#667eea' },
    { id: 2, name: '数码品类券', amount: 30, minSpend: 100, scope: '数码产品专用', startDate: '2024.06.15', endDate: '2024.07.15', color: '#f5576c' },
    { id: 3, name: '满减优惠券', amount: 100, minSpend: 500, scope: '全场通用', startDate: '2024.06.01', endDate: '2024.08.01', color: '#43e97b' },
    { id: 4, name: '运费券', amount: 10, minSpend: 0, scope: '抵扣运费', startDate: '2024.06.01', endDate: '2024.07.31', color: '#4facfe' },
  ],
  used: [
    { id: 5, name: '618专属券', amount: 80, minSpend: 300, scope: '全场通用', startDate: '2024.06.01', endDate: '2024.06.18', color: '#999' },
    { id: 6, name: '会员专享', amount: 20, minSpend: 50, scope: '指定商品', startDate: '2024.05.01', endDate: '2024.06.01', color: '#999' },
  ],
  expired: [
    { id: 7, name: '春季大促券', amount: 150, minSpend: 600, scope: '全场通用', startDate: '2024.03.01', endDate: '2024.04.01', color: '#ccc' },
  ],
})

const currentCoupons = computed(() => coupons.value[activeTab.value] || [])
const emptyText = computed(() => {
  const map = { available: '暂无可用优惠券', used: '暂无已使用优惠券', expired: '暂无已过期优惠券' }
  return map[activeTab.value]
})

const onTabChange = ({ name }) => { activeTab.value = name }
const handleUseCoupon = (e) => {
  const name = e?.currentTarget?.dataset?.name || ''
  uni.showToast({ title: '已使用 ' + name, icon: 'none' })
}
const getCoupon = () => { uni.showToast({ title: '前往领券中心', icon: 'none' }) }
const exchange = () => {
  if (!exchangeCode.value) return uni.showToast({ title: '请输入优惠码', icon: 'none' })
  uni.showToast({ title: '兑换成功', icon: 'success' })
  exchangeCode.value = ''
}
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 40rpx; }
.tabs { background: #fff; margin-bottom: 16rpx; }
.coupon-list { padding: 0 24rpx; }
.coupon-card {
  display: flex; background: #fff; border-radius: 16rpx;
  margin-bottom: 16rpx; overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04);
  &.disabled { opacity: 0.6; }
}
.coupon-left {
  width: 200rpx; display: flex; flex-direction: column;
  align-items: center; justify-content: center; padding: 24rpx 0;
  color: #fff; flex-shrink: 0;
}
.coupon-amount { display: flex; align-items: baseline; }
.coupon-symbol { font-size: 28rpx; font-weight: 600; }
.coupon-num { font-size: 52rpx; font-weight: 700; }
.coupon-condition { font-size: 20rpx; opacity: 0.8; margin-top: 4rpx; }
.coupon-right { flex: 1; padding: 24rpx; display: flex; flex-direction: column; }
.coupon-name { font-size: 28rpx; font-weight: 600; color: #333; }
.coupon-scope { font-size: 22rpx; color: #999; margin-top: 8rpx; }
.coupon-date { font-size: 22rpx; color: #ccc; margin-top: 8rpx; }
.coupon-btn { margin-top: auto; display: flex; justify-content: flex-end; }
.coupon-status { margin-top: auto; display: flex; justify-content: flex-end; }
.empty { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; gap: 16rpx; }
.empty-text { font-size: 28rpx; color: #999; }
.exchange-bar {
  display: flex; align-items: center; gap: 16rpx;
  padding: 24rpx; margin: 16rpx 24rpx;
  background: #fff; border-radius: 16rpx;
}
.exchange-input {
  flex: 1; font-size: 28rpx; padding: 12rpx 20rpx;
  background: #f5f6fa; border-radius: 12rpx;
}
</style>
