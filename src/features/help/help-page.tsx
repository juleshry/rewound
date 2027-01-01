import { Container } from "../../components/layout/container/container.tsx"
import { Halves } from "../../components/layout/halves/halves.tsx"
import { PageIntro } from "../../components/layout/page-intro/page-intro.tsx"
import { ButtonLink } from "../../components/ui/button/button.tsx"
import { ExportSteps } from "./export-steps/export-steps.tsx"
import styles from "./help-page.module.css"
import { NetflixFilesTable } from "./netflix-files-table/netflix-files-table.tsx"

export function HelpPage() {
  return (
    <>
      <PageIntro title="Get your exports">
        <p>
          You need a file from each service you want to bring over. Ask Netflix first, since it
          takes the longest.
        </p>
      </PageIntro>
      <Halves
        before={
          <ExportSteps
            id="letterboxd"
            service="Letterboxd"
            timing="Do this one today."
            steps={
              <>
                <li>
                  Sign in on{" "}
                  <a href="https://letterboxd.com/settings/data/" target="_blank" rel="noreferrer">
                    Letterboxd’s website
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  , in a browser. The mobile app can’t do this.
                </li>
                <li>
                  Open <strong>Settings</strong>, then <strong>Data</strong>, if you aren’t there
                  already.
                </li>
                <li>
                  Choose <strong>Export your data</strong>.
                </li>
                <li>Keep the zip as it is. You don’t need to open it.</li>
              </>
            }
          />
        }
        after={
          <ExportSteps
            id="netflix"
            service="Netflix"
            timing="This can take up to 30 days."
            steps={
              <>
                <li>
                  Sign in as the account owner and open{" "}
                  <a
                    href="https://www.netflix.com/account/getmyinfo"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Netflix’s request page
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  .
                </li>
                <li>Ask for a copy of your personal information.</li>
                <li>Wait for Netflix to prepare it.</li>
                <li>Download the zip and keep it as it is.</li>
              </>
            }
          >
            <p>
              This file contains sensitive data about your account. Keep it private, and delete it
              when you’ve finished.
            </p>
          </ExportSteps>
        }
      />
      <Container>
        <div className={styles.comparison}>
          <div className={styles.advice}>
            <h2>Netflix has two files. Get the full one.</h2>
            <p>
              The quick list is the <strong>Download All</strong> link at the bottom of your watch
              history. It’s ready at once, but it leaves out what Rewound needs.
            </p>
            <ButtonLink to="/import">Start an import</ButtonLink>
          </div>
          <NetflixFilesTable />
        </div>
      </Container>
    </>
  )
}
