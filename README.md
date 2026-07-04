# -Fetch-GitHub-Repos-for-Freelancer-Portfolio — ENG-32747

Vanilla JS tool for looking up a GitHub account's public repositories.
No frameworks, no build step — native `fetch()` and ES modules.

## Run it

Browsers block ES module `import` from the `file://` protocol, so don't
just double-click `index.html`. Serve the folder locally instead:

```bash
cd -Fetch-GitHub-Repos-for-Freelancer-Portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

(Any static server works — `npx serve`, VS Code's Live Server, etc.)


## Structure

```
-Fetch-GitHub-Repos-for-Freelancer-Portfolio/
├── index.html            Markup only — no inline styles or scripts
├── css/
│   ├── tokens.css         Colors, spacing, type, shadows — the only file with hex values
│   ├── layout.css         Page shell, resets, typography, top accent bar, brand row
│   ├── components.css     Search form, status ticker, repo cards
│   └── states.css         Loading / empty / error panels
└── js/
    ├── config.js           Constants (API base URL, timeout, validation regex)
    ├── sanitize.js         Safe DOM text helpers — no innerHTML with untrusted data
    ├── validate.js         Username format validation
    ├── api.js              All network calls (fetch + timeout) live here only
    ├── dom.js              Single source of element references
    ├── status.js           Status ticker / live-region updates
    ├── language-colors.js  Fixed language → color lookup for the repo language dot
    ├── render.js           Builds repo cards and state panels
    ├── analytics.js        Simulated telemetry ping
    └── app.js              Entry point — wires the above together
```

## Design notes

- **Color**: neutral palette plus one deliberate signature accent
  (indigo, `--color-accent` in `tokens.css`) used only for primary
  actions, links, and focus states — never as background wallpaper.
  Red is still reserved strictly for error/invalid states.
- **Type**: three roles, each with a job — **Sora** for headings
  (display face, used with restraint), **Inter** for body copy,
  **IBM Plex Mono** for data and the status ticker (ticket ID, repo
  stats, language tags).
- **Spacing**: 16px / 32px rhythm, with an 8px half-step for tight controls.
- **Elevation**: a small shadow scale (`--shadow-sm/md/lg`) gives the
  search card and repo cards depth; cards lift slightly on hover.
- **Language dots**: each repo card shows a small colored dot next to
  its language, using the same color convention GitHub itself uses
  (`js/language-colors.js`) — a real scanning aid, not decoration.
- **Brand mark**: the header uses an original abstract "connected
  nodes" SVG icon (not GitHub's logo, which is trademarked).
- **Accessibility**: labeled inputs, `aria-invalid` + inline errors on
  bad input, `aria-live` regions for status and results, visible focus
  rings (indigo glow on the input, outline on buttons/links), full
  keyboard operability.
- **Security**: every value from the GitHub API or the input field
  passes through `sanitize.js`'s `textContent`-based helpers before
  hitting the DOM — `innerHTML` is never used with untrusted data.

## Known limitation

Calls the public GitHub API unauthenticated (60 requests/hour per IP).
Fine for internal/demo use; add a token + server-side proxy before
rolling out to real floor staff at volume.