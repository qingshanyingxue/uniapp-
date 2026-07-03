<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <wd-search v-model="keyword" placeholder="搜索商品" @search="onSearch" @clear="onClear" />
    </view>

    <!-- 分类标签 -->
    <view class="tabs">
      <wd-tabs v-model="activeTab" @change="onTabChange">
        <wd-tab v-for="tab in tabs" :key="tab.value" :name="tab.value" :title="tab.label" />
      </wd-tabs>
    </view>

    <!-- 商品列表 -->
    <view class="goods-list">
      <view class="goods-item" v-for="item in filteredList" :key="item.id" :data-id="item.id" @tap="handleGoodsClick">
        <view class="goods-img">
          <image :src="item.img" mode="aspectFill" />
          <wd-tag v-if="item.tag" class="goods-tag" type="error" size="small">{{ item.tag }}</wd-tag>
        </view>
        <view class="goods-info">
          <text class="goods-title">{{ item.title }}</text>
          <text class="goods-desc">{{ item.desc }}</text>
          <view class="goods-bottom">
            <view class="goods-price">
              <text class="price-symbol">¥</text>
              <text class="price-num">{{ item.price }}</text>
              <text v-if="item.originalPrice" class="price-original">¥{{ item.originalPrice }}</text>
            </view>
            <text class="goods-sales">已售 {{ item.sales }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-if="filteredList.length === 0" class="empty">
      <wd-icon name="goods" size="80" color="#ddd" />
      <text class="empty-text">暂无相关商品</text>
    </view>

    <!-- 加载更多 -->
    <view v-if="filteredList.length > 0" class="load-more">
      <wd-loading v-if="loading" />
      <text v-else class="load-text">{{ noMore ? '没有更多了' : '上拉加载更多' }}</text>
    </view>
  </view>
</template>

<script setup>
const keyword = ref('')
const activeTab = ref('all')
const loading = ref(false)
const noMore = ref(false)

const tabs = ref([
  { label: '全部', value: 'all' },
  { label: '新品', value: 'new' },
  { label: '热销', value: 'hot' },
  { label: '优惠', value: 'sale' },
])

const goodsList = ref([
  { id: 1, title: '无线蓝牙耳机 Pro', desc: '主动降噪 40h续航', price: '299', originalPrice: '499', sales: '2.3k', img: '/static/logo.png', tag: '新品', category: 'new' },
  { id: 2, title: '智能手表 S9', desc: '血氧监测 运动追踪', price: '599', originalPrice: '899', sales: '1.8k', img: '/static/logo.png', tag: '热卖', category: 'hot' },
  { id: 3, title: '便携充电宝 20000mAh', desc: '22.5W快充 超薄机身', price: '89', originalPrice: '149', sales: '5.6k', img: '/static/logo.png', tag: '特价', category: 'sale' },
  { id: 4, title: '机械键盘 青轴', desc: 'RGB背光 87键紧凑', price: '199', originalPrice: '', sales: '892', img: '/static/logo.png', tag: '', category: 'new' },
  { id: 5, title: 'USB-C 扩展坞', desc: '8合1 4K投屏', price: '159', originalPrice: '259', sales: '3.2k', img: '/static/logo.png', tag: '优惠', category: 'sale' },
  { id: 6, title: '桌面台灯 护眼版', desc: '无蓝光 三档调光', price: '79', originalPrice: '', sales: '1.5k', img: '/static/logo.png', tag: '', category: 'hot' },
  { id: 7, title: '运动水杯 大容量', desc: 'Tritan材质 1.5L', price: '49', originalPrice: '79', sales: '4.1k', img: '/static/logo.png', tag: '热卖', category: 'hot' },
  { id: 8, title: '数据线三合一', desc: '编织耐折 1.5米', price: '29', originalPrice: '49', sales: '8.9k', img: '/static/logo.png', tag: '特价', category: 'sale' },
])

const filteredList = computed(() => {
  let list = goodsList.value
  if (activeTab.value !== 'all') {
    list = list.filter(g => g.category === activeTab.value)
  }
  if (keyword.value) {
    const kw = keyword.value.toLowerCase()
    list = list.filter(g => g.title.toLowerCase().includes(kw) || g.desc.toLowerCase().includes(kw))
  }
  return list
})

const onSearch = (val) => { keyword.value = val }
const onClear = () => { keyword.value = '' }
const onTabChange = ({ name }) => { activeTab.value = name }

const handleGoodsClick = (e) => {
  const id = e?.currentTarget?.dataset?.id || 1
  goDetail(id)
}

const goDetail = (id) => {
  uni.navigateTo({ url: '/subpkg-goods/detail/detail?id=' + id })
}

// 下拉刷新
onPullDownRefresh(() => {
  setTimeout(() => {
    uni.showToast({ title: '已刷新', icon: 'success' })
    uni.stopPullDownRefresh()
  }, 1000)
})

// 上拉加载更多
onReachBottom(() => {
  if (noMore.value || loading.value) return
  loading.value = true
  setTimeout(() => {
    loading.value = false
    noMore.value = true
  }, 1000)
})
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 40rpx; }
.search-bar { padding: 16rpx 24rpx; background: #fff; }
.tabs { background: #fff; margin-bottom: 16rpx; }
.goods-list { padding: 0 24rpx; }
.goods-item {
  display: flex; background: #fff; border-radius: 16rpx;
  padding: 24rpx; margin-bottom: 16rpx; gap: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04);
}
.goods-img {
  width: 200rpx; height: 200rpx; border-radius: 12rpx;
  overflow: hidden; flex-shrink: 0; position: relative;
  background: #f0f0f0;
  image { width: 100%; height: 100%; }
  .goods-tag { position: absolute; top: 8rpx; left: 8rpx; }
}
.goods-info { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.goods-title { font-size: 28rpx; font-weight: 600; color: #333; line-height: 1.4; }
.goods-desc { font-size: 24rpx; color: #999; margin-top: 8rpx; }
.goods-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 16rpx; }
.goods-price { display: flex; align-items: baseline; }
.price-symbol { font-size: 24rpx; color: #f5576c; font-weight: 600; }
.price-num { font-size: 36rpx; color: #f5576c; font-weight: 700; margin-left: 2rpx; }
.price-original { font-size: 22rpx; color: #ccc; text-decoration: line-through; margin-left: 12rpx; }
.goods-sales { font-size: 22rpx; color: #bbb; }
.empty { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; }
.empty-text { font-size: 28rpx; color: #999; margin-top: 20rpx; }
.load-more { display: flex; justify-content: center; padding: 30rpx 0; }
.load-text { font-size: 24rpx; color: #bbb; }
</style>
