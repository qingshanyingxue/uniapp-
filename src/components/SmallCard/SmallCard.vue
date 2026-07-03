<template>
  <view class="small-card" :class="{ 'is-clickable': clickable }" @click="handleClick">
    <view class="small-card__icon" v-if="icon">
      <wd-icon :name="icon" size="18px" :color="iconColor" />
    </view>
    <view class="small-card__content">
      <text class="small-card__title">{{ title }}</text>
      <text class="small-card__desc" v-if="desc">{{ desc }}</text>
      <slot />
    </view>
    <view class="small-card__right">
      <slot name="right" />
      <wd-icon v-if="arrow" name="arrow-right" size="14px" color="#ccc" />
    </view>
  </view>
</template>

<script setup>
defineOptions({ name: 'SmallCard' })

const props = defineProps({
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
  icon: { type: String, default: '' },
  iconColor: { type: String, default: '#667eea' },
  arrow: { type: Boolean, default: true },
  clickable: { type: Boolean, default: true },
})

const emit = defineEmits(['click'])
const handleClick = () => emit('click')
</script>

<style lang="scss" scoped>
.small-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;

  &.is-clickable:active {
    background: #f8f9fc;
    transition: background 0.15s;
  }

  &__icon {
    width: 64rpx;
    height: 64rpx;
    border-radius: 12rpx;
    background: rgba(102, 126, 234, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6rpx;
  }

  &__title {
    font-size: 28rpx;
    font-weight: 500;
    color: #1a1a1a;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__desc {
    font-size: 24rpx;
    color: #999;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: 8rpx;
    flex-shrink: 0;
  }
}
</style>
