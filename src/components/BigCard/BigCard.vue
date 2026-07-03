<template>
  <view class="big-card" :class="{ 'is-clickable': clickable }" @click="handleClick">
    <!-- 头部：图标 + 标题 + 右侧操作 -->
    <view class="big-card__header" v-if="icon || title || $slots.extra">
      <view class="big-card__header-left">
        <wd-icon v-if="icon" :name="icon" size="20px" :color="iconColor" />
        <text class="big-card__title">{{ title }}</text>
        <wd-tag v-if="tag" size="small" type="primary" round>{{ tag }}</wd-tag>
      </view>
      <view class="big-card__header-right">
        <slot name="extra" />
      </view>
    </view>

    <!-- 主内容 -->
    <view class="big-card__body">
      <slot />
    </view>

    <!-- 底部 -->
    <view class="big-card__footer" v-if="$slots.footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup>
defineOptions({ name: 'BigCard' })

const props = defineProps({
  title: { type: String, default: '' },
  icon: { type: String, default: '' },
  iconColor: { type: String, default: '#667eea' },
  tag: { type: String, default: '' },
  clickable: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])
const handleClick = () => {
  if (props.clickable) emit('click')
}
</script>

<style lang="scss" scoped>
.big-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin: 20rpx 24rpx;
  box-shadow: 0 4rpx 24rpx rgba(0, 0, 0, 0.06);

  &.is-clickable:active {
    opacity: 0.85;
    transform: scale(0.99);
    transition: all 0.1s;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #f0f0f0;
  }

  &__header-left {
    display: flex;
    align-items: center;
    gap: 12rpx;
  }

  &__title {
    font-size: 32rpx;
    font-weight: 600;
    color: #1a1a1a;
  }

  &__body {
    font-size: 28rpx;
    color: #333;
    line-height: 1.6;
  }

  &__footer {
    margin-top: 24rpx;
    padding-top: 20rpx;
    border-top: 1rpx solid #f0f0f0;
  }
}
</style>
