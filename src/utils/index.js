/**
 * UniApp 常用方法统一封装
 * 导出所有工具函数，方便页面按需引入
 */

// ============================================================
//  路由导航
// ============================================================

/**
 * 保留当前页，跳转到新页面（最多跳转 10 层）
 * @param {string} url - 页面路径，可携带参数
 */
export const navigateTo = (url) => {
  uni.navigateTo({ url })
}

/**
 * 关闭当前页，返回上一页或打开新页面（不会增加页面栈深度）
 * @param {string} url - 页面路径
 */
export const redirectTo = (url) => {
  uni.redirectTo({ url })
}

/**
 * 跳转到 tabBar 页面（自动关闭其他非 tabBar 页面）
 * @param {string} url - tabBar 页面路径（不含参数）
 */
export const switchTab = (url) => {
  uni.switchTab({ url })
}

/**
 * 返回上一页
 * @param {number} [delta=1] - 返回的层数
 */
export const navigateBack = (delta = 1) => {
  uni.navigateBack({ delta })
}

/**
 * 关闭所有页面，打开某个页面
 * @param {string} url - 页面路径
 */
export const reLaunch = (url) => {
  uni.reLaunch({ url })
}

// ============================================================
//  消息提示
// ============================================================

/**
 * 轻提示（Toast）
 * @param {string} title - 提示文字
 * @param {Object} [options] - 其他配置项
 */
export const showToast = (title, options = {}) => {
  uni.showToast({
    title,
    icon: 'none',
    duration: 2000,
    ...options,
  })
}

/**
 * 成功提示（带 ✓ 图标）
 * @param {string} title
 */
export const showSuccess = (title) => {
  uni.showToast({ title, icon: 'success' })
}

/**
 * 加载中提示
 * @param {string} [title='加载中...'] - 提示文字
 * @param {boolean} [mask=true] - 是否显示遮罩
 */
export const showLoading = (title = '加载中...', mask = true) => {
  uni.showLoading({ title, mask })
}

/** 隐藏加载中提示 */
export const hideLoading = () => {
  uni.hideLoading()
}

/**
 * 确认弹窗（Promise 封装）
 * @param {string} content - 弹窗内容
 * @param {string} [title='提示'] - 弹窗标题
 * @returns {Promise<boolean>} 确认返回 true，取消返回 false
 */
export const showConfirm = (content, title = '提示') => {
  return new Promise((resolve) => {
    uni.showModal({
      title,
      content,
      success: (res) => resolve(!!res.confirm),
    })
  })
}

/**
 * 显示操作菜单（Promise 封装）
 * @param {string[]} items - 菜单选项文字数组
 * @returns {Promise<number>} 选中项索引，取消返回 -1
 */
export const showActionSheet = (items) => {
  return new Promise((resolve) => {
    uni.showActionSheet({
      itemList: items,
      success: (res) => resolve(res.tapIndex),
      fail: () => resolve(-1),
    })
  })
}

// ============================================================
//  本地存储（同步）
// ============================================================

/**
 * 存储数据到本地
 * @param {string} key
 * @param {*} value
 */
export const setStorage = (key, value) => {
  uni.setStorageSync(key, value)
}

/**
 * 从本地读取数据
 * @param {string} key
 * @returns {*}
 */
export const getStorage = (key) => {
  return uni.getStorageSync(key)
}

/**
 * 删除本地某个 key
 * @param {string} key
 */
export const removeStorage = (key) => {
  uni.removeStorageSync(key)
}

/** 清空本地所有存储 */
export const clearStorage = () => {
  uni.clearStorageSync()
}

// ============================================================
//  设备与系统信息
// ============================================================

/** 获取系统信息（同步） */
export const getSystemInfo = () => {
  return uni.getSystemInfoSync()
}

/** 获取状态栏高度（px） */
export const getStatusBarHeight = () => {
  return getSystemInfo().statusBarHeight || 0
}

/**
 * 让手机震动（短振）
 * @param {string} [type='short'] - 'short' 短振 | 'long' 长振
 */
export const vibrate = (type = 'short') => {
  if (type === 'long') {
    uni.vibrateLong()
  } else {
    uni.vibrateShort()
  }
}

// ============================================================
//  剪贴板
// ============================================================

/**
 * 复制文本到剪贴板
 * @param {string} text
 */
export const copyText = (text) => {
  uni.setClipboardData({
    data: text,
    success: () => showToast('已复制'),
  })
}

/**
 * 读取剪贴板内容（Promise 封装）
 * @returns {Promise<string>}
 */
export const getClipboard = () => {
  return new Promise((resolve) => {
    uni.getClipboardData({
      success: (res) => resolve(res.data),
      fail: () => resolve(''),
    })
  })
}

// ============================================================
//  图片相关
// ============================================================

/**
 * 选择图片（Promise 封装）
 * @param {Object} [options]
 * @param {number} [options.count=9] - 最多选择张数
 * @param {string[]} [options.sourceType=['album','camera']] - 来源
 * @returns {Promise<string[]>} 临时文件路径数组
 */
export const chooseImage = (options = {}) => {
  return new Promise((resolve, reject) => {
    uni.chooseImage({
      count: options.count || 9,
      sourceType: options.sourceType || ['album', 'camera'],
      success: (res) => resolve(res.tempFilePaths),
      fail: reject,
    })
  })
}

/**
 * 预览图片
 * @param {string[]} urls - 图片链接数组
 * @param {number} [current=0] - 当前显示图片的索引
 */
export const previewImage = (urls, current = 0) => {
  uni.previewImage({ urls, current: urls[current] })
}

// ============================================================
//  其他工具函数
// ============================================================

/**
 * 防抖函数
 * @param {Function} fn - 需要防抖的函数
 * @param {number} [delay=300] - 延迟时间（ms）
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * 节流函数
 * @param {Function} fn - 需要节流的函数
 * @param {number} [interval=300] - 间隔时间（ms）
 * @returns {Function}
 */
export const throttle = (fn, interval = 300) => {
  let last = 0
  return function (...args) {
    const now = Date.now()
    if (now - last >= interval) {
      last = now
      fn.apply(this, args)
    }
  }
}

/**
 * 休眠函数（配合 async/await 使用）
 * @param {number} ms - 毫秒数
 * @returns {Promise<void>}
 */
export const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 深拷贝
 * @param {*} obj
 * @returns {*}
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}

// ============================================================
//  重新导出 request 相关方法
// ============================================================
export { request, get, post, put, del, uploadFile, uploadFiles } from './request'

// ============================================================
//  重新导出环境变量
// ============================================================
export { env, printEnv } from '@/config/env'

// ============================================================
//  wot-design-uni 的 useToast 仅在 H5/App 端使用
//  小程序端请使用 uni.showToast 原生 API
// ============================================================
// #ifdef H5 || APP-PLUS
export { useToast } from 'wot-design-uni/components/wd-toast'
// #endif
