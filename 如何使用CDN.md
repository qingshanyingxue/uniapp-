# 如何在 uni-app 中使用 CDN

## ⚠️ 首先：重要限制

**uni-app 无法对 Vue 和 Vue Router 使用 CDN。**

但是，你可以对**其他第三方库**使用 CDN！

---

## ✅ 可以 CDN 化的库

### HTTP 请求库

#### Axios 示例

1. 在 `cdn-config.js` 中添加：

```javascript
export const cdnModules = [
  {
    name: 'axios',
    global: 'axios',
    js: 'https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/esm/axios.min.js',
    h5Only: true,
  },
]
```

2. 在代码中正常使用：

```javascript
import axios from 'axios'

axios.get('/api/data').then(res => {
  console.log(res.data)
})
```

3. 构建：

```bash
npm run build:h5
```

4. 结果：axios 通过 CDN 加载，不会打包进 bundle ✅

---

### 日期处理库

#### Day.js 示例

1. 配置：

```javascript
{
  name: 'dayjs',
  global: 'dayjs',
  js: 'https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js',
  h5Only: true,
}
```

2. 使用：

```javascript
import dayjs from 'dayjs'

const now = dayjs().format('YYYY-MM-DD')
console.log(now)
```

---

### 工具库

#### Lodash 示例

1. 配置：

```javascript
{
  name: 'lodash-es',
  global: '_',
  js: 'https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/lodash.js',
  h5Only: true,
}
```

2. 使用：

```javascript
import { debounce } from 'lodash-es'

const handleSearch = debounce((value) => {
  console.log('搜索:', value)
}, 300)
```

---

### 图表库

#### ECharts 示例

1. 配置：

```javascript
{
  name: 'echarts',
  global: 'echarts',
  js: 'https://cdn.jsdelivr.net/npm/echarts@5.4.3/dist/echarts.min.js',
  h5Only: true,
}
```

2. 使用：

```vue
<script setup>
import * as echarts from 'echarts'
import { onMounted } from 'vue'

onMounted(() => {
  const chart = echarts.init(document.getElementById('chart'))
  chart.setOption({
    // 配置项
  })
})
</script>

<template>
  <div id="chart" style="width: 600px; height: 400px;"></div>
</template>
```

---

## 📝 配置步骤

### 1. 编辑 cdn-config.js

```javascript
export const cdnModules = [
  // 添加你需要的库
  {
    name: '包名',
    global: '全局变量名',
    js: 'CDN地址',
    h5Only: true,
  },
]
```

### 2. 安装 npm 包（仍需安装）

```bash
npm install axios dayjs lodash-es
```

为什么还要安装？
- 开发环境需要
- TypeScript 类型提示
- 代码提示和自动补全

### 3. 构建项目

```bash
npm run build:h5
```

### 4. 验证结果

查看 `dist/build/h5/index.html`：

```html
<script type="importmap">
{
  "imports": {
    "axios": "https://cdn.jsdelivr.net/npm/axios@1.6.7/...",
    "dayjs": "https://cdn.jsdelivr.net/npm/dayjs@1.11.10/...",
    "lodash-es": "https://cdn.jsdelivr.net/npm/lodash-es@4.17.21/..."
  }
}
</script>
```

看到 Import Maps 说明配置成功 ✅

---

## 💡 更多示例

查看 `cdn-config.example.js` 文件，包含 20+ 常用库配置：

- HTTP 库（axios、ky）
- 日期库（dayjs、date-fns）
- 工具库（lodash、ramda）
- UI 库（element-plus、ant-design-vue）
- 图表库（echarts、chart.js）
- 动画库（gsap、animejs）
- 富文本编辑器（tinymce、quill）
- 数据处理（xlsx、json5）
- 加密库（crypto-js、jsencrypt）
- 其他（qrcode、clipboard、js-cookie）

---

## ⚙️ 环境说明

### 开发环境（npm run dev:h5）

- ❌ CDN **不生效**
- ✅ 使用本地 node_modules
- 原因：便于调试和热更新

### 生产环境（npm run build:h5）

- ✅ CDN **生效**
- ✅ 配置的库通过 CDN 加载
- ✅ Bundle 体积减小

### 小程序平台

- ❌ CDN **不生效**
- ✅ 所有依赖打包进 bundle
- 原因：小程序不支持外部脚本

---

## 📊 效果对比

### 不使用 CDN

```
Bundle: 320 KB
  ├── Vue: 140 KB
  ├── Vue Router: 30 KB
  ├── uni-app: 50 KB
  ├── axios: 15 KB
  ├── dayjs: 7 KB
  ├── lodash: 20 KB
  └── 应用代码: 58 KB
```

### 使用 CDN（axios + dayjs + lodash）

```
Bundle: 278 KB  (减少 42 KB)
  ├── Vue: 140 KB
  ├── Vue Router: 30 KB
  ├── uni-app: 50 KB
  └── 应用代码: 58 KB

CDN: 42 KB
  ├── axios: 15 KB
  ├── dayjs: 7 KB
  └── lodash: 20 KB
```

节省：**~13%** 的 bundle 体积 ✅

---

## ❓ 常见问题

### Q: 为什么 Vue 不能用 CDN？

**A**: uni-app 需要 Vue 的内部 API，这些 API 不对外导出。详见 `CDN-UNIAPP-LIMITATION.md`。

### Q: 开发环境为什么看不到 CDN？

**A**: CDN 仅在生产构建时启用，开发环境使用本地依赖便于调试。

### Q: 需要安装 npm 包吗？

**A**: 需要！虽然生产环境用 CDN，但开发环境和类型提示仍需要本地包。

### Q: 怎么知道 CDN 地址？

**A**: 
1. 查看 `cdn-config.example.js`
2. 访问 [jsDelivr](https://www.jsdelivr.com/)
3. 搜索包名，复制 ESM 地址

### Q: 可以用其他 CDN 吗？

**A**: 可以！只要提供 ESM 格式的文件即可：
- jsDelivr: `https://cdn.jsdelivr.net/npm/`
- unpkg: `https://unpkg.com/`
- cdnjs: `https://cdnjs.cloudflare.com/ajax/libs/`

---

## 🎯 推荐配置

### 小型项目

```javascript
// 不使用 CDN，简单直接
export const cdnModules = []
```

### 中型项目

```javascript
// 对常用工具库使用 CDN
export const cdnModules = [
  { name: 'axios', js: '...' },
  { name: 'dayjs', js: '...' },
]
```

### 大型项目

```javascript
// 对所有大型库使用 CDN
export const cdnModules = [
  { name: 'axios', js: '...' },
  { name: 'dayjs', js: '...' },
  { name: 'lodash-es', js: '...' },
  { name: 'echarts', js: '...' },
]
```

---

## 🚀 下一步

1. **阅读限制说明**: `CDN-UNIAPP-LIMITATION.md`
2. **查看示例配置**: `cdn-config.example.js`
3. **尝试添加依赖**: 编辑 `cdn-config.js`
4. **构建测试**: `npm run build:h5`
5. **验证效果**: 查看 bundle 大小

---

## 📞 需要帮助？

- 完整文档：`CDN-CONFIG.md`
- 快速入门：`CDN-QUICKSTART.md`
- 问题排查：`CDN-TROUBLESHOOTING.md`
- 项目总结：`CDN-FINAL-SUMMARY.md`

祝你使用愉快！🎉
