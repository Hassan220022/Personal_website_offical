# Portfolio, Hassan Sherif Mikawi

Production site: https://mikawi.org (and https://www.mikawi.org)

Static portfolio for Hassan Sherif Mikawi, AI engineer in Cairo. It is
served by the Cloudflare Worker `mikawi-portfolio`, which serves the files
in `public/` as static assets.

## What lives here

- `public/index.html`, `public/styles.css`, `public/script.js` — the site.
  One primary action: get in touch by email.
- `public/assets/hassan-mikawi.jpg` — LinkedIn profile photo, decoded at
  deploy time from `hassan-mikawi.jpg.b64` (see below).
- `public/assets/cv_mikawi.pdf` — CV download, decoded at deploy time
  from `cv_mikawi.pdf.part1.b64` and `cv_mikawi.pdf.part2.b64` (see below).
- `worker.js` — serves the static assets, falls back to `index.html`
  for navigation requests, and never serves `.b64` files.
- `wrangler.toml` — Worker name `mikawi-portfolio`, assets directory
  `./public`.
- `.github/workflows/deploy.yml` — on every push to `main`, restores the
  binary assets and runs `wrangler deploy`. It needs two repo secrets:
  `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Binary assets

The photo and the CV are stored in git as base64 text files
(`public/assets/*.b64`) so the whole site can be pushed through
text-only tooling. The CV is split into two numbered parts so no single
file is too large to push. Before any deploy, run:

```bash
python3 scripts/decode-assets.py
```

That writes the real `hassan-mikawi.jpg` and `cv_mikawi.pdf` into
`public/assets/` and removes the `.b64` copies from the working tree.
The decoded files are git-ignored. If you replace the photo or the CV
through the GitHub web UI, upload the real binary files and delete the
matching `.b64` file, and the decode step becomes a no-op.

## Deploy locally

```bash
python3 scripts/decode-assets.py
npx wrangler deploy
```

`wrangler deploy` needs `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` in the environment.

## History

The old React and Vite portfolio that used to live on `main` is preserved
on the branch `archive/react-v1` (from the old head
`0c773861b5f58589a25c5eb6fad0452414f9fb5d`). The old SSH to Proxmox deploy
workflow was replaced by the Cloudflare Worker workflow above. The old
React files that remain in this tree are legacy and are not used by the
Worker or by the deploy workflow.
