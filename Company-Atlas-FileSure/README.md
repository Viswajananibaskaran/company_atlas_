# Company Atlas — FileSure take-home project

A responsive, typo-tolerant directory over the 600 fictional companies supplied in `companies.csv`. All seven original CSV fields are preserved. No credentials, dependencies, database, or network requests are required.

## Run locally

Extract the ZIP. Open `index.html` in a browser, or run:

```sh
npm start
```

Then visit http://localhost:3000. Node 18+ is recommended.

## Deploy on GitHub Pages (free)

1. Create a new **public** GitHub repository named `company-atlas`.
2. Upload the contents of this folder (not the enclosing folder) so `index.html` is at the root. Commit.
3. In the repository, open Settings → Pages. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Wait for GitHub Pages to report a published URL. Open it in an incognito window and test the examples before submission.
5. Submit the public Pages URL and GitHub repository URL. Alternatively, upload this extracted folder to a static host that supports root `index.html`.

## Requirements covered

- Name and former-name search, exact/partial CIN and one-edit full CIN matching.
- Case, punctuation and common Pvt/Ltd variations, missing letters and adjacent transpositions.
- Distinct result records with name, CIN, state, status, incorporation date, capital, and former name.
- Combined state/status filters, live counts, sorting, pagination, reset and detail dialog.
- Empty query browses all records; wrong, punctuation-only or over-120-character input has an actionable no-results state.
- Responsive layout; keyboard-accessible native controls and company-details dialog.
- Uses only the provided fictional dataset.

## Architecture

```
companies.csv → scripts/build-data.py → companies-data.js
                                              ↓
query → normalization → pre-normalized index → scoring → filter + sort
                                                    ↓
                                   pagination → result cards / details
```

- **index.html / styles.css** — semantic responsive presentation.
- **app.js** — client-side state, input events, filters, safe DOM rendering, result pagination, and details.
- **search.js** — reusable, pure search engine. Exact CIN wins, followed by partial CIN, exact names and aliases, prefix/substring, then fuzzy token matches (optimal string alignment edit distance). Former-name results have a small ranking penalty so equally good current names win. All name tokens must match. Extra company words carry a small penalty during fuzzy matching. Identical-name records stay tied by score and are ordered deterministically by name and unique CIN.
- **companies-data.js** — generated snapshot of the complete CSV. No fetch is needed, so double-clicking the HTML also works.
- **tests/search.test.js** — automated regression tests, runnable without installing packages.

For 600 records, an in-memory index gives simple, fast static deployment. A production registry with millions of records would require a server-side search engine, indexed CINs and fuzzy name fields, API pagination, monitoring, security and real data validation.

## Test

```sh
npm test
```

15 automated checks cover data count/identity, empty input, exact and fuzzy names, old names, CIN formats and typos, filters, no matches, long input, and duplicate company names. To regenerate the data after changing the CSV, run `python scripts/build-data.py`.

### Manual demo checks

| Try | Expected behavior |
|---|---|
| Chandka Textiles | Finds Chandika Textiles companies despite missing letter |
| Chandkia Textiles | Adjacent transposition is tolerated |
| Everline Foods | Quillon Agro India Private Limited, with former-name match shown |
| U63241UP2023PTC100000 | Matches the exact CIN |
| Chandika Textiles + Uttar Pradesh | Distinguishes same-name registrations using state and CIN |
| Tamil Nadu + Active | Shows only matching state/status |
| zzxxqqjjv | Useful no-match message |
| Clear search and filters | Returns to all 600 records |
| Mobile browser width | Stacked cards and two-column filters |

## AI-assisted development and validation

The implementation was generated with ChatGPT using the supplied requirements and dataset. During testing, the initial test assumed a name identified exactly one record. Inspection of the CSV showed three companies named Chandika Textiles Private Limited with different CINs, and five companies matching the broader name. The tests were corrected to require the right company in the highest-ranked tied group, rather than forcing an arbitrary unique result. An extra-word scoring penalty was also added for fuzzy ranking. All 15 tests then passed.

Limitations: heuristic fuzzy matching may not find every severe spelling mistake; tied names require state or CIN to disambiguate. The application is a demo over a snapshot, not a live government database.

## Submission

The challenge requests the live link, GitHub repository link, AI chats and a screen-and-camera video. Share the actual AI conversation (review it for private information first). For the video, use the live app and explain in your own words: your implementation, one query from input to result, design trade-offs, what the AI initially got wrong, and what was changed after testing. Do not read from a script.
