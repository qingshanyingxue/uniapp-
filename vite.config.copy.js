import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { WotDesignResolver } from 'unplugin-vue-components/resolvers'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    uni(),
    AutoImport({
      imports: ['vue', 'vue-router', '@dcloudio/uni-app'],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      resolvers: [WotDesignResolver()],
      dts: 'src/components.d.ts',
    }),
  ],
})
