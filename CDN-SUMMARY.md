# CDN 配置总结

## ✅ 已完成的工作

### 1. 核心配置文件

#### 📄 `cdn-config.js`
- CDN 模块配置的中心化管理
- 已配置 Vue 3 和 Vue Router
- 提供工具函数 `getEnabledCDNModules()` 和 `getExternalModules()`
- 支持扩展，添加新依赖只需编辑此文件

#### 📄 `vite.config.mjs`
- 导入 CDN 配置模块
- 集成 CDN 注入插件
- 自动生成 Import Maps
- 支持 CSS 自动注入
- 平台智能识别（H5 启用，小程序禁用）

#### 📄 `.env.production`
- 已配置 `VITE_CDN_ENABLED=true`
- 生产环境默认启用 CDN

---

### 2. 文档文件

#### 📖 `CDN-CONFIG.md`
完整的使用文档，包含：
- 配置说明
- API 文档
- 常用库示例（20+ 库）
- 技术原理
- 性能优化建议
- 常见问题解答

#### 🚀 `CDN-QUICKSTART.md`
快速入门指南，包含：
- 5 分钟上手步骤
- 效果对比
- 常用场景配置
- 最佳实践
- 问题排查

#### 💡 `cdn-config.example.js`
配置示例库，包含：
- Vue 生态（Vue、Vue Router、Pinia、VueUse）
- HTTP 库（Axios、Ky）
- 日期库（Day.js、date-fns）
- 工具库（Lodash、Ramda）
- UI 库（Element Plus、Ant Design、Vant）
- 图表库（ECharts、Chart.js）
- 动画库（GSAP、Anime.js）
- 编辑器（TinyMCE、Quill）
- 数据处理、文件处理、加密等

---

## 🎯 功能特性

### ✨ 核心功能

1. **自动外部化**
   - 配置的依赖自动从打包中排除
   - 构建产物体积大幅减小

2. **Import Maps**
   - 自动生成 ESM 模块映射
   - 浏览器原生支持，无需额外 polyfill

3. **CSS 自动注入**
   - 支持 CDN CSS 文件
   - 自动插入到 HTML `<head>` 中

4. **平台智能识别**
   - H5 平台：启用 CDN
   - 小程序平台：自动禁用（不支持外部资源）

5. **开发体验优化**
   - 开发环境使用本地依赖（便于调试）
   - 生产环境启用 CDN（优化性能）

---

## 📊 性能提升

### 预期效果

| 配置 | Bundle 大小 | 减少 | 首屏加载 |
|------|------------|------|---------|
| 无 CDN | ~850 KB | - | 较慢 |
| Vue + Vue Router | ~320 KB | **62%** | 更快 |
| + Element Plus | ~180 KB | **79%** | 更快 |

### 优势

- ✅ 减少打包体积
- ✅ 利用浏览器缓存
- ✅ CDN 全球加速
- ✅ 并行加载资源

---

## 🔧 使用方式

### 基础使用

```javascript
// 1. 配置 cdn-config.js
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
]

// 2. 代码中正常 import
import { createApp } from 'vue'

// 3. 构建
npm run build:h5
```

### 添加新依赖

```javascript
// 在 cdn-config.js 中添加
{
  name: 'axios',
  global: 'axios',
  js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
  h5Only: true,
}
```

---

## 📁 文件结构

```
uniapp/
├── cdn-config.js              # CDN 配置（核心）
├── cdn-config.example.js      # 配置示例库
├── vite.config.mjs            # Vite 配置（已集成）
├── .env.production            # 环境变量（已启用）
├── CDN-CONFIG.md              # 完整文档
├── CDN-QUICKSTART.md          # 快速入门
└── CDN-SUMMARY.md             # 本文件
```

---

## 🎓 技术原理

### 1. Rollup External

```javascript
export default {
  build: {
    rollupOptions: {
      external: ['vue', 'vue-router', 'axios'], // 排除打包
    },
  },
}
```

### 2. Import Maps

```html
<script type="importmap">
{
  "imports": {
    "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js"
  }
}
</script>
```

### 3. Vite Plugin

```javascript
function cdnInjectPlugin() {
  return {
    name: 'cdn-inject',
    transformIndexHtml(html) {
      // 注入 Import Maps 和 CSS
      return modifiedHtml
    },
  }
}
```

