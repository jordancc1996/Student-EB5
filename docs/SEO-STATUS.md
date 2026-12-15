# StudentEB5 — SEO status

Last updated: 2026-12-14. Main: 04a2194.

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
| 2026-12-08 | Grace-period research hero served as quality-93 WebP at 1920px | merged | PR #17 / e606dbf |
| 2026-12-08 | Footer Tools list reads the shared navigation catalog | merged. Header script is 702 bytes larger. Homepage LCP gap about 0 ms | PR #18 / 00b4e16 |
| 2026-12-09 | Record the merged bulletin, hero, and footer changes | merged | PR #19 / 020bf2f |
| 2026-12-09 | Drop the extra mobile Tools item. Point The H-1B to EB-5 Guide at the switch article | merged. Closed header pixel difference 0. test:balance exit 0 | PR #20 / aa88be1 |

## Open items (in order)
1. `content/processing-times-faq-split`: FAQ process-steps retarget + I-526E processing-time keyword split. Staged, waiting for owner merge.
2. Remaining experiment: 1b grace-period proposed-rule H2, 1c OPT calculator slash + title, 1d F-1 pillar.
3. Rank Tracker: add the eight achievable terms after owner reviews the volume/KD list; drop junk (`h us`, `process card`, `green card green`).
4. Pathway consolidation deferred to 2027-01-19.
5. Leave `ways-to-fund-eb5-investment-2026` on "eb5 loan" until the 2026-12-28 check-in.

## Known exceptions
- Grandfathering countdown HTML includes a live clock. Ignore those digits and the matching astro-island uid in HTML diffs.
