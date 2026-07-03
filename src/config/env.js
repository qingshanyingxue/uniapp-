/**
 * 环境变量统一读取模块
 * 
 * 通过 Vite 的 define 在编译时注入 __ENV__ 全局常量，
 * 小程序和 H5 均可正常读取，无需依赖 import.meta.env。
 * 
 * 使用方式：
 *   import { env } from '@/config/env'
 *   console.log(env.apiBaseUrl)       // https://dev-api.example.com
 *   console.log(env.isDev)            // true
 *   console.log('环境:', env.appEnv)   // development
 */

// __ENV__ 由 vite.config.mjs 中的 define 在编译时注入
// 如果未定义则回退到空对象（类型安全检查用）
const raw = typeof __ENV__ !== 'undefined' ? __ENV__ : {}

/**
 * 环境变量对象（已解析为合适的类型）
 */
export const env = {
  // ---- 基础信息 ----
  appTitle:       raw.VITE_APP_TITLE       || 'UniApp',
  appVersion:     raw.VITE_APP_VERSION     || '0.0.0',
  appEnv:         raw.VITE_APP_ENV         || 'development',

  // ---- 接口地址 ----
  apiBaseUrl:     raw.VITE_API_BASE_URL    || '',
  uploadBaseUrl:  raw.VITE_UPLOAD_BASE_URL || '',
  cdnPrefix:      raw.VITE_CDN_PREFIX      || '',
  wsUrl:          raw.VITE_WS_URL          || '',

  // ---- 业务配置 ----
  uploadMaxSize:  Number(raw.VITE_UPLOAD_MAX_SIZE)  || 10,
  pageSize:       Number(raw.VITE_PAGE_SIZE)        || 20,
  requestTimeout: Number(raw.VITE_REQUEST_TIMEOUT)  || 15000,

  // ---- 开关 ----
  isDebug:        raw.VITE_DEBUG   === 'true',
  useMock:        raw.VITE_USE_MOCK === 'true',

  // ---- 便捷判断 ----
  isDev:          raw.VITE_APP_ENV === 'development',
  isProd:         raw.VITE_APP_ENV === 'production',
  isStaging:      raw.VITE_APP_ENV === 'staging',
}

/**
 * 打印当前环境变量（仅开发环境可用）
 */
export function printEnv() {
  if (env.isDebug) {
    console.group('[ENV] 当前环境变量')
    Object.entries(env).forEach(([k, v]) => console.log(`  ${k}: ${v}`))
    console.groupEnd()
  }
}

export default env
