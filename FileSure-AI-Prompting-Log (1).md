# FileSure Take-Home Project — AI Prompting and Development Log

**Candidate:** Viswa Janani B.G.  
**Project:** Company Atlas — Company Search  
**Date:** 29 December 2026  
**AI tool:** ChatGPT  

- **Source repository:** https://github.com/Viswajananibaskaran/Company-Atlas-FileSure
- **Published application:** https://company-atlas-janani.scentedfudge16.chatgpt.site
- **Alternative Vercel deployment:** https://companyatlas-mu.vercel.app (404 troubleshooting ongoing at the time of this log)

## 1. Purpose and scope

This document summarizes the actual AI-assisted conversation used to implement and troubleshoot the FileSure company-search assignment. It records the prompts, requirements supplied through screenshots, AI recommendations, implementation decisions, validation results and unresolved issues.

Quoted text reproduces the candidate's typed prompts. Screenshot-only messages are described rather than reproduced. Assistant responses are condensed unless identified as exact quotations. Sensitive authentication information is omitted. This is a conversation summary, not a verbatim transcript or a claim that every implementation decision was made independently by the candidate.

## 2. Original assignment and input

The candidate supplied screenshots of the FileSure task and the original `companies.csv` dataset. The task explicitly encouraged using AI and emphasized prompting, checking AI output, explaining decisions and building a useful product.

The requirements visible in the assignment screenshots were:

- Build a search page using the supplied list of 600 fictional companies.
- Search by registered name, former name or company number, including spelling mistakes.
- Display enough information to distinguish companies with similar names.
- Filter by state and company status.
- Provide a clear empty or no-match state and suggestions on what to try next.
- Support a pleasant, clear experience on laptops and mobile phones.
- Handle empty, incorrect and very long input.
- Publish the project and submit a live URL, GitHub repository, AI chats and a screen-and-camera demonstration video.

The assessment weights shown in the task were AI steering (35 points), architecture (20), functionality (20), presentation (15) and design (10).

The AI inspected the supplied CSV and found 600 company records, 600 unique company numbers, 10 states and four company statuses. Each record has seven fields: company number, current name, old name, state, incorporation date, status and paid-up capital in INR.

## 3. Chronological prompt and response log

### Interaction 1 — Project creation under a deadline

**Candidate's actual prompt:**

> i have 1 hr left give me full project

**Additional input:** Three screenshots of the FileSure task covering the requirements, deliverables and demonstration-video instructions, plus the supplied CSV.

**AI response and actions:**

- Proposed a complete project using the original data rather than generating substitute records.
- Inspected the CSV structure and checked company-number uniqueness.
- Created a dependency-free HTML, CSS and JavaScript implementation named **Company Atlas**.
- Added fuzzy matching, former-name lookup, CIN lookup, state/status filtering, sorting, pagination, record details and useful no-result messages.
- Created a Node.js development server, automated tests, data-conversion script and README.
- Packaged the project in a ZIP.
- Published the static application and returned the public live URL.
- Explained the source-code upload, manual checks and video-submission requirements.

**How this prompt steered the work:** It combined a strict time constraint with authentic task screenshots and the original data. The AI could infer the acceptance criteria and prioritize a functioning application over unnecessary infrastructure. The initial typed request was broad; the screenshots provided the specific requirements.

### Interaction 2 — Local execution error

**Candidate's actual input:** Screenshot of Windows Command Prompt showing `npm start` executed from the user home directory; npm returned `ENOENT` because it could not find `package.json`.

**AI response:**

- Identified the working-directory issue rather than treating it as a search-application defect.
- Recommended extracting the project, opening its folder, and running `npm start` in that directory.
- Explained that `index.html` can also be opened directly without starting a server.
- Pointed to the already-published live project as a deadline-friendly alternative.

**Prompting technique:** Sharing the actual error with the command and working directory provided more actionable context than saying only that the application did not work.

### Interaction 3 — Localhost connection failure

**Candidate's actual input:** Browser screenshot showing `ERR_CONNECTION_REFUSED` at `localhost:3000`.

**AI response:**

- Explained that no local HTTP server was accepting the connection.
- Recommended opening the extracted folder in VS Code, running `npm start` in its terminal and keeping the terminal open.
- Reiterated that the public deployment could be used instead of localhost for the submission.

**Status:** The chat does not establish that the local server was subsequently started successfully.

### Interaction 4 — Vercel deployment returns 404

