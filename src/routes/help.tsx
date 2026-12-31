import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help | Rewound" }] }),
  component: HelpPage,
})

function HelpPage() {
  return (
    <>
      <h1>Getting your exports</h1>
      <h2>Netflix</h2>
      <p>
        Request your data at{" "}
        <a href="https://www.netflix.com/account/getmyinfo">netflix.com/account/getmyinfo</a>. It
        can take up to 30 days. The quick CSV from the viewing activity page isn't enough, because
        it has no resume positions.
      </p>
      <h2>Letterboxd</h2>
      <p>Export your data from your account settings.</p>
    </>
  )
}
