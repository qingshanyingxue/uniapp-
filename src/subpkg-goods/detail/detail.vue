<template>
  <view class="container">
    <!-- 商品图片轮播 -->
    <swiper class="banner" indicator-dots autoplay circular>
      <swiper-item v-for="(img, i) in goods.images" :key="i">
        <view class="banner-item">
          <image :src="img" mode="aspectFill" />
        </view>
      </swiper-item>
    </swiper>

    <!-- 价格信息 -->
    <view class="price-section">
      <view class="price-row">
        <text class="price-label">促销价</text>
        <text class="price-symbol">¥</text>
        <text class="price-value">{{ goods.price }}</text>
        <text v-if="goods.originalPrice" class="price-original">¥{{ goods.originalPrice }}</text>
        <wd-tag v-if="goods.discount" type="error" size="small" round>{{ goods.discount }}折</wd-tag>
      </view>
      <text class="goods-title">{{ goods.title }}</text>
      <text class="goods-subtitle">{{ goods.subtitle }}</text>
      <view class="goods-meta">
        <text class="meta-item">销量 {{ goods.sales }}</text>
        <text class="meta-item">收藏 {{ goods.favorites }}</text>
        <text class="meta-item">包邮</text>
      </view>
    </view>

    <!-- 规格选择 -->
    <view class="section">
      <wd-cell-group border>
        <wd-cell title="已选" :value="selectedSpec" is-link @tap="openSpecPicker" />
        <wd-cell title="配送" value="全国包邮 预计3-5天到达" />
        <wd-cell title="服务" value="7天无理由退货 · 正品保障" />
      </wd-cell-group>
    </view>

    <!-- 商品详情 -->
    <view class="section">
      <view class="section-title">商品详情</view>
      <view class="detail-content">
        <view class="spec-grid">
          <view class="spec-item" v-for="spec in goods.specs" :key="spec.label">
            <text class="spec-label">{{ spec.label }}</text>
            <text class="spec-value">{{ spec.value }}</text>
          </view>
        </view>
        <view class="detail-desc">
          <text>{{ goods.description }}</text>
        </view>
      </view>
    </view>

    <!-- 评价 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">用户评价 ({{ reviews.length }})</text>
        <wd-tag size="small" type="primary" plain @tap="viewAllReviews">查看全部</wd-tag>
      </view>
      <view class="review-list">
        <view class="review-item" v-for="r in reviews" :key="r.id">
          <view class="review-header">
            <text class="review-user">{{ r.user }}</text>
            <text class="review-time">{{ r.time }}</text>
          </view>
          <text class="review-content">{{ r.content }}</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bar-icons">
        <view class="bar-icon-item" @tap="toggleFavorite">
          <wd-icon :name="isFavorite ? 'heart-fill' : 'heart'" size="22" :color="isFavorite ? '#f5576c' : '#999'" />
          <text class="bar-icon-text">收藏</text>
        </view>
        <view class="bar-icon-item">
          <wd-icon name="chat" size="22" color="#999" />
          <text class="bar-icon-text">客服</text>
        </view>
      </view>
      <view class="bar-buttons">
        <wd-button type="warning" size="small" round @tap="addToCart">加入购物车</wd-button>
        <wd-button type="error" size="small" round @tap="buyNow">立即购买</wd-button>
      </view>
    </view>

    <!-- 规格选择弹窗 -->
    <wd-popup v-model="showSpecPicker" position="bottom" custom-style="border-radius: 24rpx 24rpx 0 0;">
      <view class="spec-picker">
        <view class="spec-picker-header">
          <text class="spec-picker-title">选择规格</text>
          <wd-icon name="close" size="20" @tap="closeSpecPicker" />
        </view>
        <view class="spec-options">
          <view class="spec-group" v-for="group in specGroups" :key="group.name">
            <text class="spec-group-name">{{ group.name }}</text>
            <view class="spec-tags">
              <wd-tag
                v-for="opt in group.options" :key="opt"
                :type="selected[group.name] === opt ? 'primary' : 'default'"
                round plain
                :data-group="group.name"
                :data-opt="opt"
                @tap="handleSpecSelect"
              >{{ opt }}</wd-tag>
            </view>
          </view>
        </view>
        <view class="spec-picker-footer">
          <view class="spec-quantity">
            <text>数量</text>
            <view class="qty-control">
              <wd-button size="small" plain @tap="decreaseQty">-</wd-button>
              <text class="qty-num">{{ qty }}</text>
              <wd-button size="small" plain @tap="increaseQty">+</wd-button>
            </view>
          </view>
          <wd-button type="primary" block round @tap="confirmSpec">确定</wd-button>
        </view>
      </view>
    </wd-popup>

    <view style="height: 140rpx;" />
  </view>
</template>

<script setup>
const showSpecPicker = ref(false)
const isFavorite = ref(false)
const qty = ref(1)
const selected = ref({ '颜色': '深空灰', '版本': '标准版' })

const goods = ref({
  id: 1,
  title: '无线蓝牙耳机 Pro 主动降噪',
  subtitle: '40小时超长续航 · Hi-Res认证音质 · IP54防水',
  price: '299',
  originalPrice: '499',
  discount: '6',
  sales: '2.3k',
  favorites: '5680',
  images: ['/static/logo.png', '/static/logo.png', '/static/logo.png'],
  specs: [
    { label: '品牌', value: 'SoundPro' },
    { label: '型号', value: 'SP-Pro 2024' },
    { label: '连接方式', value: '蓝牙 5.3' },
    { label: '续航时间', value: '40小时' },
    { label: '充电接口', value: 'Type-C' },
    { label: '防水等级', value: 'IP54' },
  ],
  description: '采用最新蓝牙5.3技术，支持主动降噪和通透模式切换。40mm大动圈单元带来震撼低音体验，Hi-Res认证确保高保真音质。IP54防水防尘，运动无忧。40小时超长续航，Type-C快充，充电10分钟听歌3小时。'
})

