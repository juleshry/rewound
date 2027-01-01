import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig, lazyPlugins } from "vite-plus"

export default defineConfig({
  fmt: {
    semi: false,
    printWidth: 100,
    ignorePatterns: ["dist", "src/routeTree.gen.ts", "pnpm-lock.yaml", "*.md"],
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "react", "jsx-a11y", "import"],
    categories: {
      correctness: "error",
      suspicious: "error",
    },
    rules: {
      "react/react-in-jsx-scope": "off",
      "typescript/consistent-return": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    ignorePatterns: ["dist", "src/routeTree.gen.ts"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  server: { port: 3000 },
  plugins: lazyPlugins(() => [
    // Emit import.html, not import/index.html, so /import works without a trailing slash redirect.
    tanstackStart({ prerender: { enabled: true, autoSubfolderIndex: false } }),
    // React's plugin must come after Start's.
    viteReact(),
  ]),
})
