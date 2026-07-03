<template>
  <view class="container">
    <!-- 地址列表 -->
    <view v-if="addressList.length > 0" class="address-list">
      <view
        class="address-card" v-for="(addr, i) in addressList" :key="addr.id"
        :class="{ active: addr.isDefault }"
      >
        <view class="addr-header">
          <view class="addr-user">
            <text class="addr-name">{{ addr.name }}</text>
            <text class="addr-phone">{{ addr.phone }}</text>
            <wd-tag v-if="addr.isDefault" type="primary" size="small" round>默认</wd-tag>
          </view>
          <view class="addr-actions">
            <wd-icon name="edit" size="20" color="#667eea" :data-index="i" @tap="handleEditClick" />
            <wd-icon name="delete" size="20" color="#f5576c" :data-index="i" @tap="handleDeleteClick" />
          </view>
        </view>
        <text class="addr-detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</text>
        <view v-if="!addr.isDefault" class="addr-set-default" :data-index="i" @tap="handleSetDefaultClick">
          <wd-icon name="check-circle" size="16" color="#999" />
          <text>设为默认</text>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <wd-icon name="location" size="80" color="#ddd" />
      <text class="empty-text">暂无收货地址</text>
      <text class="empty-tip">添加地址方便您购物</text>
    </view>

    <!-- 添加按钮 -->
    <view class="add-btn">
      <wd-button type="primary" block round @tap="addAddress">
        <wd-icon name="add" size="18" color="#fff" /> 新增地址
      </wd-button>
    </view>

    <!-- 地址编辑弹窗 -->
    <wd-popup v-model="showEditor" position="bottom" custom-style="border-radius: 24rpx 24rpx 0 0; max-height: 80vh;">
      <view class="editor">
        <view class="editor-header">
          <text class="editor-title">{{ editingIndex >= 0 ? '编辑地址' : '新增地址' }}</text>
          <wd-icon name="close" size="22" @tap="closeEditor" />
        </view>

        <wd-cell-group border>
          <wd-cell title="收货人" is-link>
            <template #value>
              <input class="cell-input" v-model="form.name" placeholder="请输入收货人" />
            </template>
          </wd-cell>
          <wd-cell title="手机号" is-link>
            <template #value>
              <input class="cell-input" v-model="form.phone" type="number" placeholder="请输入手机号" maxlength="11" />
            </template>
          </wd-cell>
          <wd-cell title="所在地区" :value="form.province + form.city + form.district || '请选择'" is-link @tap="chooseRegion" />
          <wd-cell title="详细地址">
            <template #value>
              <input class="cell-input" v-model="form.detail" placeholder="街道、楼栋、门牌号等" />
            </template>
          </wd-cell>
          <wd-cell title="设为默认地址">
            <template #value>
              <wd-switch v-model="form.isDefault" size="24px" />
            </template>
          </wd-cell>
        </wd-cell-group>

        <view class="editor-footer">
          <wd-button type="primary" block round @tap="saveAddress">保存地址</wd-button>
        </view>
      </view>
    </wd-popup>
  </view>
</template>

<script setup>
const showEditor = ref(false)
const editingIndex = ref(-1)

const form = ref({
  name: '', phone: '', province: '', city: '', district: '', detail: '', isDefault: false
})

const addressList = ref([
  { id: 1, name: '张三', phone: '138****8888', province: '上海市', city: '上海市', district: '浦东新区', detail: '张江高科技园区xxx号', isDefault: true },
  { id: 2, name: '李四', phone: '139****9999', province: '北京市', city: '北京市', district: '朝阳区', detail: '望京xxx大厦', isDefault: false },
  { id: 3, name: '王五', phone: '137****7777', province: '浙江省', city: '杭州市', district: '西湖区', detail: '文一西路xxx号', isDefault: false },
])

const closeEditor = () => { showEditor.value = false }

let nextId = 4

