/**
 * uni.request 封装
 * 支持拦截器、自动携带 token、统一错误处理
 */

// 默认基础地址，按需修改
const BASE_URL = ''

// 默认超时时间（ms）
const TIMEOUT = 15000

/**
 * 请求拦截器 —— 在发送请求前对 config 做处理
 * 可在此统一添加 header、token 等
 */
function requestInterceptor(config) {
  const token = uni.getStorageSync('token')
  if (token) {
    config.header = {
      Authorization: `Bearer ${token}`,
      ...config.header,
    }
  }
  return config
}

/**
 * 响应拦截器 —— 对返回数据做统一处理
 * 返回业务数据，或在错误时抛出异常
 */
function responseInterceptor(response) {
  const { statusCode, data } = response

  if (statusCode >= 200 && statusCode < 300) {
    // 按后端约定：code === 0 表示成功（可根据实际接口调整）
    if (data && typeof data.code !== 'undefined') {
      if (data.code === 0 || data.code === 200) {
        return data.data ?? data
      }
      // token 过期
      if (data.code === 401) {
        uni.removeStorageSync('token')
        uni.showToast({ title: '登录已过期，请重新登录', icon: 'none' })
        return Promise.reject(new Error('未授权'))
      }
      return Promise.reject(new Error(data.message || '请求失败'))
    }
    return data
  }

  if (statusCode === 401) {
    uni.removeStorageSync('token')
    uni.showToast({ title: '登录已过期', icon: 'none' })
  } else if (statusCode >= 500) {
    uni.showToast({ title: '服务器异常', icon: 'none' })
  }

  return Promise.reject(new Error(`HTTP Error: ${statusCode}`))
}

/**
 * 核心请求函数
 * @param {Object} options - 请求配置
 * @param {string} options.url    - 请求地址（相对路径，会拼接 BASE_URL）
 * @param {string} [options.method='GET'] - 请求方法
 * @param {Object} [options.data]  - 请求参数
 * @param {Object} [options.header] - 自定义请求头
 * @param {boolean} [options.loading=false] - 是否显示 loading
 * @param {string} [options.loadingText='加载中...'] - loading 文字
 * @returns {Promise}
 */
export function request(options) {
  let config = {
    url: options.url.startsWith('http') ? options.url : BASE_URL + options.url,
    method: options.method || 'GET',
    data: options.data || {},
    header: options.header || {},
    timeout: options.timeout || TIMEOUT,
  }

  // 执行请求拦截器
  config = requestInterceptor(config)

  // 显示 loading
  if (options.loading) {
    uni.showLoading({
      title: options.loadingText || '加载中...',
      mask: true,
    })
  }

  return new Promise((resolve, reject) => {
    uni.request({
      ...config,
      success: (res) => {
        responseInterceptor(res).then(resolve).catch(reject)
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常，请稍后重试', icon: 'none' })
        reject(new Error(err.errMsg || '网络异常'))
      },
      complete: () => {
        if (options.loading) uni.hideLoading()
      },
    })
  })
}

/** 快捷方法 */
export const get = (url, data, options = {}) =>
  request({ url, method: 'GET', data, ...options })

export const post = (url, data, options = {}) =>
  request({ url, method: 'POST', data, ...options })

export const put = (url, data, options = {}) =>
  request({ url, method: 'PUT', data, ...options })

export const del = (url, data, options = {}) =>
  request({ url, method: 'DELETE', data, ...options })