---

## 🌟 最佳实践

### ✅ 推荐做法

1. **固定版本号**
   ```javascript
   js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/...'  // ✅
   ```

2. **使用 ESM 格式**
   ```javascript
   js: '...vue.runtime.esm-browser.prod.js'  // ✅
   ```

3. **大型库使用 CDN**
   - Vue、React、UI 库 (100KB+)
   - 图表库、富文本编辑器

4. **小型工具打包**
   - 工具函数 (< 10KB)
   - 业务组件

### ❌ 避免做法

1. **使用 latest 版本**
   ```javascript
   js: 'https://cdn.jsdelivr.net/npm/vue@latest/...'  // ❌
   ```

2. **使用 UMD 格式**
   ```javascript
   js: '...vue.global.js'  // ❌（Import Maps 需要 ESM）
   ```

3. **过度使用 CDN**
   - 不要把所有依赖都 CDN 化
   - HTTP 请求也有开销

---

## 🔍 验证方法

### 1. 检查 HTML

构建后查看 `dist/build/h5/index.html`：

```html
<script type="importmap">{"imports":{...}}</script>
```

### 2. 检查 Bundle 大小

```bash
# 构建前
assets/index-xxx.js: 850 KB

# 构建后（启用 CDN）
assets/index-xxx.js: 320 KB  ✅
```

### 3. 浏览器 DevTools

- Network 面板：查看 CDN 资源加载
- Console：检查是否有加载错误

---

## 🆘 故障排除

### 问题 1：CDN 不生效

**检查清单**：
- [ ] `.env.production` 中 `VITE_CDN_ENABLED=true`
- [ ] 使用生产构建命令 `npm run build:h5`
- [ ] 查看 `dist/build/h5/index.html` 是否有 Import Maps

### 问题 2：模块加载失败

**可能原因**：
- CDN 地址错误
- 网络连接问题
- 浏览器不支持 Import Maps（旧版本）

**解决方法**：
- 验证 CDN 地址
- 更换 CDN 源
- 临时禁用 CDN

### 问题 3：开发环境看不到效果

**说明**：这是正常的！CDN 仅在生产构建时生效，开发环境使用本地依赖便于调试。

---

## 📦 CDN 源推荐

### 1. jsDelivr（推荐）

```javascript
js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js'
```

- ✅ 全球 CDN，速度快
- ✅ 支持 npm 包
- ✅ 自动压缩优化

### 2. unpkg（备选）

```javascript
js: 'https://unpkg.com/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js'
```

- ✅ npm 官方 CDN
- ⚠️ 国内速度较慢

### 3. cdnjs

```javascript
js: 'https://cdnjs.cloudflare.com/ajax/libs/vue/3.4.21/vue.runtime.esm-browser.prod.js'
```

- ✅ Cloudflare 加速
- ⚠️ 需要完整路径

---

## 🚀 下一步

### 立即使用

1. 查看 `CDN-QUICKSTART.md` 快速上手
2. 运行 `npm run build:h5` 测试效果
3. 查看构建产物大小对比

### 深入学习

1. 阅读 `CDN-CONFIG.md` 了解详细配置
2. 浏览 `cdn-config.example.js` 查看更多示例
3. 根据项目需求添加其他依赖

### 自定义扩展

1. 添加公司内部 CDN 地址
2. 配置其他第三方库
3. 优化 CDN 加载策略

---

## 📞 支持与反馈

如有问题或建议，请：
- 查看文档：`CDN-CONFIG.md`、`CDN-QUICKSTART.md`
- 参考示例：`cdn-config.example.js`
- 联系项目维护者

---

## 📝 更新日志

### v1.0.0 - 2024-01

**新增功能**：
- ✅ 完整的 CDN 配置系统
- ✅ 支持 Vue 3 和 Vue Router
- ✅ 自动生成 Import Maps
- ✅ CSS 自动注入
- ✅ 平台智能识别
- ✅ 完整的文档和示例

**配置文件**：
- `cdn-config.js` - 核心配置
- `cdn-config.example.js` - 示例库
- `vite.config.mjs` - Vite 集成

**文档文件**：
- `CDN-CONFIG.md` - 完整文档
- `CDN-QUICKSTART.md` - 快速入门
- `CDN-SUMMARY.md` - 功能总结

---

**祝你使用愉快！🎉**
