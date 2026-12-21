import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Render the same React tree for every visitor, without a runtime server.
export const portfolioHtml = {
  name: 'portfolio-html',
  apply: 'build',
  async transformIndexHtml(html) {
    const root = '<div id="root"></div>'
    if (!html.includes(root)) throw new Error('Missing portfolio root')

    // Only the production deployment should verify the owner's Search Console account.
    const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim()
    if (verification) {
      if (!/^[\w-]+$/.test(verification)) throw new Error('Invalid Google verification tag content')
      html = html.replace('</head>', `<meta name="google-site-verification" content="${verification}" />\n  </head>`)
    }

    const vite = await createServer({
      configFile: false,
      appType: 'custom',
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true, include: [] },
    })
    try {
      const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
      const content = renderToString(createElement(App))
      return html.replace(root, () => `<div id="root">${content}</div>`)
    } finally {
      await vite.close()
    }
  },
  async writeBundle({ dir }) {
    // IndexNow verifies the host via an unlisted, publicly readable text file.
    const key = process.env.INDEXNOW_KEY?.trim()
    if (!key) return
    if (!/^[a-z0-9-]{8,128}$/i.test(key)) throw new Error('Invalid IndexNow key format')
    await writeFile(join(dir, `${key}.txt`), key)
  },
}
