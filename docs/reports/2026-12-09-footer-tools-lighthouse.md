# Shared footer tools, homepage Lighthouse, 2026-12-09

Same session. Warmed each preview homepage and its images twice (all HTTP 200), then Lighthouse 13.7.0 mobile, strictly alternating A then B. One run has a 120 second limit and one retry.

- A, main SHA `e606dbf`, preview: https://student-eb-5-n13x082ku-jordancchaplin-gmailcoms-projects.vercel.app
- B, staging SHA `32395be`, preview: https://student-eb-5-lwkauiuew-jordancchaplin-gmailcoms-projects.vercel.app
- Page: `/` (the only loading change is the shared header script, which this page loads)
- Simulated is the default throttling method. Devtools is `--throttling-method=devtools`.

The homepage LCP element is text, so the phase table has time to first byte and element render delay only.

## Simulated

| Order | Side | LCP | Observed LCP | TBT |
|---|---|---|---|---|
| 1 | A | 1205 | 448 | 413 |
| 2 | B | 1194 | 497 | 441 |
| 3 | A | 1187 | 450 | 487 |
| 4 | B | 1182 | 439 | 360 |
| 5 | A | 1189 | 427 | 393 |
| 6 | B | 1384 | 472 | 379 |
| 7 | A | 1106 | 476 | 281 |
| 8 | B | 1187 | 504 | 412 |
| 9 | A | 2295 | 502 | 296 |
| 10 | B | 1194 | 483 | 576 |
| 11 | A | 2557 | 480 | 471 |
| 12 | B | 1191 | 427 | 299 |
| 13 | A | 1095 | 547 | 544 |
| 14 | B | 1256 | 459 | 365 |
| 15 | A | 1198 | 600 | 608 |
| 16 | B | 1527 | 410 | 301 |
| 17 | A | 1198 | 467 | 228 |
| 18 | B | 1189 | 688 | 314 |

Median LCP: A 1198, B 1194. Gap B−A = −4 ms.

Median TBT: A 413, B 365.

Median-run phases (ms): A TTFB 166, render delay 434. B TTFB 118, render delay 380.

Runs 9 and 11 on A are outliers (2295 and 2557). The median does not use them.

## Devtools

| Order | Side | LCP | TBT |
|---|---|---|---|
| 19 | A | 2299 | 992 |
| 20 | B | 2406 | 1417 |
| 21 | A | 2351 | 1110 |
| 22 | B | 3054 | 1214 |
| 23 | A | 2476 | 1385 |
| 24 | B | 2473 | 1535 |
| 25 | A | 2409 | 1368 |
| 26 | B | 2165 | 1244 |
| 27 | A | 2503 | 1360 |
| 28 | B | 2276 | 847 |

Median LCP: A 2409, B 2406. Gap B−A = −3 ms.

Median TBT: A 1360, B 1244. Devtools TBT moves by several hundred milliseconds on the same side.

Median-run phases (ms): A TTFB 652, render delay 1757. B TTFB 650, render delay 1756.

Pass: simulated median gap is below +150 ms, and the devtools median gap is below +100 ms.
