import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import http from 'node:http'
import https from 'node:https'

function playgroundProxy(): PluginOption {
  return {
    name: 'playground-proxy',
    configureServer(server) {
      server.middlewares.use('/__proxy__', (req, res) => {
        const raw = (req.url ?? '').replace(/^\/+/, '')
        let target: URL
        try {
          target = new URL(decodeURIComponent(raw))
        } catch {
          res.statusCode = 400
          res.end('Bad proxy URL')
          return
        }
        if (target.protocol !== 'http:' && target.protocol !== 'https:') {
          res.statusCode = 400
          res.end('Only http/https allowed')
          return
        }
        const lib = target.protocol === 'https:' ? https : http
        const { host: _omit, ...forwardHeaders } = req.headers
        const proxyReq = lib.request(
          {
            method: req.method,
            hostname: target.hostname,
            port: target.port || (target.protocol === 'https:' ? 443 : 80),
            path: target.pathname + target.search,
            headers: { ...forwardHeaders, host: target.host },
          },
          (pres) => {
            res.writeHead(pres.statusCode ?? 502, pres.headers)
            pres.pipe(res)
          },
        )
        proxyReq.on('error', (err) => {
          res.statusCode = 502
          res.end('Proxy error: ' + err.message)
        })
        req.pipe(proxyReq)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), playgroundProxy()],
})
