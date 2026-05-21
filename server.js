const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = true
const hostname = 'localhost'
const port = 3001
const app = next({ dev, hostname, port, dir: __dirname })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true)
    handle(req, res, parsedUrl)
  }).listen(port, (err) => {
    if (err) throw err
    console.log(`> Custom server ready on http://localhost:${port}`)
  })
})