const specGroups = ref([
  { name: '颜色', options: ['深空灰', '珍珠白', '雾霾蓝', '樱花粉'] },
  { name: '版本', options: ['标准版', '降噪版', '运动版'] },
])

const selectedSpec = computed(() => {
  return Object.values(selected.value).join(' / ') + ' × ' + qty.value
})

const reviews = ref([
  { id: 1, user: '小明', time: '2024-06-15', content: '音质非常好，降噪效果出色，戴了一整天都很舒适。' },
  { id: 2, user: '小红', time: '2024-06-12', content: '续航真的很强，充一次电能用三四天，推荐购买！' },
  { id: 3, user: '小李', time: '2024-06-10', content: '颜值高，连接稳定，性价比很高的一款耳机。' },
])

const openSpecPicker = () => { showSpecPicker.value = true }
const closeSpecPicker = () => { showSpecPicker.value = false }
const decreaseQty = () => { if (qty.value > 1) qty.value-- }
const increaseQty = () => { qty.value++ }

const handleSpecSelect = (e) => {
  const group = e?.currentTarget?.dataset?.group || ''
  const opt = e?.currentTarget?.dataset?.opt || ''
  selectSpec(group, opt)
}

const selectSpec = (group, opt) => { selected.value[group] = opt }
const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  uni.showToast({ title: isFavorite.value ? '已收藏' : '已取消收藏', icon: 'none' })
}
const addToCart = () => { uni.showToast({ title: '已加入购物车', icon: 'success' }) }
const buyNow = () => { uni.showToast({ title: '跳转支付页', icon: 'none' }) }
const confirmSpec = () => { showSpecPicker.value = false; uni.showToast({ title: '已选择 ' + selectedSpec.value, icon: 'none' }) }
const viewAllReviews = () => { uni.showToast({ title: '查看全部评价', icon: 'none' }) }

onLoad((options) => {
  if (options.id) {
    console.log('加载商品ID:', options.id)
    // TODO: 根据 id 请求接口获取商品详情
  }
})
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; }
.banner { height: 600rpx; background: #f0f0f0; }
.banner-item { width: 100%; height: 100%; image { width: 100%; height: 100%; } }
.price-section { background: #fff; padding: 24rpx 32rpx; margin-bottom: 16rpx; }
.price-row { display: flex; align-items: baseline; gap: 8rpx; }
.price-label { font-size: 24rpx; color: #f5576c; }
.price-symbol { font-size: 28rpx; color: #f5576c; font-weight: 700; }
.price-value { font-size: 48rpx; color: #f5576c; font-weight: 700; }
.price-original { font-size: 24rpx; color: #ccc; text-decoration: line-through; margin-left: 12rpx; }
.goods-title { font-size: 32rpx; font-weight: 600; color: #333; display: block; margin-top: 16rpx; }
.goods-subtitle { font-size: 24rpx; color: #999; display: block; margin-top: 8rpx; }
.goods-meta { display: flex; gap: 24rpx; margin-top: 16rpx; }
.meta-item { font-size: 22rpx; color: #bbb; }
.section { background: #fff; margin-bottom: 16rpx; padding: 24rpx 32rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title { font-size: 30rpx; font-weight: 600; color: #333; margin-bottom: 16rpx; }
.section-header .section-title { margin-bottom: 0; }
.spec-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16rpx; }
.spec-item { display: flex; }
.spec-label { font-size: 24rpx; color: #999; width: 140rpx; flex-shrink: 0; }
.spec-value { font-size: 24rpx; color: #333; }
.detail-desc { margin-top: 24rpx; font-size: 26rpx; color: #666; line-height: 1.8; }
.review-list { display: flex; flex-direction: column; gap: 24rpx; }
.review-item { padding: 16rpx 0; border-bottom: 1rpx solid #f5f5f5; &:last-child { border-bottom: none; } }
.review-header { display: flex; justify-content: space-between; margin-bottom: 12rpx; }
.review-user { font-size: 26rpx; color: #333; font-weight: 500; }
.review-time { font-size: 22rpx; color: #ccc; }
.review-content { font-size: 26rpx; color: #666; line-height: 1.6; }
.bottom-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  display: flex; align-items: center; justify-content: space-between;
  background: #fff; padding: 16rpx 32rpx; padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.06);
}
.bar-icons { display: flex; gap: 32rpx; }
.bar-icon-item { display: flex; flex-direction: column; align-items: center; }
.bar-icon-text { font-size: 20rpx; color: #999; margin-top: 4rpx; }
.bar-buttons { display: flex; gap: 16rpx; }
.spec-picker { padding: 32rpx; }
.spec-picker-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32rpx; }
.spec-picker-title { font-size: 32rpx; font-weight: 600; }
.spec-group { margin-bottom: 24rpx; }
.spec-group-name { font-size: 28rpx; color: #333; margin-bottom: 16rpx; display: block; }
.spec-tags { display: flex; flex-wrap: wrap; gap: 16rpx; }
.spec-picker-footer { margin-top: 32rpx; }
.spec-quantity { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24rpx; }
.qty-control { display: flex; align-items: center; gap: 24rpx; }
.qty-num { font-size: 30rpx; min-width: 60rpx; text-align: center; }
</style>
