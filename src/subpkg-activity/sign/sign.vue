<template>
  <view class="container">
    <!-- 签到头部 -->
    <view class="sign-header">
      <view class="sign-info">
        <text class="sign-days">已连续签到 <text class="sign-days-num">{{ signDays }}</text> 天</text>
        <text class="sign-tip">连续签到7天可获得额外奖励</text>
      </view>
      <wd-button
        :type="hasSignedToday ? 'default' : 'primary'"
        round size="small"
        :disabled="hasSignedToday"
        @tap="signToday"
      >{{ hasSignedToday ? '已签到' : '立即签到' }}</wd-button>
    </view>

    <!-- 积分展示 -->
    <view class="points-card">
      <view class="points-item">
        <text class="points-num">{{ totalPoints }}</text>
        <text class="points-label">当前积分</text>
      </view>
      <view class="points-divider" />
      <view class="points-item">
        <text class="points-num">{{ todayPoints }}</text>
        <text class="points-label">今日获得</text>
      </view>
      <view class="points-divider" />
      <view class="points-item">
        <text class="points-num">{{ monthPoints }}</text>
        <text class="points-label">本月累计</text>
      </view>
    </view>

    <!-- 签到日历 -->
    <view class="calendar-section">
      <view class="section-title">本月签到</view>
      <view class="calendar-grid">
        <view class="calendar-header" v-for="d in weekDays" :key="d">
          <text>{{ d }}</text>
        </view>
        <view
          class="calendar-cell" v-for="(day, i) in calendarDays" :key="i"
          :class="{ signed: day.signed, today: day.isToday, empty: !day.date }"
        >
          <text v-if="day.date" class="day-num">{{ day.date }}</text>
          <wd-icon v-if="day.signed" name="check-circle" size="18" color="#43e97b" />
          <view v-if="day.isToday && !day.signed" class="today-dot" />
        </view>
      </view>
    </view>

    <!-- 签到奖励 -->
    <view class="reward-section">
      <view class="section-title">连续签到奖励</view>
      <view class="reward-list">
        <view class="reward-item" v-for="r in rewards" :key="r.days"
          :class="{ unlocked: signDays >= r.days, current: signDays + 1 === r.days }"
        >
          <view class="reward-icon">
            <wd-icon :name="r.icon" size="28" :color="signDays >= r.days ? '#43e97b' : '#ccc'" />
          </view>
          <text class="reward-name">{{ r.name }}</text>
          <text class="reward-days">{{ r.days }}天</text>
          <wd-progress v-if="r.days > 1" :percentage="Math.min(100, (signDays / r.days) * 100)" />
        </view>
      </view>
    </view>

    <!-- 积分商城入口 -->
    <view class="shop-section">
      <view class="section-header">
        <text class="section-title">积分商城</text>
        <wd-tag size="small" type="primary" plain>更多</wd-tag>
      </view>
      <view class="shop-grid">
        <view class="shop-item" v-for="item in shopItems" :key="item.id" :data-name="item.name" :data-points="item.points" @tap="handleRedeemClick">
          <view class="shop-img">
            <wd-icon :name="item.icon" size="48" color="#667eea" />
          </view>
          <text class="shop-name">{{ item.name }}</text>
          <text class="shop-points">{{ item.points }}积分</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
const signDays = ref(5)
const hasSignedToday = ref(false)
const totalPoints = ref(580)
const todayPoints = ref(0)
const monthPoints = ref(280)
const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const today = new Date()
const currentMonth = today.getMonth()
const currentYear = today.getFullYear()
const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay()

// 模拟已签到日期
const signedDays = [1, 2, 3, 4, 5]

const calendarDays = computed(() => {
  const cells = []
  // 空白填充
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push({ date: null, signed: false, isToday: false })
  }
  // 日期
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      date: d,
      signed: signedDays.includes(d),
      isToday: d === today.getDate(),
    })
  }
  return cells
})

const rewards = ref([
  { days: 1, name: '5积分', icon: 'gift', desc: '签到1天' },
  { days: 3, name: '10积分', icon: 'gift', desc: '连续3天' },
  { days: 7, name: '30积分+优惠券', icon: 'coupon', desc: '连续7天' },
  { days: 15, name: '100积分', icon: 'star', desc: '连续15天' },
  { days: 30, name: '神秘礼盒', icon: 'gift', desc: '连续30天' },
])

