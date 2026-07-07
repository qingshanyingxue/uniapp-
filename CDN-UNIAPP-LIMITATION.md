# uni-app CDN 限制说明

## ⚠️ 重要结论

**uni-app 项目中，Vue 和 Vue Router 无法通过 CDN 外部化。**

## 为什么？

### 技术原因

uni-app 的运行时依赖 Vue 的**内部 API**，这些 API 在任何官方 ESM 构建版本中都不会导出：

```javascript
// uni-app 需要但 Vue ESM 不导出的内部 API
import { injectHook } from 'vue'  // ❌ 不存在
import { warn } from 'vue'        // ❌ 不存在
import { devtools } from 'vue'    // ❌ 不存在
```

### 尝试过的方案

| 方案 | Vue 版本 | 结果 | 错误 |
|------|---------|------|------|
| 方案 1 | `vue.runtime.esm-browser.prod.js` | ❌ 失败 | `injectHook` not exported |
| 方案 2 | `vue.esm-browser.js` | ❌ 失败 | `injectHook` not exported |
| 方案 3 | `vue.esm-browser.prod.js` | ❌ 失败 | `injectHook` not exported |
| 方案 4 | 自定义构建 | 🤔 理论可行 | 维护成本极高 |

**结论**: 所有官方 Vue ESM browser 构建都不导出内部 API。

---

## ✅ 推荐方案

### 方案 A：不使用 CDN（当前配置）

**适用场景**: uni-app 项目

```javascript
// cdn-config.js
export const cdnModules = [
  // Vue 相关全部禁用，打包进 bundle
]
```

**优点**:
- ✅ 开箱即用，无兼容性问题
- ✅ 构建稳定可靠
- ✅ 离线环境也能工作

**缺点**:
- ❌ Bundle 较大（约 280KB）
- ❌ 无法利用 CDN 缓存

---

### 方案 B：部分库使用 CDN

**适用场景**: uni-app + 第三方工具库

```javascript
// cdn-config.js
export const cdnModules = [
  // Vue 和 Vue Router：打包进 bundle
  
  // 其他库：使用 CDN
  {
    name: 'axios',
    global: 'axios',
    js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
    h5Only: true,
  },
  {
    name: 'dayjs',
    global: 'dayjs',
    js: 'https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js',
    h5Only: true,
  },
  {
    name: 'lodash-es',
    global: '_',
    js: 'https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/lodash.js',
    h5Only: true,
  },
]
```

**优点**:
- ✅ Vue 生态正常工作
- ✅ 第三方库利用 CDN 加速
- ✅ 减少部分 bundle 体积

**缺点**:
- ⚠️ 优化效果有限（Vue 占大头）

---

## 📊 Bundle 大小对比

### 当前配置（无 CDN）

```
dist/build/h5/assets/
├── index-CAHgaSdz.js: 279.68 KB
└── 其他模块: ~100 KB
总计: ~380 KB
```

**组成**:
- Vue 3 核心: ~140 KB
- Vue Router: ~30 KB
- uni-app 运行时: ~50 KB
- 应用代码: ~60 KB
- 其他: ~100 KB

### 如果能用 CDN（假设）

```
dist/build/h5/assets/
├── index-xxx.js: 110 KB  (减少 170KB)
└── 其他模块: ~100 KB
总计: ~210 KB
```

**但是**: uni-app 无法实现这种优化 ❌

---

## 🔍 其他框架对比

### 标准 Vue 3 项目

```javascript
// ✅ 可以使用 CDN
export const cdnModules = [
  {
    name: 'vue',
    js: 'https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.runtime.esm-browser.prod.js',
  },
  {
    name: 'vue-router',
    js: 'https://cdn.jsdelivr.net/npm/vue-router@4.3.0/dist/vue-router.esm-browser.js',
  },
]
```

**原因**: 标准 Vue 3 应用不依赖内部 API

### uni-app 项目

