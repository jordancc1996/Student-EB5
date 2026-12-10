# Menu links, 2026-12-09

Compared built HTML from `dist-job-c` (main `020bf2f`, same pages as the footer change) with `dist-menu` (this change). Asset hashes, astro-island uids, Radix ids, and grandfathering countdown digits were ignored when proving the remaining difference.

## What changed

- Standalone mobile "Tools" item removed from `mainLinks`. The Tools group heading still links to `/eb5-investment-immigration-tools`.
- "The H-1B to EB-5 Guide" href: `/resources` → `/research/5-reasons-switch-h1b-to-eb5`.
- The article is `src/content/blog/5-reasons-switch-h1b-to-eb5.md`. Its hero is `blog-h1b-to-eb5-switch.jpg`. The label was not renamed.
- The same label in the footer was a hardcoded copy and was given the same href.

## HTML

- 149 HTML files on each side. 126 changed. 23 byte-identical redirect stubs (no nav or footer).
- After putting the guide href back and removing the standalone Tools anchor, 148 files match. `tools/grandfathering-countdown/index.html` differs only by the live clock (296 days / 02 hours vs 295 days / 01 hours).
- 252 guide anchors (126 pages × nav and footer).
- Header script: `Header.CGMYTkBk.js` 34,188 bytes → `Header.CdtG96LX.js` 34,192 bytes. Shared. Every page that loads the header gets the new hash. Closed header pixels did not change.

## Screenshots

Folder: `docs/reports/2026-12-09-menu-header/`.

Playwright Chromium, DPR 1, same session. Closed shots clip `nav.nav-simple`. Homepage served locally: main on port 4510, this change on port 4511.

| Shot | Sizes | Mean pixel difference |
|---|---|---|
| 375 closed | 375×72 both | 0.0000 |
| 1440 closed | 1440×65 both | 0.0000 |
| 375 open menu | 375×812 both | 4.6939 (the Tools row is gone) |
| 1440 resources menu | 1440×900 both | 0.0000 (same labels) |

Open-menu link read from the page:

- Main mobile list includes `Tools -> /eb5-investment-immigration-tools` between News and FAQ, and a second Tools group heading with the same href.
- This change's mobile list goes News, FAQ. One Tools link remains, the group heading, href `/eb5-investment-immigration-tools`.
- Guide href on this change, mobile and desktop: `/research/5-reasons-switch-h1b-to-eb5`.

## test:balance

`npx playwright install chromium`, then `npm run test:balance`. `dist/` was empty, so it was a junction to `dist-menu`, served at `http://127.0.0.1:4325`. Exit 0. Article rails passed for 53 articles at 375/768/1280/1440/1680/1920/2400/2560/3440. 36 printed notes are heading/body text-align mismatches at 0% imbalance. None exceeded the 15% gap. The script does not fail on those notes. They are in body sections this change does not restyle.

## Secret check

Searched committed `src`, `docs`, `scripts`, `public`, and the report files for `protection-bypass`, `VERCEL_AUTOMATION_BYPASS`, and `x-vercel-protection-bypass`. No matches. `git ls-files` tracks no `.env` file. `.env.local` is untracked and has no key whose name contains bypass or protection. The value was not printed.
