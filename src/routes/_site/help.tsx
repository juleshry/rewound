import { createFileRoute } from "@tanstack/react-router"
import { HelpPage } from "../../features/help/help-page.tsx"

export const Route = createFileRoute("/_site/help")({
  head: () => ({
    meta: [
      { title: "How to export your Netflix and Letterboxd data | Rewound" },
      {
        name: "description",
        content:
          "Step by step: get your Letterboxd export today, and request your full Netflix history.",
      },
    ],
  }),
  component: HelpPage,
})
