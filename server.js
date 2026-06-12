const http = require('http')
const { WebSocketServer } = require('ws')

const server = http.createServer((req, res) => {
  res.writeHead(200)
  res.end('y-websocket server is running')
})

const wss = new WebSocketServer({ server })

wss.on('connection', (ws, req) => {
  const docName = req.url?.slice(1) || 'default'
  console.log(`Client connected to doc: ${docName}`)

  ws.on('message', (message) => {
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === 1) {
        client.send(message)
      }
    })
  })

  ws.on('close', () => {
    console.log(`Client disconnected from ${docName}`)
  })
})

const PORT = process.env.PORT || 1234
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})