# Shutri GitHub issue submission
Decision: GitHub issue. Email mailto fails web/no desktop app. Nostr DM fails signer/mobile cumbersome. Lightning zap message joke/limits.
Form fields name,title,link,core idea. Button opens prefilled GitHub issue in shutri repo; submitter reviews/submits with GitHub account. Seriousness filter. Brownie daily issue triage.
No paid service/backend/SMTP. Works GitHub Pages/mobile/desktop.
Open: issue template labels, privacy warning public issue/contact exposure, fallback if no GitHub.


## Build Resolution (2026-12-15)
- **Replaced `mailto:` with prefilled GitHub issue submission** (`index.html`, `style.css`):
  - Form fields: `Your name or handle`, `Research title`, `Research link`, `Core idea` (removed email field and all `mailto:` / `bownie@muse.ai` references).
  - Submit button (`Open prefilled GitHub issue →`) opens `https://github.com/ashutoshmjain/shutri/issues/new?template=research_submission.md&labels=submission,research,triage&title=...&body=...` in a new tab and displays an inline confirmation panel with direct fallback link + `Copy Issue Text` button.
  - Added prominent **Public issue + No warranty** warning box (name/title/link/core idea public; do not paste private email/npub; reply in issue comments by default; no warranty of review/publication/production).
  - Added GitHub explanation note (work does not need to live on GitHub), no-GitHub fallback note (`Create a free account` or ask a collaborator to submit and credit you), and visible labels note (`submission · research · triage`).
  - Updated *What you do* card and *About Shutri* modal *How it works* copy to match the GitHub issue flow.
- **Issue template & GitHub labels**:
  - Updated `.github/ISSUE_TEMPLATE/research_submission.md` to match the 4 fields, `submission, research, triage` labels, and public/no-warranty notice.
  - Created `submission`, `research`, and `triage` labels on `ashutoshmjain/shutri` via `gh label create`.
- **Verification**:
  - Updated `test/test_portal.js` (asserts GitHub issue URL, `submission,research,triage`, `Public issue:`, `No warranty:`, `No GitHub?`, and forbids `mailto:` / `Brownie@muse.ai` / `bownie@muse.ai`); passed static invariants + `buildGitHubIssueUrl()` execution + `node --check`.