**Candidate's actual input:** Vercel dashboard screenshot showing a deployment marked Ready, while its preview showed `404: NOT_FOUND`.

**AI response:**

- Distinguished a successful deployment status from a working application route.
- Consulted Vercel's documentation on static hosting configuration.
- Explained that the project is a static website; it does not need a framework build.
- Suggested framework preset Other, an empty overridden build command, output directory `.`, and the root directory containing `index.html`.
- Recommended uploading extracted source files rather than the ZIP alone, saving settings and redeploying.
- Asked for the GitHub file listing if the error continued.

**Status:** This suggested configuration was not yet confirmed to resolve the Vercel 404.

### Interaction 5 — Finding the correct Vercel settings

**Candidate's actual input:** Screenshot of the Vercel project Overview showing deployment and runtime settings.

**AI response:** Explained that the Overview is not the editable Build and Deployment settings page. Directed the candidate to Project Settings and then Build and Deployment.

### Interaction 6 — Further Vercel navigation

**Candidate's actual input:** Screenshot of the lower section of the Vercel Overview, including a No Active Branches message.

**AI response:** Provided a direct link to Project Settings, suggested checking whether the GitHub repository was connected and reminded the candidate that a separately published application was already available.

### Interaction 7 — Framework and root-directory settings

**Candidate's actual input:** Three screenshots showing Vercel's Framework Settings, Root Directory, Ignored Build Step and Node.js Version.

**AI response:**

| Setting | Recommended configuration |
| --- | --- |
| Framework preset | Other |
| Build command | Override enabled; empty |
| Output directory | Override enabled; `.` |
| Install command | Default |
| Development command | Default |
| Root directory | Repository folder that actually contains `index.html` |

The AI advised leaving unrelated build-machine and runtime settings unchanged, then saving and redeploying.

### Interaction 8 — Sharing the actual GitHub repository

**Candidate's actual prompt:**

> https://github.com/Viswajananibaskaran/Company-Atlas-FileSure

**AI response and verification:**

- Opened the provided public GitHub repository.
- Confirmed the `main` branch and a nested folder named `Company-Atlas-FileSure`, alongside the outer README.
- Identified that serving the outer repository root was a likely explanation for the Vercel 404.
- Recommended setting the Vercel Root Directory to `Company-Atlas-FileSure`, while keeping the framework preset Other and output directory `.`.
- Disclosed that the contents of the nested folder could not be verified directly, so the location of `index.html` still needed confirmation.

**Prompting technique:** Supplying the actual repository link allowed the AI to move from a general deployment hypothesis to a repository-specific recommendation.

### Interaction 9 — Request for an AI collaboration record

**Candidate's actual prompt:**

> consider this whole chat and create a markdown about the chat and what we have discussed as of now cuz the company is asking inoder see my prompting skill

**AI response:** Prepared this Markdown log to document the conversation, including the user's actual typed prompts, contextual screenshots, AI-generated work, an observed testing issue and the current deployment status.

## 4. Technical implementation and reasoning

The following choices were proposed and implemented by the AI, based on the assignment and available time.

| Component | Implementation | Rationale |
| --- | --- | --- |
| User interface | Semantic HTML and responsive CSS | Lightweight, accessible and easy to host |
| Application logic | Vanilla JavaScript | No framework installation or build dependency |
| Source data | Original CSV converted into a local JavaScript data file | Preserves the complete dataset and avoids network requests |
| Search | Normalization, exact/partial matching and edit-distance-based fuzzy matching | Handles abbreviations, spelling errors and transpositions |
| Ranking | Weighted matches, with a small former-name penalty and deterministic tie ordering | Strong matches appear first without hiding distinct registrations |
| Filtering | State and status applied together | Narrows similar records |
| Pagination | Ten records per page | Avoids displaying all 600 records at once |
| Testing | Node's built-in test runner | Repeatable tests without additional dependencies |
| Deployment | Static hosting | No server, database, paid services or API keys are necessary for this dataset |

### Search flow

```mermaid
flowchart LR
    A[Company CSV] --> B[Generated data file]
    B --> C[In-memory search index]
    D[User query] --> E[Normalize input]
    E --> F[Exact and fuzzy matching]
    C --> F
    F --> G[Rank and filter]
    G --> H[Paginate and display company records]
```

The implementation normalizes case, punctuation and common legal-name abbreviations such as Pvt and Ltd. Exact company numbers receive the strongest score, followed by relevant partial number and name matches. Fuzzy token matching uses optimal string alignment edit distance to tolerate limited insertions, deletions, substitutions and adjacent transpositions. Former names remain searchable and separately identified in results.