const shopItems = ref([
  { id: 1, name: '5元优惠券', points: 500, icon: 'coupon' },
  { id: 2, name: '限量头像框', points: 800, icon: 'person' },
  { id: 3, name: '抽奖机会×3', points: 300, icon: 'star' },
  { id: 4, name: '10元话费', points: 1000, icon: 'phone' },
])

const signToday = () => {
  hasSignedToday.value = true
  signDays.value++
  todayPoints.value = 10
  totalPoints.value += 10
  monthPoints.value += 10
  signedDays.push(today.getDate())
  uni.showToast({ title: '签到成功 +10积分', icon: 'success' })
}

const handleRedeemClick = (e) => {
  const name = e?.currentTarget?.dataset?.name || ''
  const points = Number(e?.currentTarget?.dataset?.points || 0)
  redeemItem({ name, points })
}

const redeemItem = (item) => {
  if (totalPoints.value < item.points) {
    uni.showToast({ title: '积分不足，还需 ' + (item.points - totalPoints.value) + ' 积分', icon: 'none' })
    return
  }
  uni.showModal({
    title: '兑换确认',
    content: '确定使用 ' + item.points + ' 积分兑换 ' + item.name + ' 吗？',
    success: (res) => {
      if (res.confirm) {
        totalPoints.value -= item.points
        uni.showToast({ title: '兑换成功', icon: 'success' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 40rpx; }
.sign-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx 32rpx; display: flex; justify-content: space-between; align-items: center;
}
.sign-info { display: flex; flex-direction: column; }
.sign-days { font-size: 28rpx; color: rgba(255,255,255,0.9); }
.sign-days-num { font-size: 40rpx; font-weight: 700; color: #fff; margin: 0 8rpx; }
.sign-tip { font-size: 22rpx; color: rgba(255,255,255,0.6); margin-top: 8rpx; }
.points-card {
  display: flex; background: #fff; border-radius: 16rpx;
  margin: -20rpx 24rpx 16rpx; padding: 32rpx 0;
  box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.06);
}
.points-item { flex: 1; display: flex; flex-direction: column; align-items: center; }
.points-num { font-size: 36rpx; font-weight: 700; color: #333; }
.points-label { font-size: 22rpx; color: #999; margin-top: 8rpx; }
.points-divider { width: 1rpx; background: #f0f0f0; }
.calendar-section, .reward-section, .shop-section {
  background: #fff; margin-bottom: 16rpx; padding: 24rpx 32rpx;
}
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title { font-size: 30rpx; font-weight: 600; color: #333; margin-bottom: 20rpx; }
.section-header .section-title { margin-bottom: 0; }
.calendar-grid {
  display: grid; grid-template-columns: repeat(7, 1fr); gap: 8rpx;
}
.calendar-header { text-align: center; font-size: 24rpx; color: #999; padding: 12rpx 0; }
.calendar-cell {
  display: flex; flex-direction: column; align-items: center;
  justify-content: center; height: 72rpx; border-radius: 12rpx;
  &.empty { visibility: hidden; }
  &.signed { background: #f0fdf4; }
  &.today { border: 2rpx solid #667eea; }
}
.day-num { font-size: 24rpx; color: #333; }
.today-dot { width: 8rpx; height: 8rpx; border-radius: 50%; background: #667eea; margin-top: 4rpx; }
.reward-list { display: flex; flex-direction: column; gap: 20rpx; }
.reward-item {
  display: flex; align-items: center; gap: 16rpx; padding: 16rpx;
  border-radius: 12rpx; background: #fafafa;
  &.unlocked { background: #f0fdf4; }
  &.current { background: #f0f5ff; border: 1rpx solid #667eea; }
}
.reward-icon { width: 48rpx; display: flex; justify-content: center; }
.reward-name { font-size: 26rpx; color: #333; flex: 1; }
.reward-days { font-size: 22rpx; color: #999; }
.shop-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16rpx; }
.shop-item {
  display: flex; flex-direction: column; align-items: center;
  padding: 20rpx 8rpx; border-radius: 12rpx; background: #fafafa;
}
.shop-img { width: 80rpx; height: 80rpx; display: flex; align-items: center; justify-content: center; }
.shop-name { font-size: 22rpx; color: #333; margin-top: 8rpx; text-align: center; }
.shop-points { font-size: 20rpx; color: #667eea; margin-top: 4rpx; }
</style>