```javascript
// ❌ 无法使用 CDN
export const cdnModules = [
  // Vue 必须打包
]
```

**原因**: uni-app 需要访问 Vue 内部实现

---

## 💡 可以 CDN 化的库

虽然 Vue 不行，但以下库在 uni-app 中可以安全使用 CDN：

### HTTP 请求

```javascript
{
  name: 'axios',
  js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
  h5Only: true,
}
```

### 日期处理

```javascript
{
  name: 'dayjs',
  js: 'https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js',
  h5Only: true,
}
```

### 工具函数

```javascript
{
  name: 'lodash-es',
  js: 'https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/lodash.js',
  h5Only: true,
}
```

### 数据可视化

```javascript
{
  name: 'echarts',
  js: 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js',
  h5Only: true,
}
```

### 加密库

```javascript
{
  name: 'crypto-js',
  js: 'https://cdn.jsdelivr.net/npm/crypto-js@4.2.0/crypto-js.js',
  h5Only: true,
}
```

更多示例请查看 `cdn-config.example.js`

---

## 🎯 优化建议

### 1. 代码分割

使用 Vite 的动态导入：

```javascript
// 按需加载
const ECharts = () => import('echarts')

// 路由级别代码分割
const Profile = () => import('./pages/profile.vue')
```

### 2. Tree Shaking

确保正确配置：

```javascript
// package.json
{
  "sideEffects": false
}
```

### 3. 压缩优化

```javascript
// vite.config.mjs
export default {
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
}
```

### 4. 使用第三方库 CDN

对于 axios、dayjs、lodash 等工具库，使用 CDN 可以节省 30-50KB。

---

## ❓ 常见问题

### Q1: 为什么别人的 Vue 3 项目能用 CDN？

**A**: 标准 Vue 3 项目不依赖内部 API，uni-app 是特例。

### Q2: 能否自己构建包含内部 API 的 Vue？

**A**: 理论可行，但：
- 需要修改 Vue 源码
- 构建配置复杂
- 每次 Vue 更新都要重新构建
- 维护成本极高

**不推荐** ❌

### Q3: uni-app 官方会解决这个问题吗？

**A**: 这是架构设计问题，短期内难以改变。uni-app 的跨平台特性依赖这些内部 API。

### Q4: 有什么替代方案？

**A**: 
- 使用 Vite 的代码分割
- 启用 Gzip/Brotli 压缩
- 对第三方库使用 CDN
- 考虑使用标准 Vue 3（如不需要跨平台）

---

## 📝 总结

### uni-app CDN 配置总结

| 库 | 是否支持 CDN | 原因 |
|----|------------|------|
| Vue 3 | ❌ | 需要内部 API |
| Vue Router | ❌ | 依赖 Vue |
| Pinia | ❌ | 依赖 Vue |
| Axios | ✅ | 独立库 |
| Day.js | ✅ | 独立库 |
| Lodash | ✅ | 独立库 |
| ECharts | ✅ | 独立库 |

### 当前配置状态

```
✅ 构建成功
✅ 页面可正常运行
❌ Vue 无法 CDN 化
✅ 其他库可配置 CDN
```

### 下一步操作

1. **接受现状**: Vue 和 Vue Router 打包进 bundle
2. **选择性优化**: 对其他大型库使用 CDN
3. **启用压缩**: 服务器开启 Gzip/Brotli
4. **代码分割**: 使用动态导入优化加载

---

## 📚 参考资料

- [Vue 3 不同构建版本说明](https://vuejs.org/guide/quick-start.html#using-the-es-module-build)
- [uni-app 架构说明](https://uniapp.dcloud.net.cn/tutorial/)
- [Vite 外部化配置](https://vitejs.dev/config/build-options.html#build-rollupoptions)
- [Import Maps 规范](https://github.com/WICG/import-maps)

---

**最后更新**: 2024-01  
**结论**: uni-app 无法对 Vue 使用 CDN，请使用其他优化方案  
**状态**: ✅ 已确认并记录
