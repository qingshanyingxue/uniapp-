<template>
  <view class="container">
    <!-- 头像区域 -->
    <view class="avatar-section">
      <view class="avatar" @tap="changeAvatar">
        <image :src="userInfo.avatar" mode="aspectFill" />
        <view class="avatar-edit">
          <wd-icon name="camera" size="16" color="#fff" />
        </view>
      </view>
      <text class="avatar-tip">点击更换头像</text>
    </view>

    <!-- 基本信息 -->
    <view class="section">
      <view class="section-title">基本信息</view>
      <wd-cell-group border>
        <wd-cell title="昵称" :value="userInfo.nickname" is-link @tap="editNickname" />
        <wd-cell title="性别" is-link @tap="openGenderPicker">
          <template #value>
            <wd-tag :type="userInfo.gender === '男' ? 'primary' : 'error'" size="small" round>{{ userInfo.gender }}</wd-tag>
          </template>
        </wd-cell>
        <wd-cell title="生日" :value="userInfo.birthday" is-link @tap="editBirthday" />
        <wd-cell title="手机号" :value="userInfo.phone" is-link @tap="editPhone" />
      </wd-cell-group>
    </view>

    <!-- 详细资料 -->
    <view class="section">
      <view class="section-title">详细资料</view>
      <wd-cell-group border>
        <wd-cell title="邮箱" :value="userInfo.email || '未设置'" is-link @tap="editEmail" />
        <wd-cell title="个性签名" :value="userInfo.bio || '未设置'" is-link @tap="editBio" />
        <wd-cell title="所在城市" :value="userInfo.city || '未设置'" is-link @tap="editCity" />
      </wd-cell-group>
    </view>

    <!-- 账号安全 -->
    <view class="section">
      <view class="section-title">账号安全</view>
      <wd-cell-group border>
        <wd-cell title="实名认证" is-link>
          <template #value>
            <wd-tag type="success" size="small" round>已认证</wd-tag>
          </template>
        </wd-cell>
        <wd-cell title="绑定微信" is-link>
          <template #value>
            <wd-tag type="success" size="small" round>已绑定</wd-tag>
          </template>
        </wd-cell>
        <wd-cell title="修改密码" is-link @tap="changePassword" />
      </wd-cell-group>
    </view>

    <!-- 保存按钮 -->
    <view class="save-btn">
      <wd-button type="primary" block round @tap="saveProfile">保存修改</wd-button>
    </view>

    <!-- 性别选择弹窗 -->
    <wd-popup v-model="showGenderPicker" position="bottom" custom-style="border-radius: 24rpx 24rpx 0 0;">
      <view class="gender-picker">
        <text class="picker-title">选择性别</text>
        <view class="picker-options">
          <wd-tag
            v-for="g in ['男', '女', '保密']" :key="g"
            :type="userInfo.gender === g ? 'primary' : 'default'"
            round size="large" plain
            :data-g="g"
            @tap="handleGenderSelect"
          >{{ g }}</wd-tag>
        </view>
      </view>
    </wd-popup>
  </view>
</template>

<script setup>
const showGenderPicker = ref(false)

const userInfo = ref({
  avatar: '/static/logo.png',
  nickname: '微信用户',
  gender: '男',
  birthday: '1995-06-15',
  phone: '138****8888',
  email: 'user@example.com',
  bio: '生活不止眼前的代码',
  city: '上海',
})

const changeAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      userInfo.value.avatar = res.tempFilePaths[0]
      uni.showToast({ title: '头像已更换', icon: 'success' })
    }
  })
}

const openGenderPicker = () => { showGenderPicker.value = true }
const editNickname = () => { editField('nickname', '昵称') }
const editBirthday = () => { editField('birthday', '生日') }
const editPhone = () => { editField('phone', '手机号') }
const editEmail = () => { editField('email', '邮箱') }
const editBio = () => { editField('bio', '个性签名') }
const editCity = () => { editField('city', '所在城市') }

const editField = (field, label) => {
  uni.showModal({
    title: '修改' + label,
    editable: true,
    placeholderText: '请输入' + label,
    content: userInfo.value[field] || '',
    success: (res) => {
      if (res.confirm && res.content !== undefined) {
        userInfo.value[field] = res.content
      }
    }
  })
}

const handleGenderSelect = (e) => {
  const g = e?.currentTarget?.dataset?.g || '男'
  selectGender(g)
}

const selectGender = (g) => {
  userInfo.value.gender = g
  showGenderPicker.value = false
}

const changePassword = () => {
  uni.navigateTo({ url: '/subpkg-user/settings/settings' })
}

const saveProfile = () => {
  uni.showLoading({ title: '保存中...' })
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({ title: '保存成功', icon: 'success' })
  }, 1000)
}
</script>

<style lang="scss" scoped>
.container { background: #f5f6fa; min-height: 100vh; padding-bottom: 40rpx; }
.avatar-section {
  background: #fff; padding: 48rpx 0; display: flex;
  flex-direction: column; align-items: center; margin-bottom: 16rpx;
}
.avatar {
  width: 160rpx; height: 160rpx; border-radius: 50%;
  overflow: hidden; position: relative; background: #f0f0f0;
  image { width: 100%; height: 100%; }
}
.avatar-edit {
  position: absolute; bottom: 0; right: 0;
  width: 48rpx; height: 48rpx; border-radius: 50%;
  background: rgba(0,0,0,0.5); display: flex;
  align-items: center; justify-content: center;
}
.avatar-tip { font-size: 24rpx; color: #999; margin-top: 16rpx; }
.section { margin-bottom: 16rpx; }
.section-title { font-size: 26rpx; color: #999; padding: 24rpx 32rpx 12rpx; }
.save-btn { padding: 40rpx 32rpx; }
.gender-picker { padding: 40rpx 32rpx; }
.picker-title { font-size: 32rpx; font-weight: 600; display: block; margin-bottom: 32rpx; }
.picker-options { display: flex; gap: 24rpx; }
</style>
