import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { PageLayout } from "../features/layout/page-layout.tsx"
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
    links: [{ rel: "stylesheet", href: global_styles }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <PageLayout>
      <Outlet />
    </PageLayout>
  )
}
