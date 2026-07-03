/**
 * uni.request 封装
 * 支持拦截器、自动携带 token、统一错误处理
 */
import { env } from '@/config/env'

// 从环境变量读取基础地址和超时时间
const BASE_URL = env.apiBaseUrl
const TIMEOUT = env.requestTimeout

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

// ============================================================
//  文件上传
// ============================================================

/**
 * 上传文件（基于 uni.uploadFile）
 * @param {Object} options
 * @param {string}  options.url          - 上传地址（相对路径会拼接 BASE_URL）
 * @param {string}  options.filePath     - 本地文件路径（必填）
 * @param {string}  [options.name='file'] - 文件对应的 key，后端通过该 key 接收文件
 * @param {Object}  [options.formData]   - 额外的表单数据
 * @param {Object}  [options.header]     - 自定义请求头
 * @param {boolean} [options.loading=true] - 是否显示 loading
 * @param {string}  [options.loadingText='上传中...'] - loading 文字
 * @param {Function} [options.onProgress] - 上传进度回调 (progressEvent) => {}
 * @returns {Promise} 上传成功后返回响应数据
 */
export function uploadFile(options) {
  const url = options.url.startsWith('http')
    ? options.url
    : BASE_URL + options.url

  // 构造 header（自动携带 token）
  let header = options.header || {}
  const token = uni.getStorageSync('token')
  if (token) {
    header.Authorization = `Bearer ${token}`
  }

  // 显示 loading（默认开启）
  const showLoadingFlag = options.loading !== false
  if (showLoadingFlag) {
    uni.showLoading({
      title: options.loadingText || '上传中...',
      mask: true,
    })
  }

  return new Promise((resolve, reject) => {
    const uploadTask = uni.uploadFile({
      url,
      filePath: options.filePath,
      name: options.name || 'file',
      formData: options.formData || {},
      header,
      success: (res) => {
        // uni.uploadFile 返回的 data 是字符串，需要解析
        let data = res.data
        if (typeof data === 'string') {
          try {
            data = JSON.parse(data)
          } catch (e) {
            // 非 JSON 响应原样返回
          }
        }

        const statusCode = res.statusCode
        if (statusCode >= 200 && statusCode < 300) {
          // 统一响应拦截
          if (data && typeof data.code !== 'undefined') {
            if (data.code === 0 || data.code === 200) {
              resolve(data.data ?? data)
            } else if (data.code === 401) {
              uni.removeStorageSync('token')
              uni.showToast({ title: '登录已过期', icon: 'none' })
              reject(new Error('未授权'))
            } else {
              reject(new Error(data.message || '上传失败'))
            }
          } else {
            resolve(data)
          }
        } else {
          if (statusCode === 401) {
            uni.removeStorageSync('token')
            uni.showToast({ title: '登录已过期', icon: 'none' })
          }
          reject(new Error(`上传失败: HTTP ${statusCode}`))
        }
      },
      fail: (err) => {
        uni.showToast({ title: '上传失败，请重试', icon: 'none' })
        reject(new Error(err.errMsg || '上传失败'))
      },
      complete: () => {
        if (showLoadingFlag) uni.hideLoading()
      },
    })

    // 监听上传进度
    if (options.onProgress && uploadTask) {
      uploadTask.onProgressUpdate(options.onProgress)
    }
  })
}

/**
 * 批量上传文件
 * @param {Object}   options
 * @param {string}   options.url          - 上传地址
 * @param {string[]} options.filePaths    - 本地文件路径数组（必填）
 * @param {string}   [options.name='file'] - 文件对应的 key
 * @param {Object}   [options.formData]   - 额外的表单数据
 * @param {boolean}  [options.loading=true] - 是否显示 loading
 * @param {Function} [options.onProgress] - 单个文件进度回调 (index, progressEvent) => {}
 * @returns {Promise<Array>} 返回每个文件上传结果的数组
 */
export function uploadFiles(options) {
  const { filePaths, onProgress, ...rest } = options

  // 显示整体 loading
  const showLoadingFlag = options.loading !== false
  if (showLoadingFlag) {
    uni.showLoading({ title: `上传中 0/${filePaths.length}`, mask: true })
  }

  const results = []
  let completed = 0

  const uploadNext = (index) => {
    if (index >= filePaths.length) {
      if (showLoadingFlag) uni.hideLoading()
      return Promise.resolve(results)
    }

    return uploadFile({
      ...rest,
      filePath: filePaths[index],
      loading: false, // 关闭单文件 loading，由这里统一管理
      onProgress: onProgress
        ? (e) => onProgress(index, e)
        : undefined,
    })
      .then((res) => {
        results[index] = { success: true, data: res }
      })
      .catch((err) => {
        results[index] = { success: false, error: err }
      })
      .finally(() => {
        completed++
        if (showLoadingFlag) {
          uni.showLoading({
            title: `上传中 ${completed}/${filePaths.length}`,
            mask: true,
          })
        }
        return uploadNext(index + 1)
      })
  }

  return uploadNext(0)
}
