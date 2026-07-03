/**
 * Mock 后端服务（零依赖，使用 Node.js 内置 http 模块）
 * 
 * 用法：
 *   node server/mock-server.mjs dev       → http://localhost:3001
 *   node server/mock-server.mjs staging   → http://localhost:3002
 *   node server/mock-server.mjs prod      → http://localhost:3003
 */

import http from 'http'

// ============================================================
//  环境 & 端口映射
// ============================================================
const ENV_MAP = {
  dev:     { name: 'development', port: 3001, color: '\x1b[36m' },   // 青色
  staging: { name: 'staging',     port: 3002, color: '\x1b[33m' },   // 黄色
  prod:    { name: 'production',  port: 3003, color: '\x1b[32m' },   // 绿色
}

const envKey = process.argv[2] || 'dev'
const envConfig = ENV_MAP[envKey]

if (!envConfig) {
  console.error(`❌ 未知环境: ${envKey}\n   可选: dev | staging | prod`)
  process.exit(1)
}

const PORT = envConfig.port
const ENV_NAME = envConfig.name

// ============================================================
//  工具函数
// ============================================================
const reset = '\x1b[0m'
const bold = '\x1b[1m'
const gray = '\x1b[90m'
const { color } = envConfig

function log(method, url, status = 200) {
  const time = new Date().toLocaleTimeString()
  const methodColor = method === 'GET' ? '\x1b[34m' : '\x1b[35m'
  console.log(`${gray}${time}${reset} ${methodColor}${bold}${method}${reset} ${url} → ${status === 200 ? '\x1b[32m' : '\x1b[31m'}${status}${reset}`)
}

function json(res, data, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
    'X-Mock-Env': ENV_NAME,
    'X-Mock-Port': String(PORT),
  })
  res.end(JSON.stringify({ code: 0, data, message: 'ok' }))
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = ''
    req.on('data', (chunk) => { body += chunk })
    req.on('end', () => {
      try { resolve(JSON.parse(body)) } catch { resolve(body) }
    })
  })
}

// ============================================================
//  路由定义
// ============================================================
async function handleRequest(req, res) {
  const { method, url } = req
  const pathname = url.split('?')[0]

  // CORS 预检
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Max-Age': '86400',
    })
    res.end()
    return
  }

  // ---- GET /api/env ---- 返回当前环境信息
  if (pathname === '/api/env' && method === 'GET') {
    log(method, url)
    return json(res, {
      env: ENV_NAME,
      port: PORT,
      nodeVersion: process.version,
      uptime: process.uptime(),
      timestamp: Date.now(),
    })
  }

  // ---- GET /api/test ---- 测试请求（回显请求信息）
  if (pathname === '/api/test' && method === 'GET') {
    log(method, url)
    return json(res, {
      message: `[${ENV_NAME}] GET 请求成功`,
      env: ENV_NAME,
      query: Object.fromEntries(new URL(url, `http://localhost:${PORT}`).searchParams),
      headers: {
        authorization: req.headers.authorization || null,
        userAgent: req.headers['user-agent'],
      },
    })
  }

  // ---- POST /api/test ---- 测试 POST 请求
  if (pathname === '/api/test' && method === 'POST') {
    const body = await readBody(req)
    log(method, url)
    return json(res, {
      message: `[${ENV_NAME}] POST 请求成功`,
      env: ENV_NAME,
      receivedBody: body,
    })
  }

  // ---- GET /api/user/info ---- 模拟用户信息
  if (pathname === '/api/user/info' && method === 'GET') {
    log(method, url)
    return json(res, {
      id: 10001,
      nickname: ENV_NAME === 'production' ? '正式用户' : ENV_NAME === 'staging' ? '测试用户' : '开发用户',
      avatar: 'https://via.placeholder.com/100',
      phone: '138****8888',
      env: ENV_NAME,
    })
  }

  // ---- GET /api/goods/list ---- 模拟商品列表
  if (pathname === '/api/goods/list' && method === 'GET') {
    log(method, url)
    return json(res, {
      env: ENV_NAME,
      total: 3,
      list: [
        { id: 1, title: `[${ENV_NAME}] 商品A`, price: 99 },
        { id: 2, title: `[${ENV_NAME}] 商品B`, price: 199 },
        { id: 3, title: `[${ENV_NAME}] 商品C`, price: 299 },
      ],
    })
  }

  // ---- POST /api/upload ---- 模拟上传
  if (pathname === '/api/upload' && method === 'POST') {
    log(method, url)
    return json(res, {
      env: ENV_NAME,
      message: '上传成功',
      url: `http://localhost:${PORT}/static/mock-file.png`,
    })
  }

  // ---- 404 ----
  log(method, url, 404)
  json(res, { message: `Not Found: ${pathname}`, env: ENV_NAME }, 404)
}

// ============================================================
//  启动服务
// ============================================================
const server = http.createServer(handleRequest)

server.listen(PORT, () => {
  console.log('')
  console.log(`${color}${bold}  ╔══════════════════════════════════════════╗${reset}`)
  console.log(`${color}${bold}  ║  Mock Server [${ENV_NAME.padEnd(11)}]  端口 ${PORT}       ║${reset}`)
  console.log(`${color}${bold}  ╚══════════════════════════════════════════╝${reset}`)
  console.log('')
  console.log(`  ${bold}可用接口：${reset}`)
  console.log(`  ${gray}GET${reset}  http://localhost:${PORT}/api/env          环境信息`)
  console.log(`  ${gray}GET${reset}  http://localhost:${PORT}/api/test         测试 GET`)
  console.log(`  ${gray}POST${reset} http://localhost:${PORT}/api/test         测试 POST`)
  console.log(`  ${gray}GET${reset}  http://localhost:${PORT}/api/user/info    用户信息`)
  console.log(`  ${gray}GET${reset}  http://localhost:${PORT}/api/goods/list   商品列表`)
  console.log(`  ${gray}POST${reset} http://localhost:${PORT}/api/upload       模拟上传`)
  console.log('')
  console.log(`  ${gray}Ctrl+C 停止服务${reset}`)
  console.log('')
})
