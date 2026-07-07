/**
 * CDN 配置示例文件
 * 
 * 这个文件展示了如何配置各种常用库的 CDN 引入
 * 将需要的配置复制到 cdn-config.js 中即可使用
 */

const CDN_BASE = 'https://cdn.jsdelivr.net/npm'

// ============================================
// Vue 生态
// ============================================

const vueEcosystem = [
    // Vue 3 核心
    {
        name: 'vue',
        global: 'Vue',
        js: `${CDN_BASE}/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js`,
        h5Only: true,
    },

    // Vue Router 4
    {
        name: 'vue-router',
        global: 'VueRouter',
        js: `${CDN_BASE}/vue-router@4.3.0/dist/vue-router.esm-browser.js`,
        h5Only: true,
    },

    // Pinia 状态管理
    {
        name: 'pinia',
        global: 'Pinia',
        js: `${CDN_BASE}/pinia@2.1.7/dist/pinia.esm-browser.js`,
        h5Only: true,
    },

    // VueUse 工具库
    {
        name: '@vueuse/core',
        global: 'VueUse',
        js: `${CDN_BASE}/@vueuse/core@10.7.2/index.mjs`,
        h5Only: true,
    },
]

// ============================================
// HTTP 请求库
// ============================================

const httpLibs = [
    // Axios
    {
        name: 'axios',
        global: 'axios',
        js: `${CDN_BASE}/axios@1.6.7/dist/esm/axios.min.js`,
        h5Only: true,
    },

    // Ky (现代 HTTP 客户端)
    {
        name: 'ky',
        global: 'ky',
        js: `${CDN_BASE}/ky@1.2.0/distribution/index.js`,
        h5Only: true,
    },
]

// ============================================
// 日期处理
// ============================================

const dateLibs = [
    // Day.js
    {
        name: 'dayjs',
        global: 'dayjs',
        js: `${CDN_BASE}/dayjs@1.11.10/dayjs.min.js`,
        h5Only: true,
    },

    // date-fns
    {
        name: 'date-fns',
        global: 'dateFns',
        js: `${CDN_BASE}/date-fns@3.3.1/index.mjs`,
        h5Only: true,
    },
]

// ============================================
// 工具库
// ============================================

const utilityLibs = [
    // Lodash ES
    {
        name: 'lodash-es',
        global: '_',
        js: `${CDN_BASE}/lodash-es@4.17.21/lodash.js`,
        h5Only: true,
    },

    // Ramda (函数式编程)
    {
        name: 'ramda',
        global: 'R',
        js: `${CDN_BASE}/ramda@0.29.1/dist/ramda.min.js`,
        h5Only: true,
    },
]

// ============================================
// UI 组件库
// ============================================

const uiLibs = [
    // Element Plus
    {
        name: 'element-plus',
        global: 'ElementPlus',
        js: `${CDN_BASE}/element-plus@2.5.6/dist/index.full.min.js`,
        css: `${CDN_BASE}/element-plus@2.5.6/dist/index.css`,
        h5Only: true,
    },

    // Ant Design Vue
    {
        name: 'ant-design-vue',
        global: 'antd',
        js: `${CDN_BASE}/ant-design-vue@4.1.2/dist/antd.min.js`,
        css: `${CDN_BASE}/ant-design-vue@4.1.2/dist/reset.css`,
        h5Only: true,
    },

    // Vant (移动端)
    {
        name: 'vant',
        global: 'vant',
        js: `${CDN_BASE}/vant@4.8.1/lib/vant.min.js`,
        css: `${CDN_BASE}/vant@4.8.1/lib/index.css`,
        h5Only: true,
    },
]

// ============================================
// 数据可视化
// ============================================

const chartLibs = [
    // ECharts
    {
        name: 'echarts',
        global: 'echarts',
        js: `${CDN_BASE}/echarts@5.4.3/dist/echarts.min.js`,
        h5Only: true,
    },

    // Chart.js
    {
        name: 'chart.js',
        global: 'Chart',
        js: `${CDN_BASE}/chart.js@4.4.1/dist/chart.umd.js`,
        h5Only: true,
    },
]

// ============================================
// 动画库
// ============================================

