# StudentEB5 — SEO status

Last updated: 2026-12-08. Main: 5e4bea9 (PR #16). Grace-period hero WebP is on staging, not merged yet.

## Site facts
- Preferred host: https://studenteb5.com · Stack: Astro static site on Vercel · Staging: https://student-eb-5-git-staging-jordancchaplin-gmailcoms-projects.vercel.app
- Business details (this site only): StudentEB5, 1412 Broadway 21st Floor, New York, NY 10018
- Facts file: src/data/program.ts · Navigation data: src/data/navigation.ts · Photo registry: src/data/photoRegistry.ts

## Protected facts and wording
- TEA investment is $800,000 and non-TEA is $1,050,000. Those amounts are the capital investment only. They do not include USCIS fees, regional center fees, or legal fees.
- EB-5 set-aside shares: rural 20%, high unemployment 10%, infrastructure 2%.
- December 2026 Visa Bulletin final action: unreserved China 2017-01-01, unreserved India 2023-12-01, set-asides current for every chargeability area. Source: https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-december-2026.html

## Waiting on
- none

## Baseline and target keywords (dated, from Search Console)
| Page | Keyword | Monthly searches | Baseline position (date) |
|---|---|---|---|

## Change log
| Date | Change | Result | PR / SHA |
|---|---|---|---|
| 2026-12-08 | December 2026 Visa Bulletin month and EB-5 final action dates | merged | PR #16 / 5e4bea9 |
| 2026-12-08 | Grace-period research hero served as quality-93 WebP at 1920px | on staging, speed check next | staging commit pending |

## Open items (in order)
1. Job B: confirm the grace-period hero speed check, then merge.
2. Job C: footer Tools list is still hardcoded in SiteFooter.astro.
3. Mobile menu shows Tools twice. H-1B to EB-5 Guide label points at /resources.

## Known exceptions
- Grandfathering countdown HTML includes a live clock. Ignore those digits and the matching astro-island uid in HTML diffs.
