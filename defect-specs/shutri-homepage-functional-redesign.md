# Shutri homepage functional redesign
Top: Publication, Public Notebook, Infographics; remove Slopcast.
No Architecture, pipeline screenshots, duplicate links, DDMA 404.
Visitor: submit published paper + email. We: NotebookLM podcast, infographic clips, longform. All open source. No web publication/credit complexity, no GitHub login/issue; submission emails Muse mailbox, all communication email.
Example 250 What Exactly is Infinity: podcast, sample clips IG/YT/TikTok, longform YouTube/Spotify.
Platform links bottom.
Hamburger only About, Other works, Pipeline Application (mdIngest), Submit.
Mocks: mocks/shutri-homepage-functional.html, mocks/shutri-hamburger-menu.html
Submission destination: Brownie@muse.ai
Repo: shutri, NOT deepDive/mdIngest. Specs/mocks live shutri defect-specs/ + mocks/.


## Build Summary (2026-12-15)
- Redesigned `index.html` and `style.css` preserving the Warm Sand editorial theme (`Outfit` + `Fira Code`, `#fbf9f5` / `#ffffff` / `#d97706`):
  - Top nav (desktop + 3-tab mobile bottom bar): `Publication`, `Public Notebook`, `Infographics` + hamburger `☰`; removed `Slopcast`.
  - Removed Architecture section, pipeline screenshots (`MD²`/`DDMA`), duplicate links, `github.com/ashutoshmjain/ddma` 404, and GitHub Issues login flow.
  - Hero + two-column `What you do` / `What we do` overview.
  - Episode 250 (`250: What Exactly is Infinity?`) example card with verified Spotify podcast, YouTube longform, Instagram/YouTube/TikTok sample clips, and Spotify longform links.
  - Visitor submission form (`name`, `email`, `paper title`, `paper URL`, `abstract`) emailing `Brownie@muse.ai` via `mailto:` + inline confirmation & 1-click copy-email fallback; no GitHub login/issues.
  - Bottom `Find us` platform links.
  - Hamburger drawer trimmed to `About`, `Other works` (`gita`, `mahabharata`, `maholvi`), `Pipeline Application` (`mdIngest`), and `Submit Research Paper` CTA.
- Updated `test/test_portal.js` for the redesigned portal; verified static HTML invariants, `node --check` JS syntax, and HTTP 200 on all 8 key external links and local assets.
