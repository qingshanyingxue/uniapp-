import { defineConfig, loadEnv } from 'vite'
import uniModule from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { cdnModules, getEnabledCDNModules, getExternalModules } from './cdn-config.js'

// CJS 互操作
const uni = uniModule.default || uniModule

// 当前构建平台：mp-weixin | mp-alipay | h5 | app 等
const platform = process.env.UNI_PLATFORM || 'h5'
const isMp = platform.startsWith('mp-') // 是否小程序平台
const isDev = process.env.NODE_ENV !== 'production' && process.env.UNI_OUTPUT_DIR?.includes('dev') !== false
const distDir = isDev ? 'dist/dev/mp-weixin' : 'dist/build/mp-weixin'

/**
 * uni-app 生命周期 & 常用 API 自动引入声明
 */
const uniAppPreset = {
  '@dcloudio/uni-app': [
    'onLaunch',
    'onShow',
    'onHide',
    'onLoad',
    'onReady',
    'onUnload',
    'onPullDownRefresh',
    'onReachBottom',
    'onShareAppMessage',
    'onShareTimeline',
    'onPageScroll',
    'onBackPress',
    'onTabItemTap',
  ],
}

// ============================================================
//  插件配置：按平台分开处理
// ============================================================

const plugins = [uni()]

// ---------- H5 / App 平台 ----------
if (!isMp) {
  plugins.push(
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        uniAppPreset,
      ],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      dirs: ['src/components'],
      dts: 'src/components.d.ts',
    }),
  )
}

// ---------- 小程序平台 ----------
// 小程序端不使用 unplugin-vue-components（组件引入由 easycom 处理）
// 仅使用 AutoImport 自动引入 Vue API 和 uni-app 生命周期
if (isMp) {
  plugins.push(
    AutoImport({
      imports: [
        'vue',
        uniAppPreset,
      ],
      dts: 'src/auto-imports.d.ts',
    }),
    mpStubComponentsPlugin(),
  )
}

/**
 * CDN HTML 注入插件
 * 在构建产出的 index.html 中自动插入 <script> / <link> 标签
 */
function cdnInjectPlugin(enabled, isMpPlatform) {
  return {
    name: 'cdn-inject',
    enforce: 'post',
    // 构建完成后生成 CDN 桩文件（如本地 stub）
    writeBundle(outputOptions) {
      if (!enabled || isMpPlatform) return
      const outDir = outputOptions.dir || 'dist/build/h5'
      for (const m of cdnModules) {
        if (m.js && m.js.startsWith('/') && m.stub) {
          const filePath = path.join(outDir, m.js)
          fs.mkdirSync(path.dirname(filePath), { recursive: true })
          fs.writeFileSync(filePath, m.stub, 'utf-8')
        }
      }
    },
    transformIndexHtml(html) {
      if (!enabled || isMpPlatform) return html

      const modules = getEnabledCDNModules(isMpPlatform)

      // 无 CDN 模块时不注入
      if (!modules.length) return html

      // 注入 CSS
      const cssLinks = modules
        .filter((m) => m.css)
        .map((m) => `    <link rel="stylesheet" href="${m.css}" />`)
        .join('\n')

      // 生成 import map（ESM 模块解析裸模块名）
      const importMap = {
        imports: Object.fromEntries(
          modules.filter((m) => m.js).map((m) => [m.name, m.js]),
        ),
      }
      const importMapScript = `    <script type="importmap">${JSON.stringify(importMap)}<\/script>`

      if (cssLinks) {
        html = html.replace('</head>', `${cssLinks}\n</head>`)
      }

      // import map 必须放在所有 <script type="module"> 之前
      const moduleScriptMatch = html.match(/<script type="module"/)
      if (moduleScriptMatch) {
        const idx = html.indexOf(moduleScriptMatch[0])
        html = html.slice(0, idx) + importMapScript + '\n    ' + html.slice(idx)
      } else {
        html = html.replace('</head>', `${importMapScript}\n</head>`)
      }

      return html
    },
  }
}

/**
 * 补齐小程序端可能被缓存引用的 wot-design-uni 组件桩文件
 * 解决微信开发者工具缓存旧路径报 ENOENT 的问题
 */
function mpStubComponentsPlugin() {
  return {
    name: 'mp-stub-components',
    writeBundle() {
      if (!isMp) return
      const base = path.resolve(distDir + '/node-modules/wot-design-uni/components')
      const stubs = ['wd-overlay', 'wd-toast', 'wd-transition']
      for (const comp of stubs) {
        const dir = path.join(base, comp)
        fs.mkdirSync(dir, { recursive: true })
        const jsContent = 'Component({})'
        const jsonContent = '{"component":true,"usingComponents":{}}'
        if (!fs.existsSync(path.join(dir, comp + '.js'))) fs.writeFileSync(path.join(dir, comp + '.js'), jsContent)
        if (!fs.existsSync(path.join(dir, comp + '.json'))) fs.writeFileSync(path.join(dir, comp + '.json'), jsonContent)
        if (!fs.existsSync(path.join(dir, comp + '.wxml'))) fs.writeFileSync(path.join(dir, comp + '.wxml'), '')
        if (!fs.existsSync(path.join(dir, comp + '.wxss'))) fs.writeFileSync(path.join(dir, comp + '.wxss'), '')
      }
    }
  }
}

export default defineConfig(({ mode }) => {
  // 加载 .env 文件中的环境变量（仅 VITE_ 前缀的变量会注入客户端）
  const envVars = loadEnv(mode, process.cwd())

  // CDN 开关：仅 H5 production 构建时生效
  const cdnEnabled = envVars.VITE_CDN_ENABLED === 'true'
  const externalModules = cdnEnabled && !isMp
    ? getExternalModules(isMp)
    : []

  // 动态添加 CDN 注入插件
  const allPlugins = [...plugins, cdnInjectPlugin(cdnEnabled, isMp)]

  return {
    plugins: allPlugins,

    // 通过 define 注入环境变量，小程序和 H5 均可通过 __ENV__ 读取
    define: {
      __ENV__: JSON.stringify(envVars),
    },

    // 小程序平台专属配置
    ...(isMp && {
      build: {
        minify: false,       // 小程序端关闭压缩，便于调试
        sourcemap: false,
      },
    }),

    // H5 平台专属配置
    ...(!isMp && {
      server: {
        port: 5173,
        host: true,
        open: true,  // 启动后自动打开浏览器
      },
      build: {
        sourcemap: true,
        // CDN 外部化：将指定库排除在打包之外，通过 import map + CDN ESM 加载
        rollupOptions: externalModules.length
          ? {
            external: externalModules,
          }
          : undefined,
      },
    }),
  }
})
