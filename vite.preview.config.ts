import { existsSync, readFileSync } from "node:fs"
import { defineConfig } from "vite"
import { parseHeaders } from "./scripts/headers.ts"

// Serves the built pages as plain static files, with the headers the host will send.
// It leaves out Start's plugin, which would answer from the server bundle instead.
export default defineConfig({
  appType: "mpa",
  build: { outDir: "dist/client" },
  plugins: [
    {
      name: "serve-not-found-page",
      // Static hosts do this for unknown addresses. Vite only answers with an empty 404.
      configurePreviewServer: (server) => () => {
        server.middlewares.use((request, response, next) => {
          const { pathname } = new URL(request.url ?? "/", "http://localhost")
          // Vite has already turned /help into /help.html, if that file exists.
          if (existsSync(`dist/client${pathname}`)) return next()
          response.statusCode = 404
          response.setHeader("Content-Type", "text/html")
          response.end(readFileSync("dist/client/404.html"))
        })
      },
    },
  ],
  preview: {
    port: 4173,
    strictPort: true,
    headers: parseHeaders(readFileSync("dist/client/_headers", "utf8")),
  },
})
