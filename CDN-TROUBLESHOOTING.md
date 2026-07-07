# CDN 配置故障排除指南

## 已解决的问题

### ❌ 问题 1: `@vue/devtools-api` 模块未找到

**错误信息**:
```
Uncaught TypeError: Failed to resolve module specifier "@vue/devtools-api". 
Relative references must start with either "/", "./", or "../".
```

**原因**: 
`vue-router` 依赖 `@vue/devtools-api`，但该依赖没有通过 CDN 加载。

**解决方案**:
在 `cdn-config.js` 中添加 `@vue/devtools-api`:

```javascript
{
  name: '@vue/devtools-api',
  global: 'VueDevtoolsApi',
  js: 'https://cdn.jsdelivr.net/npm/@vue/devtools-api@6.5.1/lib/esm/index.js',
  h5Only: true,
}
```

✅ **已修复**

---

### ❌ 问题 2: Vue 不提供 `injectHook` 导出

**错误信息**:
```
Uncaught SyntaxError: The requested module 'vue' does not provide an export named 'injectHook'
```

**原因**: 
uni-app 依赖 Vue 的内部 API（如 `injectHook`），这些 API 在生产版本的 runtime-only 构建中不会导出。

**错误配置**:
```javascript
// ❌ 错误：runtime-only 生产版本
js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js'
```

**正确配置**:
```javascript
// ✅ 正确：完整开发版本（包含内部 API）
js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.esm-browser.js'
```

**为什么使用开发版本？**
- uni-app 需要访问 Vue 的内部 API
- 完整开发版本（`vue.esm-browser.js`）导出所有必要的 API
- 虽然文件稍大，但这是 uni-app + CDN 的必要权衡

✅ **已修复**

---

## 最终配置

### cdn-config.js（正确版本）

```javascript
export const cdnModules = [
  {
    name: 'vue',
    global: 'Vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.esm-browser.js', // ✅ 完整版
    h5Only: true,
  },
  {
    name: 'vue-router',
    global: 'VueRouter',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
    h5Only: true,
  },
  {
    name: '@vue/devtools-api',
    global: 'VueDevtoolsApi',
    js: 'https://cdn.jsdelivr.net/npm/@vue/devtools-api@6.5.1/lib/esm/index.js',
    h5Only: true,
  },
]
```

---

## Vue 版本说明

### Vue 3 的不同构建版本

| 文件名 | 说明 | 包含内部 API | 适用场景 |
|--------|------|-------------|----------|
| `vue.runtime.esm-browser.js` | Runtime 开发版 | ✅ | 普通 Vue 3 应用（开发） |
| `vue.runtime.esm-browser.prod.js` | Runtime 生产版 | ❌ | 普通 Vue 3 应用（生产）|
| `vue.esm-browser.js` | 完整开发版 | ✅ | **uni-app（推荐）** |
| `vue.esm-browser.prod.js` | 完整生产版 | ❌ | 不推荐 uni-app 使用 |

### 为什么 uni-app 特殊？

uni-app 使用了 Vue 的内部 Composition API：
- `injectHook` - 注入生命周期钩子
- `warn` - 开发警告
- 其他内部工具函数

这些 API 在标准的生产构建中被移除，导致运行时错误。

---

## 验证步骤

### 1. 检查 Import Map

构建后查看 `dist/build/h5/index.html`：

```html
<script type="importmap">
{
  "imports": {
    "vue": "https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.esm-browser.js",
    "vue-router": "https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js",
    "@vue/devtools-api": "https://cdn.jsdelivr.net/npm/@vue/devtools-api@6.5.1/lib/esm/index.js"
  }
}
</script>
```

✅ 确保包含所有三个模块

### 2. 测试页面加载

在浏览器中打开构建后的页面：

```bash
# 本地测试服务器
cd dist/build/h5
python -m http.server 8080
# 或使用其他静态服务器
```

访问 `http://localhost:8080`

### 3. 检查浏览器控制台

**成功标志**：
- ✅ 无模块解析错误
- ✅ 无导出名称错误
- ✅ 页面正常渲染

**失败标志**：
- ❌ "Failed to resolve module specifier"
- ❌ "does not provide an export named"
- ❌ 页面空白或报错

---

## 性能影响

### 文件大小对比

| 版本 | 未压缩 | Gzip 压缩 |
|------|--------|----------|
| `vue.runtime.esm-browser.prod.js` | ~520 KB | ~187 KB |
| `vue.esm-browser.js` | ~590 KB | ~214 KB |
| **差异** | **+70 KB** | **+27 KB** |

### 实际影响

使用完整版 Vue 虽然增加了约 27 KB（Gzip 后），但：
- ✅ 确保 uni-app 正常运行
- ✅ CDN 缓存优势依然显著
- ✅ 总体仍比打包进 bundle 小得多

---

## 其他常见问题

### Q1: 可以使用生产压缩版吗？

**A**: 不推荐。`vue.esm-browser.prod.js` 虽然更小，但会移除内部 API，导致 uni-app 报错。

### Q2: 为什么不用 UMD 版本？

**A**: Import Maps 需要 ESM 格式。UMD（`vue.global.js`）不兼容。

### Q3: 其他框架也有这个问题吗？

**A**: 仅 uni-app 等使用 Vue 内部 API 的框架会遇到。标准 Vue 3 应用可以安全使用 runtime-only 生产版本。

### Q4: 可以自己构建 Vue 吗？

**A**: 可以，但复杂且难以维护。推荐使用官方完整开发版。

---

## 依赖关系图

```
uni-app
  ├── vue (需要内部 API)
  │   └── vue.esm-browser.js ✅
  ├── vue-router
  │   ├── vue
  │   └── @vue/devtools-api ✅
  └── @vue/devtools-api ✅
```

**关键点**：
- Vue 必须使用完整版
- vue-router 依赖 @vue/devtools-api
- 三个包都必须配置

---

## 更新日志

### 2024-01 - 初始问题与解决

**问题**:
1. ❌ `@vue/devtools-api` 未配置
2. ❌ 使用了 Vue runtime-only 生产版

**解决**:
1. ✅ 添加 `@vue/devtools-api` CDN 配置
2. ✅ 切换到 Vue 完整开发版

**结果**:
- ✅ 页面正常加载
- ✅ 所有功能正常
- ✅ CDN 优化生效

---

## 联系与支持

如遇到其他问题：
1. 检查浏览器控制台错误信息
2. 查看 Network 面板确认 CDN 资源加载
3. 参考本文档中的验证步骤
4. 联系项目维护者

---

**最后更新**: 2024-01
**状态**: ✅ 已解决所有已知问题
