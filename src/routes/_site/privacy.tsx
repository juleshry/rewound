import { createFileRoute } from "@tanstack/react-router"
import { PrivacyPage } from "../../features/privacy/privacy-page.tsx"

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | Rewound" },
      {
        name: "description",
        content:
          "What stays on your device, what is sent to Stremio, and how to check it in the code.",
      },
    ],
  }),
  component: PrivacyPage,
})
