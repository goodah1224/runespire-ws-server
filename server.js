const http = require('http')
const WebSocket = require('ws')
const { setupWSConnection } = require('y-websocket/bin/utils')

const host = process.env.HOST || '0.0.0.0'
const port = parseInt(process.env.PORT || '1234', 10)

// シンプルなHTTPサーバー（Renderのヘルスチェック用）
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Runespire WS Server is running\n')
})

// WebSocketサーバー（WebSocket.Server を使う）
const wss = new WebSocket.Server({ server })

wss.on('connection', (ws, req) => {
  setupWSConnection(ws, req, { gc: true })
})

server.listen(port, host, () => {
  console.log(`Runespire y-websocket server running at ws://${host}:${port}`)
})
