import { defineConfig } from 'vite'
import uniModule from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'

// CJS 互操作
const uni = uniModule.default || uniModule

/**
 * wot-design-uni 组件自动引入 Resolver
 */
function WotDesignResolver() {
  return {
    type: 'component',
    resolve: (name) => {
      if (name.toLowerCase().startsWith('wd')) {
        const kebab = name
          .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
          .toLowerCase()
        return { name: kebab, from: 'wot-design-uni' }
      }
    },
  }
}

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

export default defineConfig({
  plugins: [
    uni(),
    AutoImport({
      imports: [
        'vue',          // ref, reactive, computed, watch...
        'vue-router',   // useRouter, useRoute...
        uniAppPreset,   // uni-app 生命周期钩子
      ],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      resolvers: [WotDesignResolver()],
      dirs: ['src/components'], // 扫描本地组件目录
      dts: 'src/components.d.ts',
    }),
  ],
})