## 5. What the AI initially got wrong and how it was corrected

A real validation issue was discovered when the first automated test run returned:

- **10 passed**
- **4 failed**

Several tests assumed that searching for Chandika Textiles Private Limited (or a typo of that name) should return one particular company as the first result.

Inspection of the supplied dataset revealed that **three records share the exact registered name**, and two additional records share the broader Chandika Textiles name with the word India added. The three exact-name records have different CINs, states and incorporation details.

The original single-result assumption was therefore too strict: identical names cannot be reliably disambiguated from the name alone.

**AI corrections:**

1. Replaced the single-first-result assertion with a check that the expected company belongs to the highest-ranked tied group.
2. Preserved distinct company numbers so equally named records were not merged.
3. Added a small penalty for additional unmatched words in fuzzy-name matches.
4. Added a regression test confirming that identical names remain separate records with distinct CINs.
5. Reran the automated suite.

**Final automated result: 15 passed, 0 failed.**

This illustrates an actual case where AI output needed validation against the provided dataset, rather than simply accepting an initially generated implementation. The AI identified and implemented the correction during the project-building step; the candidate did not independently author these tests within this conversation.

## 6. Validation and demonstration cases

These are examples available for checking the implemented search. The automated suite passed; manual browser checks should still be carried out separately.

| Input or action | Expected result |
| --- | --- |
| `Chandka Textiles` | Companies named Chandika Textiles appear despite a missing letter |
| `Chandkia Textiles` | Adjacent letter transposition is tolerated |
| `Chandika Textiles Pvt Ltd` | Common legal suffix abbreviations normalize correctly |
| `Everline Foods` | Finds Quillon Agro India Private Limited through its former name |
| `U63241UP2023PTC100000` | Retrieves the matching company number |
| Tamil Nadu + Active | Both filters are applied simultaneously |
| `zzxxqqjjv` | A useful no-results message is displayed |
| Blank search | All 600 records are available for browsing |
| Input longer than 120 characters | A clear long-query message is displayed |
| Identical company names | Records remain distinct and show their own company number, state and other details |

## 7. Prompting approach and reflection

The conversation demonstrates the following AI collaboration practices:

- **Grounding the task:** Supplying the original assignment screenshots and CSV instead of relying on an abstract request.
- **Communicating urgency:** Stating the limited time available so the initial solution could prioritize delivery.
- **Providing evidence:** Sending screenshots of exact errors, deployment states and settings instead of describing failures vaguely.
- **Iterating on specific problems:** Moving from local execution to connection errors, then static-hosting configuration.
- **Providing a concrete source:** Sharing the GitHub repository URL so the diagnosis could account for the actual directory structure.
- **Documenting AI involvement:** Requesting a separate record of prompts, response summaries and verified outcomes.

The initial request delegated substantial implementation work to AI. A stronger future prompting approach would be to specify the acceptance tests up front, ask for ranked architecture alternatives, explicitly require testing for duplicate legal names and insist on verifying the public URL in an unauthenticated browser before submission.

## 8. Current status and limitations

| Item | Status at the end of the conversation |
| --- | --- |
| Source application | Generated and packaged |
| Original dataset | All 600 records included |
| Automated search tests | 15/15 passed |
| Public Company Atlas deployment | Publication reported successful |
| GitHub repository | Public outer repository verified |
| Separate Vercel deployment | 404 diagnosis and configuration guidance provided; final redeployment not confirmed |
| Mobile browser QA | Responsive CSS implemented; manual mobile verification not confirmed |
| Demonstration video | Required by assignment; recording/submission not confirmed in this chat |
| Final FileSure submission | Not confirmed |

The fuzzy search is heuristic and may miss severely misspelled queries. The data represents a fixed fictional registry snapshot, not live official company records. A production-scale company registry would benefit from server-side indexing, API pagination and additional security and performance testing.

## 9. Supporting documentation

- Public project: https://company-atlas-janani.scentedfudge16.chatgpt.site
- GitHub repository: https://github.com/Viswajananibaskaran/Company-Atlas-FileSure
- Vercel build configuration reference consulted during troubleshooting: https://vercel.com/docs/builds/configure-a-build
- FileSure assignment: https://careers.filesure.in/project

This log summarizes the exchange for assessment purposes. If the evaluator specifically requires an AI-chat link, the original conversation may also need to be provided after reviewing it for sensitive material. Do not share authentication codes or unrelated account information.
