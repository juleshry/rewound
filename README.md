# Rewound

Import your Netflix and Letterboxd history into Stremio.

> **Status: early development.** There is nothing to use yet.

Rewound will be a free website that reads your Netflix and Letterboxd exports and adds them to your Stremio library. You will see a before / after comparison and approve it before anything is written.

## What it will import

| From | Imported as |
|---|---|
| Films watched, rated or liked on Letterboxd | Watched |
| Films watched or rated on Netflix | Watched |
| Netflix series | Watched, episode by episode |
| Unfinished films and episodes on Netflix | Resume position |
| Letterboxd watchlist and Netflix My List | In your library, unwatched |

Stremio keeps one resume position per series, so only the latest unfinished episode keeps its position.

Rewound is a one-time import, not a continuous sync. It is designed so that running it again with the same files changes nothing.

## How it will work

1. Choose your Letterboxd zip, your Netflix zip, or both.
2. Review any titles that couldn't be matched with certainty.
3. Connect Stremio by approving a link on Stremio's own site.
4. Compare your library before and after, and untick anything you don't want.
5. Download a backup of your current library.
6. Import, then check the result for each title.

## Getting your exports

- **Netflix:** request your data at [netflix.com/account/getmyinfo](https://www.netflix.com/account/getmyinfo). It can take up to 30 days. The quick CSV from the viewing activity page isn't enough, because it has no resume positions.
- **Letterboxd:** export your data from your account settings.

## Privacy

- Your export files are read in your browser and never uploaded. There is no backend, account or analytics.
- Titles are sent to Stremio's catalog to find matches, and approved changes are sent to your Stremio account.
- Rewound never asks for your Stremio, Netflix or Letterboxd password.

## Development

Needs Node 22.18 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

`pnpm build` writes the static site to `dist/client`, and `pnpm preview` serves it with its content security policy.

## Disclaimer

Rewound is an unofficial tool, not affiliated with Stremio, Netflix or Letterboxd. Stremio could restrict or suspend accounts that use unofficial tools.

## Licence

[MIT](LICENSE). The Bricolage Grotesque font is under the [SIL Open Font License](public/fonts/OFL.txt).
