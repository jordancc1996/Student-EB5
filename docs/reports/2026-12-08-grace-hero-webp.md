# Grace-period hero WebP, 2026-12-08

Same session. Warmed each preview page and its `/_astro` images twice (all HTTP 200), then Lighthouse mobile, strictly alternating A then B. Nothing else was running during the measured runs.

- A, main SHA `5e4bea9`, preview: https://student-eb-5-mp81pvb04-jordancchaplin-gmailcoms-projects.vercel.app
- B, staging SHA `470e0ad`, preview: https://student-eb-5-3gqon3vy5-jordancchaplin-gmailcoms-projects.vercel.app
- Page: `/research/h1b-60-day-grace-period-layoff-guide`
- Lighthouse 13.7.0, mobile form factor, headless Chrome. Simulated is the default throttling method. Devtools is `--throttling-method=devtools`.
- LCP is the audit value in milliseconds. Observed LCP is the trace value. Phases are the observed breakdown of the median simulated or devtools run (the middle run after sorting that method's LCP).

## Simulated

| Order | Side | LCP | Observed LCP | TBT |
|---|---|---|---|---|
| 1 | A | 3906 | 893 | 107 |
| 2 | B | 2932 | 555 | 147 |
| 3 | A | 4163 | 574 | 169 |
| 4 | B | 2906 | 1531 | 93 |
| 5 | A | 4238 | 541 | 157 |
| 6 | B | 2967 | 533 | 135 |
| 7 | A | 4314 | 840 | 136 |
| 8 | B | 2816 | 720 | 122 |
| 9 | A | 4207 | 553 | 106 |
| 10 | B | 2834 | 1646 | 149 |
| 11 | A | 4158 | 485 | 121 |
| 12 | B | 2812 | 456 | 97 |
| 13 | A | 4042 | 710 | 73 |
| 14 | B | 2925 | 518 | 114 |
| 15 | A | 4539 | 526 | 97 |
| 16 | B | 2879 | 729 | 88 |
| 17 | A | 4137 | 512 | 289 |
| 18 | B | 2952 | 524 | 290 |

Median LCP: A 4163, B 2906. Gap B−A = −1257 ms.

Median TBT: A 121, B 122.

Median-run phases (ms):

| Side | TTFB | Load delay | Load time | Render delay |
|---|---|---|---|---|
| A (run 3, LCP 4163) | 151 | 92 | 142 | 190 |
| B (run 4, LCP 2906) | 1138 | 57 | 137 | 199 |

Run 4's observed TTFB is an outlier. The other B simulated runs had observed LCP between 456 and 729. The simulated LCP for that run is still the median.

## Devtools

| Order | Side | LCP | TBT |
|---|---|---|---|
| 19 | A | 6112 | 2330 |
| 20 | B | 4151 | 1877 |
| 21 | A | 6022 | 1474 |
| 22 | B | 4571 | 1769 |
| 23 | A | 6091 | 2224 |
| 24 | B | 4550 | 1645 |
| 25 | A | 6266 | 2120 |
| 26 | B | 4646 | 1012 |
| 27 | A | 6154 | 2399 |
| 28 | B | 4162 | 2325 |

Median LCP: A 6112, B 4550. Gap B−A = −1562 ms.

Median TBT: A 2224, B 1769. Devtools TBT swings by more than a second on the same side, so the machine was not quiet. The LCP gap stays negative on every pair.

Median-run phases (ms):

| Side | TTFB | Load delay | Load time | Render delay |
|---|---|---|---|---|
| A (run 19, LCP 6112) | 645 | 129 | 5296 | 42 |
| B (run 24, LCP 4550) | 664 | 89 | 3747 | 49 |

Pass: devtools median gap is below +100 ms, and the simulated median gap is below +150 ms.

## Image bytes

Lighthouse requested only the hero (lazy images stayed unloaded). Transfer size on run 5: A 558,878 bytes for the JPEG, B 283,898 bytes for the WebP.

The earlier full-page inventory at `59b08c2` was 2,843,407 bytes, of which the hero JPEG was 558,317. Replacing that file with the 283,484-byte WebP leaves 2,568,574 bytes, under the `a57ce8c` total of 2,580,350.
