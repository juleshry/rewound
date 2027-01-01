import { createRootRoute, HeadContent, Outlet, Scripts, useLocation } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { ImportProvider } from "../features/import-flow/state/import-provider.tsx"
import global_styles from "../styles/global.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rewound" },
      {
        name: "description",
        content: "Import your Netflix and Letterboxd history into Stremio.",
      },
    ],
    links: [
      {
        rel: "preload",
        href: "/fonts/bricolage-grotesque-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: global_styles },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

function RootDocument({ children }: { children: ReactNode }) {
  // Hosts serve 404.html at any unknown address, where React couldn't hydrate it.
  const is_static = useLocation({ select: ({ pathname }) => /^\/404\/?$/.test(pathname) })

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {!is_static && <Scripts />}
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <ImportProvider>
      <Outlet />
    </ImportProvider>
  )
}
