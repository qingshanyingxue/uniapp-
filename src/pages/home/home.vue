<template>
  <view class="container">
    <view class="header">
      <wd-search placeholder="搜索组件" @search="onSearch" />
    </view>

    <BigCard title="接口测试" icon="link" tag="Mock">
      <view class="env-info">
        <text class="env-label">当前环境</text>
        <text class="env-value" :class="'env-' + currentEnv">{{ currentEnv }} ({{ apiBaseUrl }})</text>
      </view>
      <view class="btn-row" style="margin-top: 16rpx;">
        <wd-button size="small" type="primary" @tap="testApiEnv" :loading="loadingEnv">/api/env</wd-button>
        <wd-button size="small" type="success" @tap="testApiUser" :loading="loadingUser">/api/user</wd-button>
        <wd-button size="small" type="warning" @tap="testApiGoods" :loading="loadingGoods">/api/goods</wd-button>
        <wd-button size="small" plain @tap="testApiPost">POST测试</wd-button>
      </view>
      <view v-if="apiResult" class="api-result">
        <text class="api-result-text">{{ apiResult }}</text>
      </view>
    </BigCard>

    <BigCard title="Toast 提示" icon="notification">
      <view class="btn-row">
        <wd-button size="small" @tap="showToastSuccess">成功</wd-button>
        <wd-button size="small" type="error" @tap="showToastError">失败</wd-button>
        <wd-button size="small" type="warning" @tap="showToastWarning">警告</wd-button>
        <wd-button size="small" plain @tap="showToastInfo">信息</wd-button>
        <wd-button size="small" @tap="handleLoading">Loading</wd-button>
      </view>
    </BigCard>

    <BigCard title="数据概览" icon="chart-trending" tag="今日">
      <view class="stat-grid">
        <view class="stat-item" v-for="s in stats" :key="s.label">
          <text class="stat-value" :style="{ color: s.color }">{{ s.value }}</text>
          <text class="stat-label">{{ s.label }}</text>
        </view>
      </view>
      <template #extra>
        <wd-badge :value="3" />
      </template>
      <template #footer>
        <view class="card-footer">
          <text class="footer-text">更新于 {{ updateTime }}</text>
          <wd-button size="small" plain @tap="refreshData">刷新</wd-button>
        </view>
      </template>
    </BigCard>

    <BigCard title="通知卡片" icon="bell" clickable @tap="handleNoticeClick">
      <view class="notice-list">
        <view class="notice-item" v-for="n in notices" :key="n.id">
          <wd-badge :is-dot="!n.read" />
          <view class="notice-content">
            <text class="notice-title">{{ n.title }}</text>
            <text class="notice-time">{{ n.time }}</text>
          </view>
        </view>
      </view>
    </BigCard>

    <view class="section-header">
      <text class="section-title">功能入口</text>
      <wd-tag round type="primary" size="small">5 项</wd-tag>
    </view>

    <view class="small-card-list">
      <SmallCard
        title="CDN 演示"
        desc="axios + dayjs + wot-design"
        icon="link"
        icon-color="#667eea"
        @tap="goCdnDemo"
      />
      <SmallCard
        v-for="item in features"
        :key="item.title"
        :title="item.title"
        :desc="item.desc"
        :icon="item.icon"
        :icon-color="item.color"
        :data-title="item.title"
        @tap="handleFeatureClick"
      />
    </view>

    <BigCard title="按钮组件" icon="apps">
      <view class="demo-row">
        <text class="demo-label">基础类型</text>
        <view class="btn-row">
          <wd-button size="small">默认</wd-button>
          <wd-button size="small" type="primary">主要</wd-button>
          <wd-button size="small" type="success">成功</wd-button>
          <wd-button size="small" type="warning">警告</wd-button>
          <wd-button size="small" type="error">危险</wd-button>
        </view>
      </view>
      <view class="demo-row">
        <text class="demo-label">朴素按钮</text>
        <view class="btn-row">
          <wd-button size="small" plain type="primary">主要</wd-button>
          <wd-button size="small" plain type="success">成功</wd-button>
          <wd-button size="small" plain type="warning">警告</wd-button>
        </view>
      </view>
      <view class="demo-row">
        <text class="demo-label">圆角 禁用</text>
        <view class="btn-row">
          <wd-button size="small" round type="primary">圆角</wd-button>
          <wd-button size="small" disabled>禁用</wd-button>
          <wd-button size="small" loading type="primary">加载中</wd-button>
        </view>
      </view>
    </BigCard>

    <BigCard title="标签 徽标" icon="bookmark">
      <view class="demo-row">
        <text class="demo-label">标签</text>
        <view class="btn-row">
          <wd-tag type="primary">主要</wd-tag>
          <wd-tag type="success">成功</wd-tag>
          <wd-tag type="warning">警告</wd-tag>
          <wd-tag type="error">危险</wd-tag>
          <wd-tag round type="primary">圆角</wd-tag>
          <wd-tag mark type="primary">标记</wd-tag>
        </view>
      </view>
      <view class="demo-row">
        <text class="demo-label">徽标</text>
        <view class="badge-row">
          <wd-badge :value="5">
            <wd-button size="small">消息</wd-button>
          </wd-badge>
          <wd-badge :value="99" :max="99">
            <wd-button size="small">通知</wd-button>
          </wd-badge>
          <wd-badge is-dot>
            <wd-button size="small">红点</wd-button>
          </wd-badge>
        </view>
      </view>
    </BigCard>

    <BigCard title="Cell 单元格" icon="list">
      <wd-cell-group border>
        <wd-cell title="个人信息" value="张三" is-link @tap="handleUserInfoClick" />
        <wd-cell title="手机号" value="138****8888" />
        <wd-cell title="消息通知" is-link>
          <template #icon>
            <wd-badge :value="6">
              <wd-icon name="notification" size="18px" />
            </wd-badge>
          </template>
        </wd-cell>
        <wd-cell title="深色模式">
          <wd-switch v-model="darkMode" size="24px" @change="onDarkModeChange" />
        </wd-cell>
      </wd-cell-group>
    </BigCard>

    <BigCard title="进度 加载" icon="loading">
      <view class="demo-row">
        <text class="demo-label">进度条</text>
        <wd-progress :percentage="progress" />
        <view class="btn-row" style="margin-top: 16rpx;">
          <wd-button size="small" @tap="addProgress">+10%</wd-button>
          <wd-button size="small" plain @tap="subProgress">-10%</wd-button>
          <wd-button size="small" type="primary" @tap="resetProgress">重置</wd-button>
        </view>
      </view>
      <view class="demo-row">
        <text class="demo-label">加载动画</text>
        <view class="loading-row">
          <wd-loading type="outline" />
          <wd-loading type="ring" color="#f5576c" />
          <wd-loading type="circle" color="#667eea" />
        </view>
      </view>
    </BigCard>

    <BigCard title="弹窗 操作" icon="chat-dot-square">
      <view class="btn-row">
        <wd-button size="small" @tap="handleConfirm">确认弹窗</wd-button>
        <wd-button size="small" plain @tap="handleActionSheet">操作菜单</wd-button>
      </view>
    </BigCard>

    <view class="section-header">
      <text class="section-title">分包模块</text>
      <wd-tag round type="primary" size="small">3 个分包</wd-tag>
    </view>

    <view class="small-card-list">
      <SmallCard title="商品模块" desc="列表/详情/规格选择" icon="goods" icon-color="#f5576c" @tap="goGoodsList" />
      <SmallCard title="用户模块" desc="资料/设置/地址管理" icon="person" icon-color="#667eea" @tap="goUserProfile" />
      <SmallCard title="营销活动" desc="优惠券/每日签到" icon="coupon" icon-color="#43e97b" @tap="goCoupon" />
    </view>

    <view class="section-header">
      <text class="section-title">推荐内容</text>
      <wd-tag round type="success" size="small">热</wd-tag>
    </view>

    <view class="small-card-list">
      <SmallCard
        v-for="item in listData"
        :key="item.id"
        :title="item.title"
        :desc="item.desc"
        :icon="item.icon"
        :icon-color="item.color"
        @tap="handleDetailClick"
        :data-id="item.id"
      >
        <template #right>
          <wd-tag size="small" :type="item.tagType">{{ item.tag }}</wd-tag>
        </template>
      </SmallCard>
    </view>

    <view style="height: 40rpx;" />
  </view>
