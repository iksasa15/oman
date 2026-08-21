import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function json(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

export function majanApiPlugin(): Plugin {
  return {
    name: 'majan-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/notify-whatsapp' || req.method !== 'POST') {
          next()
          return
        }
        try {
          const payload = JSON.parse((await readBody(req)) || '{}') as { text?: string }
          const text = payload.text?.trim()
          if (!text) {
            json(res, 400, { error: 'text is required' })
            return
          }
          const phone = process.env.CALLMEBOT_PHONE
          const apikey = process.env.CALLMEBOT_APIKEY
          if (!phone || !apikey) {
            json(res, 503, { sent: false, error: 'CALLMEBOT_UNAVAILABLE' })
            return
          }
          const url = new URL('https://api.callmebot.com/whatsapp.php')
          url.searchParams.set('source', 'majan-ai')
          url.searchParams.set('phone', phone)
          url.searchParams.set('text', text)
          url.searchParams.set('apikey', apikey)
          const response = await fetch(url)
          const body = await response.text()
          if (!response.ok) {
            json(res, 503, { sent: false, error: body.slice(0, 280) })
            return
          }
          json(res, 200, { ok: true, sent: true, via: 'callmebot' })
        } catch (error) {
          json(res, 500, { error: error instanceof Error ? error.message : 'notify failed' })
        }
      })
    },
  }
}
