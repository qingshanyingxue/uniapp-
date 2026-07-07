# CDN 配置使用指南

本项目支持通过 CDN 引入第三方依赖，以减少打包体积、提升加载速度。

## 📋 目录

- [快速开始](#快速开始)
- [配置说明](#配置说明)
- [添加新的 CDN 依赖](#添加新的-cdn-依赖)
- [常用库示例](#常用库示例)
- [注意事项](#注意事项)

## 🚀 快速开始

### 1. 启用 CDN

在 `.env.production` 文件中设置：

```env
VITE_CDN_ENABLED=true
```

### 2. 配置 CDN 模块

编辑 `cdn-config.js` 文件，启用需要的依赖：

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  // 添加更多依赖...
]
```

### 3. 构建项目

```bash
npm run build:h5
```

## ⚙️ 配置说明

### CDN 模块配置项

每个 CDN 模块包含以下字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | string | ✅ | npm 包名，用于 Vite external 配置 |
| `global` | string | ✅ | 全局变量名（挂载到 window 对象） |
| `js` | string | ✅ | CDN JS 文件地址（支持 ESM 格式） |
| `css` | string | ❌ | CDN CSS 文件地址（如有样式文件） |
| `h5Only` | boolean | ❌ | 是否仅 H5 平台生效（小程序不支持 CDN） |

### 环境变量

在 `.env.*` 文件中配置：

```env
# 启用 CDN（仅生产环境建议开启）
VITE_CDN_ENABLED=true
```

## 📦 添加新的 CDN 依赖

### 示例：添加 Axios

1. 在 `cdn-config.js` 中添加配置：

```javascript
{
  name: 'axios',
  global: 'axios',
  js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
  h5Only: true,
}
```

2. 在代码中正常 import 使用：

```javascript
import axios from 'axios'

axios.get('/api/data')
```

3. 构建时会自动通过 CDN 加载，不会打包进 bundle。

## 📚 常用库示例

### HTTP 请求库

#### Axios
```javascript
{
  name: 'axios',
  global: 'axios',
  js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
  h5Only: true,
}
```

### 日期处理库

#### Day.js
```javascript
{
  name: 'dayjs',
  global: 'dayjs',
  js: 'https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js',
  h5Only: true,
}
```

### 工具库

#### Lodash ES
```javascript
{
  name: 'lodash-es',
  global: '_',
  js: 'https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/lodash.js',
  h5Only: true,
}
```

### 状态管理

#### Pinia
```javascript
{
  name: 'pinia',
  global: 'Pinia',
  js: 'https://cdn.jsdelivr.net/npm/pinia@2.1.7/dist/pinia.esm-browser.js',
  h5Only: true,
}
```

### UI 组件库

#### Element Plus
```javascript
{
  name: 'element-plus',
  global: 'ElementPlus',
  js: 'https://cdn.jsdelivr.net/npm/element-plus@2.5.6/dist/index.full.min.js',
  css: 'https://cdn.jsdelivr.net/npm/element-plus@2.5.6/dist/index.css',
  h5Only: true,
}
```

## ⚠️ 注意事项

### 1. 平台兼容性

- **H5 平台**：支持 CDN 引入，通过 Import Maps 实现
- **小程序平台**：不支持 CDN，会自动禁用

### 2. 版本控制

- 建议使用固定版本号，避免使用 `@latest`
- 示例：`vue@3.4.21` ✅  vs  `vue@latest` ❌

### 3. ESM 格式

- 确保使用 ESM 格式的 CDN 文件
- 常见后缀：`.esm.js`, `.esm-browser.js`, `.mjs`
- 示例：`vue.runtime.esm-browser.prod.js` ✅

### 4. Import Maps

构建后的 HTML 会自动注入 Import Maps：

```html
<script type="importmap">
{
  "imports": {
    "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js",
    "axios": "https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js"
  }
}
</script>
```

### 5. 开发环境

- CDN 仅在生产构建时生效
- 开发环境仍使用本地 node_modules
- 便于调试和热更新

### 6. Vue 和 Vue Router

- 已配置 Vue 3 和 Vue Router 的 CDN 引入
- 使用 ESM Browser 构建版本
- 自动处理依赖关系

## 🔧 技术原理

### 工作流程

1. **构建阶段**：Vite 识别 external 配置，排除 CDN 模块打包
2. **HTML 转换**：插件自动注入 Import Maps 和 CSS 链接
3. **运行时**：浏览器通过 Import Maps 解析模块路径，从 CDN 加载

### Import Maps 示例

```html
<!DOCTYPE html>
<html>
<head>
  <!-- CSS 自动注入 -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/element-plus@2.5.6/dist/index.css" />
  
  <!-- Import Map 自动注入 -->
  <script type="importmap">
  {
    "imports": {
      "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js",
      "vue-router": "https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js"
    }
  }
  </script>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

## 📊 性能优化建议

### 1. 选择合适的 CDN

- **jsDelivr**：推荐，全球 CDN，速度快
- **unpkg**：备选方案
- **自建 CDN**：企业级应用可考虑

### 2. 控制 CDN 数量

- 不要过度使用 CDN，HTTP 请求也有开销
- 建议仅对大型库使用 CDN（如 Vue、UI 库等）
- 小型工具库可以打包进 bundle

### 3. 浏览器缓存

- CDN 文件带版本号，利用浏览器缓存
- 用户访问其他网站可能已缓存相同资源

### 4. 构建产物对比

未启用 CDN：
```
dist/build/h5/
├── assets/
│   └── index-abc123.js  (800 KB - 包含 Vue)
└── index.html
```

启用 CDN：
```
dist/build/h5/
├── assets/
│   └── index-abc123.js  (300 KB - 不含 Vue)
└── index.html  (包含 Import Maps)
```

## 🐛 常见问题

### Q: 为什么开发环境看不到 CDN 效果？

A: CDN 仅在生产构建时启用，开发环境使用本地依赖便于调试。

### Q: 小程序可以使用 CDN 吗？

A: 不可以。小程序不支持动态加载外部脚本，CDN 功能仅在 H5 平台生效。

### Q: 如何验证 CDN 是否生效？

A: 构建后查看 `dist/build/h5/index.html`，应包含 `<script type="importmap">` 标签。

### Q: CDN 资源加载失败怎么办？

A: 可以配置备用 CDN 地址，或者禁用 CDN 功能（设置 `VITE_CDN_ENABLED=false`）。

## 📝 更新日志

- **2024-01**: 初始版本，支持 Vue、Vue Router CDN 引入
- **2024-01**: 抽离 `cdn-config.js`，便于维护
- **2024-01**: 添加常用库配置示例

## 🔗 相关链接

- [Vite 官方文档 - Build Options](https://vitejs.dev/config/build-options.html#build-rollupoptions)
- [Import Maps 规范](https://github.com/WICG/import-maps)
- [jsDelivr CDN](https://www.jsdelivr.com/)

---

**提示**：如有问题或建议，请联系项目维护者。