</template>

<script setup>
import { get, post } from '@/utils/request'
import { env } from '@/config/env'

const currentEnv = env.appEnv
const apiBaseUrl = env.apiBaseUrl

// ---- 接口测试状态 ----
const loadingEnv = ref(false)
const loadingUser = ref(false)
const loadingGoods = ref(false)
const apiResult = ref('')

const showResult = (data) => {
  apiResult.value = JSON.stringify(data, null, 2)
}

const testApiEnv = async () => {
  loadingEnv.value = true
  try {
    const data = await get('/api/env')
    toast.success(`环境: ${data.env}`)
    showResult(data)
  } catch (e) { toast.error(e.message) }
  loadingEnv.value = false
}

const testApiUser = async () => {
  loadingUser.value = true
  try {
    const data = await get('/api/user/info')
    toast.success(`用户: ${data.nickname}`)
    showResult(data)
  } catch (e) { toast.error(e.message) }
  loadingUser.value = false
}

const testApiGoods = async () => {
  loadingGoods.value = true
  try {
    const data = await get('/api/goods/list')
    toast.success(`商品: ${data.total}个`)
    showResult(data)
  } catch (e) { toast.error(e.message) }
  loadingGoods.value = false
}

const testApiPost = async () => {
  try {
    const data = await post('/api/test', { name: '测试数据', time: Date.now() })
    toast.success('POST 成功')
    showResult(data)
  } catch (e) { toast.error(e.message) }
}

