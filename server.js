const http = require('http')
const { setupWSConnection } = require('y-websocket/bin/utils')
const { WebSocketServer } = require('ws')

const host = process.env.HOST || '0.0.0.0'
const port = process.env.PORT || 1234

// シンプルなHTTPサーバー（Renderのヘルスチェック用）
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Runespire WS Server is running\n')
})

// WebSocketサーバー
const wss = new WebSocketServer({ server })

wss.on('connection', (ws, req) => {
  // CORSを許可（どのオリジンからでも接続可能）
  setupWSConnection(ws, req, { gc: true })
})

server.listen(port, host, () => {
  console.log(`Runespire y-websocket server running at ws://${host}:${port}`)
})
