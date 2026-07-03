/**
 * 环境变量类型声明
 * 对应 vite.config.mjs 中 define 注入的 __ENV__ 全局常量
 */

interface ImportMetaEnv {
  /** 应用名称 */
  readonly VITE_APP_TITLE: string
  /** 应用版本号 */
  readonly VITE_APP_VERSION: string
  /** 环境标识: development | production | staging */
  readonly VITE_APP_ENV: string
  /** 接口基础地址 */
  readonly VITE_API_BASE_URL: string
  /** 文件上传地址 */
  readonly VITE_UPLOAD_BASE_URL: string
  /** CDN 前缀 */
  readonly VITE_CDN_PREFIX: string
  /** WebSocket 地址 */
  readonly VITE_WS_URL: string
  /** 上传大小限制（MB） */
  readonly VITE_UPLOAD_MAX_SIZE: string
  /** 分页条数 */
  readonly VITE_PAGE_SIZE: string
  /** 请求超时（ms） */
  readonly VITE_REQUEST_TIMEOUT: string
  /** 调试模式 */
  readonly VITE_DEBUG: string
  /** Mock 数据 */
  readonly VITE_USE_MOCK: string
}

/** __ENV__ 由 Vite define 在编译时注入，小程序 + H5 均可使用 */
declare const __ENV__: ImportMetaEnv