// 简易 Toast 封装（基于 uni.showToast）
const toast = {
  success: (msg) => uni.showToast({ title: msg, icon: 'success' }),
  error: (msg) => uni.showToast({ title: msg, icon: 'error' }),
  info: (msg) => uni.showToast({ title: msg, icon: 'none' }),
  warning: (msg) => uni.showToast({ title: msg, icon: 'none' }),
  loading: (msg) => uni.showLoading({ title: msg }),
  close: () => uni.hideLoading(),
  show: (opts) => uni.showToast({ title: opts.msg, icon: 'none' }),
}

const stats = ref([
  { label: '访问量', value: '12.5k', color: '#667eea' },
  { label: '新增用户', value: '368', color: '#f5576c' },
  { label: '订单数', value: '89', color: '#43e97b' },
  { label: '转化率', value: '6.2%', color: '#4facfe' },
])
const updateTime = ref('09:00')
const notices = ref([
  { id: 1, title: '系统升级通知', time: '10 分钟前', read: false },
  { id: 2, title: '新订单提醒', time: '30 分钟前', read: false },
  { id: 3, title: '周报已生成', time: '2 小时前', read: true },
])
const features = ref([
  { title: '扫一扫', desc: '扫描二维码', icon: 'scan', color: '#4facfe' },
  { title: '收付款', desc: '二维码转账', icon: 'goods', color: '#f5576c' },
  { title: '卡包', desc: '优惠券', icon: 'coupon', color: '#667eea' },
  { title: '出行', desc: '公交地铁', icon: 'location', color: '#43e97b' },
])
const darkMode = ref(false)
const progress = ref(40)
const listData = ref([
  { id: 1, title: 'UniApp 跨端', desc: '一套代码多端运行', icon: 'link', color: '#667eea', tag: '推荐', tagType: 'primary' },
  { id: 2, title: 'Composition API', desc: 'Vue3 setup', icon: 'check-circle', color: '#f5576c', tag: '热门', tagType: 'error' },
  { id: 3, title: 'wot-design-uni', desc: '高质量UI', icon: 'star', color: '#4facfe', tag: '精选', tagType: 'warning' },
  { id: 4, title: '工具封装', desc: 'request等', icon: 'setting', color: '#43e97b', tag: '实用', tagType: 'success' },
])

