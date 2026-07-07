/**
 * CDN 配置文件
 * 集中管理所有通过 CDN 引入的依赖
 * 
 * 使用说明：
 * 1. 在此文件中添加需要 CDN 引入的依赖
 * 2. 确保 .env.production 中 VITE_CDN_ENABLED=true
 * 3. 仅在 H5 平台生产构建时生效
 */

const CDN_BASE = 'https://cdn.jsdelivr.net/npm'

/**
 * CDN 模块配置
 * @typedef {Object} CDNModule
 * @property {string} name - npm 包名（用于 external 配置）
 * @property {string} global - 全局变量名（挂载到 window）
 * @property {string} js - CDN JS 地址
 * @property {string} [css] - CDN CSS 地址（可选）
 * @property {boolean} [h5Only] - 是否仅 H5 平台生效
 */

/**
 * @type {CDNModule[]}
 */
export const cdnModules = [
    // ========================================
    // Vue 3 核心库
    // ========================================
    // 注意：uni-app 依赖 Vue 的内部 API（如 injectHook、warn 等），
    // 这些 API 在任何 ESM browser 构建版本中都不会导出。
    // 因此 Vue 和 Vue Router 无法通过 CDN 外部化，必须打包进项目。
    // 如需使用 CDN，建议仅对其他库（如 axios、dayjs、lodash 等）使用。

    // ❌ Vue 无法 CDN 化（已禁用）
    // {
    //     name: 'vue',
    //     global: 'Vue',
    //     js: `${CDN_BASE}/vue@3.4.21/dist/vue.esm-browser.js`,
    //     h5Only: true,
    // },

    // ❌ Vue Router 依赖 Vue，也无法 CDN 化（已禁用）
    // {
    //     name: 'vue-router',
    //     global: 'VueRouter',
    //     js: `${CDN_BASE}/vue-router@4.3.0/dist/vue-router.esm-browser.js`,
    //     h5Only: true,
    // },

    // ❌ @vue/devtools-api 是 vue-router 的依赖（已禁用）
    // {
    //     name: '@vue/devtools-api',
    //     global: 'VueDevtoolsApi',
    //     js: `${CDN_BASE}/@vue/devtools-api@6.5.1/lib/esm/index.js`,
    //     h5Only: true,
    // },

    // ========================================
    // 以下是可以安全使用 CDN 的库
    // ========================================

    // ========================================
    // HTTP 请求库
    // ========================================
    {
        name: 'axios',
        global: 'axios',
        js: `${CDN_BASE}/axios@1.6.7/dist/esm/axios.min.js`,
        h5Only: true,
    },

    // ========================================
    // 日期处理库
    // ========================================
    {
        name: 'dayjs',
        global: 'dayjs',
        js: `${CDN_BASE}/dayjs@1.11.10/dayjs.min.js`,
        h5Only: true,
    },

    // ========================================
    // UI 组件库说明
    // ========================================
    // ❌ wot-design-uni 无法 CDN 化（依赖 Vue 内部 API）
    // ❌ uview-plus 无法 CDN 化（依赖 Vue 内部 API）
    // 原因：uni-app 的 UI 组件库都依赖 Vue，必须打包使用

    // ========================================
    // 工具库
    // ========================================
    // {
    //   name: 'lodash-es',
    //   global: '_',
    //   js: `${CDN_BASE}/lodash-es@4.17.21/lodash.js`,
    //   h5Only: true,
    // },

    // ========================================
    // 状态管理
    // ========================================
    // {
    //   name: 'pinia',
    //   global: 'Pinia',
    //   js: `${CDN_BASE}/pinia@2.1.7/dist/pinia.esm-browser.js`,
    //   h5Only: true,
    // },

    // ========================================
    // UI 组件库（带 CSS）
    // ========================================
    // {
    //   name: 'element-plus',
    //   global: 'ElementPlus',
    //   js: `${CDN_BASE}/element-plus@2.5.6/dist/index.full.min.js`,
    //   css: `${CDN_BASE}/element-plus@2.5.6/dist/index.css`,
    //   h5Only: true,
    // },
]

/**
 * 获取启用的 CDN 模块
 * @param {boolean} isMp - 是否小程序平台
 * @returns {CDNModule[]}
 */
export function getEnabledCDNModules(isMp) {
    return cdnModules.filter((m) => !m.h5Only || !isMp)
}

/**
 * 获取需要外部化的模块名列表
 * @param {boolean} isMp - 是否小程序平台
 * @returns {string[]}
 */
export function getExternalModules(isMp) {
    return getEnabledCDNModules(isMp).map((m) => m.name)
}
