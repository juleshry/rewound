import { createHash } from "node:crypto"

export function hashInlineScripts(html: string): string[] {
  const scripts = html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)
  return [...scripts]
    .filter(([, attributes = ""]) => !/\ssrc\s*=/i.test(attributes))
    .map(([, , content = ""]) => {
      const hash = createHash("sha256").update(content).digest("base64")
      return `'sha256-${hash}'`
    })
}

export function buildHeaders(script_hashes: string[]): string {
  const policy = [
    "default-src 'none'",
    ["script-src 'self'", ...new Set(script_hashes)].join(" "),
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' https://images.metahub.space https://live.metahub.space",
    "connect-src https://api.strem.io https://link.stremio.com https://v3-cinemeta.strem.io",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ")

  return [
    "/*",
    `  Content-Security-Policy: ${policy}`,
    "  Referrer-Policy: no-referrer",
    "  X-Content-Type-Options: nosniff",
    "",
  ].join("\n")
}

export function parseHeaders(file: string): Record<string, string> {
  const headers = file
    .split("\n")
    .filter((line) => line.startsWith("  "))
    .map((line) => {
      const separator = line.indexOf(":")
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    })
  return Object.fromEntries(headers)
}