const animationLibs = [
    // GSAP
    {
        name: 'gsap',
        global: 'gsap',
        js: `${CDN_BASE}/gsap@3.12.5/dist/gsap.min.js`,
        h5Only: true,
    },

    // Anime.js
    {
        name: 'animejs',
        global: 'anime',
        js: `${CDN_BASE}/animejs@3.2.2/lib/anime.min.js`,
        h5Only: true,
    },
]

// ============================================
// 富文本编辑器
// ============================================

const editorLibs = [
    // TinyMCE
    {
        name: 'tinymce',
        global: 'tinymce',
        js: `${CDN_BASE}/tinymce@6.8.2/tinymce.min.js`,
        h5Only: true,
    },

    // Quill
    {
        name: 'quill',
        global: 'Quill',
        js: `${CDN_BASE}/quill@2.0.0/dist/quill.js`,
        css: `${CDN_BASE}/quill@2.0.0/dist/quill.snow.css`,
        h5Only: true,
    },
]

// ============================================
// 数据处理
// ============================================

const dataLibs = [
    // JSON 操作
    {
        name: 'json5',
        global: 'JSON5',
        js: `${CDN_BASE}/json5@2.2.3/dist/index.min.js`,
        h5Only: true,
    },

    // 表单验证
    {
        name: 'yup',
        global: 'yup',
        js: `${CDN_BASE}/yup@1.3.3/index.esm.js`,
        h5Only: true,
    },
]

// ============================================
// 文件处理
// ============================================

const fileLibs = [
    // XLSX (Excel 处理)
    {
        name: 'xlsx',
        global: 'XLSX',
        js: `${CDN_BASE}/xlsx@0.18.5/dist/xlsx.full.min.js`,
        h5Only: true,
    },

    // PDF.js
    {
        name: 'pdfjs-dist',
        global: 'pdfjsLib',
        js: `${CDN_BASE}/pdfjs-dist@4.0.379/build/pdf.min.mjs`,
        h5Only: true,
    },
]

// ============================================
// 加密/安全
// ============================================

const cryptoLibs = [
    // CryptoJS
    {
        name: 'crypto-js',
        global: 'CryptoJS',
        js: `${CDN_BASE}/crypto-js@4.2.0/crypto-js.js`,
        h5Only: true,
    },

    // JSEncrypt (RSA)
    {
        name: 'jsencrypt',
        global: 'JSEncrypt',
        js: `${CDN_BASE}/jsencrypt@3.3.2/bin/jsencrypt.min.js`,
        h5Only: true,
    },
]

// ============================================
// 其他常用库
// ============================================

const miscLibs = [
    // QRCode 生成
    {
        name: 'qrcode',
        global: 'QRCode',
        js: `${CDN_BASE}/qrcode@1.5.3/build/qrcode.min.js`,
        h5Only: true,
    },

    // Clipboard.js (剪贴板)
    {
        name: 'clipboard',
        global: 'ClipboardJS',
        js: `${CDN_BASE}/clipboard@2.0.11/dist/clipboard.min.js`,
        h5Only: true,
    },

    // js-cookie
    {
        name: 'js-cookie',
        global: 'Cookies',
        js: `${CDN_BASE}/js-cookie@3.0.5/dist/js.cookie.min.mjs`,
        h5Only: true,
    },
]

// ============================================
// 完整配置示例（按需选择）
// ============================================

export const allCDNModules = [
    ...vueEcosystem,
    ...httpLibs,
    ...dateLibs,
    ...utilityLibs,
    ...uiLibs,
    ...chartLibs,
    ...animationLibs,
    ...editorLibs,
    ...dataLibs,
    ...fileLibs,
    ...cryptoLibs,
    ...miscLibs,
]

// ============================================
// 使用说明
// ============================================

/*
使用方法：

1. 从上面选择需要的库配置
2. 复制到 cdn-config.js 的 cdnModules 数组中
3. 确保 .env.production 中 VITE_CDN_ENABLED=true
4. 运行 npm run build:h5 构建

示例（在 cdn-config.js 中）：

export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  {
    name: 'axios',
    global: 'axios',
    js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
    h5Only: true,
  },
]

注意事项：

1. 版本号要固定，避免使用 @latest
2. 必须使用 ESM 格式的文件
3. 确保 CDN 地址可访问
4. 小程序平台会自动忽略 CDN 配置
*/
