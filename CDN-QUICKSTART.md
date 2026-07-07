# CDN 配置快速入门

## 🎯 5 分钟上手 CDN 配置

### 第一步：启用 CDN

在 `.env.production` 文件中已经配置好了：

```env
VITE_CDN_ENABLED=true
```

✅ 无需修改，已配置完成！

---

### 第二步：选择需要的依赖

打开 `cdn-config.js`，当前已配置：

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  {
    name: 'vue-router',
    global: 'VueRouter',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
    h5Only: true,
  },
]
```

✅ Vue 和 Vue Router 已配置好！

---

### 第三步：添加其他依赖（可选）

#### 示例 1：添加 Axios

在 `cdn-config.js` 的 `cdnModules` 数组中添加：

```javascript
{
  name: 'axios',
  global: 'axios',
  js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
  h5Only: true,
},
```

#### 示例 2：添加 Day.js

```javascript
{
  name: 'dayjs',
  global: 'dayjs',
  js: 'https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js',
  h5Only: true,
},
```

#### 示例 3：添加 Lodash

```javascript
{
  name: 'lodash-es',
  global: '_',
  js: 'https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/lodash.js',
  h5Only: true,
},
```

💡 **提示**：更多配置示例请查看 `cdn-config.example.js` 文件！

---

### 第四步：构建项目

```bash
# H5 生产构建
npm run build:h5

# 或者根据需要构建其他平台
npm run build:h5:staging
```

---

### 第五步：验证效果

构建完成后，查看 `dist/build/h5/index.html`：

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Import Map 自动注入 ✅ -->
    <script type="importmap">{
      "imports": {
        "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js",
        "vue-router": "https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js"
      }
    }</script>
    <!-- ... -->
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/assets/index-xxx.js"></script>
  </body>
</html>
```

✅ 看到 `<script type="importmap">` 说明配置成功！

---

## 📊 效果对比

### 未启用 CDN

```
dist/build/h5/assets/index-abc123.js: 850 KB
(包含 Vue、Vue Router 等)
```

### 启用 CDN

```
dist/build/h5/assets/index-abc123.js: 320 KB
(Vue、Vue Router 通过 CDN 加载)

节省: ~530 KB (62%)
```

---

## 🔥 常用场景

### 场景 1：纯前端项目

**推荐配置**：Vue + Vue Router + Axios

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  {
    name: 'vue-router',
    global: 'VueRouter',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
    h5Only: true,
  },
  {
    name: 'axios',
    global: 'axios',
    js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
    h5Only: true,
  },
]
```

---

### 场景 2：管理后台

**推荐配置**：Vue + Vue Router + Element Plus + Axios

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  {
    name: 'vue-router',
    global: 'VueRouter',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
    h5Only: true,
  },
  {
    name: 'element-plus',
    global: 'ElementPlus',
    js: 'https://cdn.jsdelivr.net/npm/element-plus@2.5.6/dist/index.full.min.js',
    css: 'https://cdn.jsdelivr.net/npm/element-plus@2.5.6/dist/index.css',
    h5Only: true,
  },
  {
    name: 'axios',
    global: 'axios',
    js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
    h5Only: true,
  },
]
```

---

### 场景 3：数据可视化

**推荐配置**：Vue + Vue Router + ECharts

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
    h5Only: true,
  },
  {
    name: 'vue-router',
    global: 'VueRouter',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
    h5Only: true,
  },
  {
    name: 'echarts',
    global: 'echarts',
    js: 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js',
    h5Only: true,
  },
]
```

---

## ⚠️ 重要提醒

### ✅ 支持的平台

- **H5 平台**：完全支持 ✅
- **小程序平台**：自动禁用（不支持外部 CDN）

### ❌ 不支持的情况

- 开发环境（`npm run dev:h5`）：CDN 不生效，使用本地依赖
- 小程序构建：自动忽略 CDN 配置

### 💡 最佳实践

1. **固定版本号**：不要使用 `@latest`
   - ✅ `vue@3.4.21`
   - ❌ `vue@latest`

2. **使用 ESM 格式**：必须是 ES Module
   - ✅ `.esm-browser.js`
   - ❌ `.umd.js`

3. **控制 CDN 数量**：只对大型库使用 CDN
   - ✅ Vue (300KB+)
   - ❌ 小工具函数 (5KB)

4. **选择可靠的 CDN**：
   - 推荐：jsDelivr ✅
   - 备选：unpkg, cdnjs

---

## 🆘 常见问题

### Q1：开发环境怎么看不到 CDN？

**A**：CDN 仅在生产构建时生效，开发环境使用本地依赖便于调试和热更新。

---

### Q2：如何临时禁用 CDN？

**A**：修改 `.env.production`：

```env
VITE_CDN_ENABLED=false
```

或者直接注释掉 `cdn-config.js` 中的配置。

---

### Q3：CDN 资源加载失败怎么办？

**A**：

1. 检查网络连接
2. 验证 CDN 地址是否正确
3. 尝试更换 CDN 源（如 unpkg）
4. 临时禁用 CDN 功能

---

### Q4：如何查看构建产物大小？

**A**：构建完成后查看：

```
dist/build/h5/
├── assets/
│   ├── index-abc123.js    (主 bundle)
│   └── vendor-xyz456.js   (第三方库)
└── index.html             (入口 HTML)
```

---

## 📚 扩展阅读

- 📖 完整文档：`CDN-CONFIG.md`
- 🔍 配置示例：`cdn-config.example.js`
- ⚙️ Vite 配置：`vite.config.mjs`

---

## 🎉 完成！

现在你已经掌握了 CDN 配置的基础用法，可以根据项目需求添加其他依赖了！

**下一步**：
- 浏览 `cdn-config.example.js` 查看更多库的配置
- 阅读 `CDN-CONFIG.md` 了解高级用法
- 运行 `npm run build:h5` 测试效果

祝你使用愉快！ 🚀
