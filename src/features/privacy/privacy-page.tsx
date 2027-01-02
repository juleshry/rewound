import { Columns } from "../../components/layout/columns/columns.tsx"
import { Halves } from "../../components/layout/halves/halves.tsx"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { DataList } from "./data-list/data-list.tsx"

/** Every line is a promise: change it along with the code it describes. */
export function PrivacyPage() {
  return (
    <>
      <PageIntro title="Your files stay yours">
        <p>
          Rewound has no accounts, no analytics and no server that receives your files. It runs in
          your browser.
        </p>
      </PageIntro>
      <Halves
        before={
          <DataList title="Stays on this device">
            <li>
              Your Letterboxd and Netflix files. Rewound opens the few files it needs and leaves the
              rest of the zip unread.
            </li>
            <li>Your dates, ratings and matches, until you approve an import.</li>
            <li>Your backup, saved wherever your browser puts downloads.</li>
            <li>
              Your connection to Stremio. Only Stremio receives it, and it’s forgotten when you
              close the tab.
            </li>
          </DataList>
        }
        after={
          <DataList title="Leaves this device">
            <li>Titles, to look them up in Stremio’s catalog.</li>
            <li>Requests for film posters, to Stremio’s image server.</li>
            <li>The changes you approve, to your own Stremio library.</li>
            <li>
              Your IP address, which Stremio and this site’s host can see, as with any website.
            </li>
          </DataList>
        }
      />
      <Columns>
        <div>
          <h3>The home page posters</h3>
          <p>
            This site updates its list of popular films once a week, before you visit. Your browser
            only loads their posters, from Stremio’s image server.
          </p>
        </div>
        <div>
          <h3>Check it yourself</h3>
          <p>
            The code is open. <a href="https://github.com/juleshry/rewound">Read it on GitHub</a>,
            or watch the network panel in your browser while you import.
          </p>
        </div>
        <div>
          <h3>Undoing an import</h3>
          <p>
            Closing the tab clears your import from this page. To change what’s in Stremio, restore
            your backup.
          </p>
        </div>
      </Columns>
    </>
  )
}