const handleEditClick = (e) => {
  const index = Number(e?.currentTarget?.dataset?.index || 0)
  editAddress(index)
}
const handleDeleteClick = (e) => {
  const index = Number(e?.currentTarget?.dataset?.index || 0)
  deleteAddress(index)
}
const handleSetDefaultClick = (e) => {
  const index = Number(e?.currentTarget?.dataset?.index || 0)
  setDefault(index)
}

const addAddress = () => {
  editingIndex.value = -1
  form.value = { name: '', phone: '', province: '', city: '', district: '', detail: '', isDefault: false }
  showEditor.value = true
}

const editAddress = (index) => {
  editingIndex.value = index
  form.value = { ...addressList.value[index] }
  showEditor.value = true
}

const deleteAddress = (index) => {
  uni.showModal({
    title: '删除地址',
    content: '确定删除该收货地址吗？',
    success: (res) => {
      if (res.confirm) {
        addressList.value.splice(index, 1)
        uni.showToast({ title: '已删除', icon: 'success' })
      }
    }
  })
}

const setDefault = (index) => {
  addressList.value.forEach((a, i) => { a.isDefault = (i === index) })
  uni.showToast({ title: '已设为默认', icon: 'success' })
}

const chooseRegion = () => {
  uni.showToast({ title: '地区选择器（待实现）', icon: 'none' })
  // 模拟选择
  if (!form.value.province) {
    form.value.province = '广东省'
    form.value.city = '深圳市'
    form.value.district = '南山区'
  }
}

const saveAddress = () => {
  if (!form.value.name) return uni.showToast({ title: '请输入收货人', icon: 'none' })
  if (!form.value.phone) return uni.showToast({ title: '请输入手机号', icon: 'none' })
  if (!form.value.detail) return uni.showToast({ title: '请输入详细地址', icon: 'none' })

  if (form.value.isDefault) {
    addressList.value.forEach(a => { a.isDefault = false })
  }

  if (editingIndex.value >= 0) {
    addressList.value[editingIndex.value] = { ...form.value }
    uni.showToast({ title: '已修改', icon: 'success' })
  } else {
    addressList.value.push({ ...form.value, id: nextId++ })
    uni.showToast({ title: '已添加', icon: 'success' })
  }
  showEditor.value = false
}
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 160rpx; }
.address-list { padding: 16rpx 24rpx; }
.address-card {
  background: #fff; border-radius: 16rpx; padding: 24rpx;
  margin-bottom: 16rpx; border: 2rpx solid transparent;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.04);
  &.active { border-color: #667eea; }
}
.addr-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.addr-user { display: flex; align-items: center; gap: 16rpx; }
.addr-name { font-size: 30rpx; font-weight: 600; color: #333; }
.addr-phone { font-size: 26rpx; color: #666; }
.addr-actions { display: flex; gap: 24rpx; }
.addr-detail { font-size: 26rpx; color: #666; line-height: 1.6; }
.addr-set-default {
  display: flex; align-items: center; gap: 8rpx; margin-top: 16rpx;
  padding-top: 16rpx; border-top: 1rpx solid #f5f5f5;
  text { font-size: 24rpx; color: #999; }
}
.empty { display: flex; flex-direction: column; align-items: center; padding: 160rpx 0; }
.empty-text { font-size: 30rpx; color: #999; margin-top: 24rpx; }
.empty-tip { font-size: 24rpx; color: #ccc; margin-top: 8rpx; }
.add-btn { position: fixed; bottom: 0; left: 0; right: 0; padding: 24rpx 32rpx; padding-bottom: calc(24rpx + env(safe-area-inset-bottom)); background: #fff; box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.06); }
.editor { padding: 32rpx; }
.editor-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24rpx; }
.editor-title { font-size: 32rpx; font-weight: 600; }
.cell-input { font-size: 28rpx; text-align: right; flex: 1; }
.editor-footer { margin-top: 32rpx; }
</style>
