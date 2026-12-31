import { readFileSync } from "node:fs"
import { defineConfig } from "vite"
import { parseHeaders } from "./scripts/headers.ts"

// Serves the built pages as plain static files, with the headers the host will send.
// It leaves out Start's plugin, which would answer from the server bundle instead.
export default defineConfig({
  appType: "mpa",
  build: { outDir: "dist/client" },
  preview: {
    port: 4173,
    strictPort: true,
    headers: parseHeaders(readFileSync("dist/client/_headers", "utf8")),
  },
})
