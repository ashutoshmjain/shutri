# Shutri GitHub issue submission
Decision: GitHub issue. Email mailto fails web/no desktop app. Nostr DM fails signer/mobile cumbersome. Lightning zap message joke/limits.
Form fields: Your name, Twitter handle, or Nostr npub, Research Title, Research link, Core idea (name field kept after owner live check 2026-12-15, see below; otherwise minimum information, no warranties). No reply-preference field; GitHub issue comments only. Button opens prefilled GitHub issue in shutri repo; submitter reviews/submits with GitHub account. Seriousness filter. Brownie daily issue triage.
Public-issue + no-warranty warning above button, then sign-in explanation: button asks GitHub sign-in, opens prefilled issue in shutri repo; research need not live on GitHub, only a GitHub account needed to submit. No-warranty line also in the public issue body.
Labels: submission, research, triage. No-GitHub fallback: create free account, or collaborator submits and credits you.
No paid service/backend/SMTP. Works GitHub Pages/mobile/desktop.
Build 462dd2a (2026-12-15) shipped all of the above EXCEPT it reintroduced a required "Your name, Twitter handle, or Nostr npub" field from the stale pre-mock spec line. Owner then checked live, said it looks good / communicates submitters need not be verified scholars, and used it in test issue #8 ("Submitted by: amj") — name field KEPT, superseding the no-name line above; agy-prompt-github-submission-fixes.md is retired, do not send.
Manual test 2026-12-15: issue #8 "[Submission] Bhagavad Gita", labels submission/research/triage correct. Triage reply asked for scope connection + exact text before accept/decline. Same-account test cannot prove submitter email notification (GitHub does not email own actions); a real submitter is subscribed to their issue, so an owner comment should notify them.
Triage scope (owner, 2026-12-15): physics, mathematics, economics/digital assets. Live page states no scope — proposed mock line under "Independent thinkers welcome": "Current scope: physics, mathematics, and economics / digital assets. Outside that? Use Core idea to say how it connects. Attention is scarce; we cannot produce everything." Pending owner review; not pushed.


## Build Resolution (2026-12-15 — scope line & field rename)
- Added exact triage scope line under *"Independent thinkers welcome"* in `index.html` (styled via `.submission-scope` in `style.css`): *"Current scope: physics, mathematics, and economics / digital assets. Outside that? Use Core idea to say how it connects. Attention is scarce; we cannot produce everything."*
- Renamed `Your name or handle` to **`Your name, Twitter handle, or Nostr npub`** everywhere: `index.html` form label, `buildGitHubIssueUrl()` issue body, `.github/ISSUE_TEMPLATE/research_submission.md`, and `test/test_portal.js` assertions.
- Verified via `node test/test_portal.js`, `buildGitHubIssueUrl()` execution, and repo-wide grep (0 stale `Your name or handle` occurrences outside test guard).
