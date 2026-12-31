import { defineConfig } from "vite-plus"

export default defineConfig({
  test: { include: ["{src,scripts}/**/*.test.ts"] },
})
