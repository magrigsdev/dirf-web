import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('la page DIRF expose ses sections et des liens internes valides', async (t) => {
  const vite = await createServer({ server: { middlewareMode: true, ws: false } })

  try {
    const { default: renderToString } = await vite.ssrLoadModule('/tests/render-home.jsx')
    const html = renderToString()
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
    const links = [...html.matchAll(/\shref="#([^"]+)"/g)].map(([, id]) => id)

    await t.test('les ancres de navigation et des CTA existent', () => {
      assert.equal(new Set(ids).size, ids.length)
      assert.ok(links.length >= 13)
      for (const id of links) assert.ok(ids.includes(id), `Ancre manquante : ${id}`)
    })

    await t.test('le menu indique son état et sa cible', () => {
      assert.match(html, /aria-expanded="false" aria-controls="main-navigation"/)
      assert.match(html, /<nav[^>]*id="main-navigation"/)
    })

    await t.test('les expertises et les champs obligatoires sont exposés', () => {
      assert.equal((html.match(/<article\b/g) ?? []).length, 5)
      assert.match(html, /<label for="application">/)
      assert.match(html, /<input[^>]*required/)
      assert.match(html, /<label for="objectives">/)
      assert.match(html, /<textarea[^>]*required/)
    })
  } finally {
    await vite.close()
  }
})