const onSearch = (val) => { toast.info('搜索：' + val) }
const showToastSuccess = () => { toast.success('操作成功') }
const showToastError = () => { toast.error('操作失败') }
const showToastWarning = () => { toast.warning('请注意') }
const showToastInfo = () => { toast.info('普通提示') }
const handleNoticeClick = () => { toast.info('点击了通知卡片') }
const handleUserInfoClick = () => { toast.info('个人信息') }
const resetProgress = () => { progress.value = 0 }
const goGoodsList = () => { goSubPkg('/subpkg-goods/list/list') }
const goUserProfile = () => { goSubPkg('/subpkg-user/profile/profile') }
const goCoupon = () => { goSubPkg('/subpkg-activity/coupon/coupon') }
const goCdnDemo = () => { uni.navigateTo({ url: '/pages/demo/cdn-demo' }) }
const handleDetailClick = (e) => {
  const id = e?.currentTarget?.dataset?.id || 1
  goDetail(id)
}
const handleLoading = () => {
  toast.loading('加载中...')
  setTimeout(function() { toast.close() }, 2000)
}
const refreshData = () => {
  var now = new Date()
  updateTime.value = now.getHours() + ':' + now.getMinutes()
  toast.success('已刷新')
}
const handleFeatureClick = (e) => {
  const title = e?.currentTarget?.dataset?.title || '功能'
  toast.show({ msg: '点击了' + title, iconName: 'success' })
}
const onDarkModeChange = (val) => { toast.info('深色模式：' + (val ? '开' : '关')) }
const addProgress = () => { if (progress.value < 100) progress.value += 10 }
const subProgress = () => { if (progress.value > 0) progress.value -= 10 }
const handleConfirm = () => {
  uni.showModal({
    title: '提示',
    content: '确定执行该操作吗？',
    success: function(res) {
      if (res.confirm) toast.success('已确认')
      else toast.info('已取消')
    }
  })
}
const handleActionSheet = () => {
  uni.showActionSheet({
    itemList: ['拍照', '从相册选择', '从文件中选择'],
    success: function(res) { toast.info('选择了第 ' + (res.tapIndex + 1) + ' 项') }
  })
}
const goDetail = (id) => { uni.navigateTo({ url: '/pages/index/index?id=' + id }) }
const goSubPkg = (url) => { uni.navigateTo({ url }) }
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; padding-bottom: 20rpx; }
.header { padding: 20rpx 24rpx; }
.stat-grid {
  display: flex; justify-content: space-between;
  .stat-item { text-align: center; flex: 1; }
  .stat-value { font-size: 36rpx; font-weight: 700; display: block; }
  .stat-label { font-size: 22rpx; color: #999; margin-top: 8rpx; display: block; }
}
.card-footer {
  display: flex; align-items: center; justify-content: space-between;
  .footer-text { font-size: 24rpx; color: #999; }
}
.notice-list { display: flex; flex-direction: column; gap: 20rpx; }
.notice-item { display: flex; align-items: center; gap: 16rpx; }
.notice-content { flex: 1; display: flex; justify-content: space-between; }
.notice-title { font-size: 28rpx; color: #333; }
.notice-time { font-size: 22rpx; color: #bbb; }
.section-header { display: flex; align-items: center; gap: 12rpx; padding: 24rpx 32rpx 0; }
.section-title { font-size: 32rpx; font-weight: 600; color: #1a1a1a; }
.small-card-list { padding: 16rpx 24rpx; display: flex; flex-direction: column; gap: 16rpx; }
.demo-row { margin-bottom: 24rpx; &:last-child { margin-bottom: 0; } }
.demo-label { font-size: 24rpx; color: #999; display: block; margin-bottom: 16rpx; }
.btn-row { display: flex; flex-wrap: wrap; gap: 16rpx; }
.badge-row { display: flex; align-items: center; gap: 40rpx; }
.loading-row { display: flex; align-items: center; gap: 40rpx; }
.env-info { display: flex; align-items: center; gap: 12rpx; flex-wrap: wrap; }
.env-label { font-size: 24rpx; color: #999; }
.env-value { font-size: 24rpx; font-weight: 600; word-break: break-all; }
.env-value.env-development { color: #4facfe; }
.env-value.env-staging { color: #f0a500; }
.env-value.env-production { color: #43e97b; }
.api-result {
  margin-top: 16rpx; padding: 16rpx; background: #f8f9fa; border-radius: 12rpx;
  max-height: 400rpx; overflow: auto;
}
.api-result-text { font-size: 22rpx; color: #666; white-space: pre-wrap; word-break: break-all; font-family: monospace; }
</style>
