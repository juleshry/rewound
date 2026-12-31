import { expect, test } from "vite-plus/test"
import { hashInlineScripts } from "./headers.ts"

// SHA-256 of "alert(1)"
const ALERT_HASH = "'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI='"

test("hashes inline scripts, whatever their attributes", () => {
  const html = `<script>alert(1)</script><p>x</p><script type="module" data-src="x">alert(1)</script>`
  expect(hashInlineScripts(html)).toEqual([ALERT_HASH, ALERT_HASH])
})

test("skips external scripts", () => {
  expect(hashInlineScripts(`<script type="module" src="/a.js"></script>`)).toEqual([])
})

test("keeps whitespace and line breaks, which are part of the hash", () => {
  const [hash] = hashInlineScripts("<script>\nalert(1)\n</script>")
  expect(hash).toBeDefined()
  expect(hash).not.toBe(ALERT_HASH)
})
