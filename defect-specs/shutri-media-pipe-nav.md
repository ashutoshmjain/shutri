# Media Pipe nav
Add Media Pipe link desktop top ribbon and mobile bottom bar (4th tab). URL https://muse.ai/s/media-pipe-xoxp6gxrnxgkxaxr6/ZAfHPtu6TxnH09LRJW-sa3KNtWbHSpKYjhvHpIB02t4
Mock mocks/shutri-media-pipe-nav.html. Verify mobile/desktop no crowding.


## Build Resolution (2026-12-15)
- Added **Media Pipe** (`https://muse.ai/s/media-pipe-xoxp6gxrnxgkxaxr6/ZAfHPtu6TxnH09LRJW-sa3KNtWbHSpKYjhvHpIB02t4`) to:
  - Desktop top ribbon (`index.html` `.desktop-nav`, 4th item `MEDIA PIPE`, amber accent `.nav-tab-link-accent`, tightened `.desktop-nav` gap to `1.5rem` + `white-space: nowrap` in `style.css` to prevent crowding).
  - Mobile sticky bottom bar (`index.html` `.bottom-nav-bar`, 4th tab `MEDIA PIPE`, `.nav-tab-accent`, `width: 25%`, shortened 2nd mobile tab label to `NOTEBOOK` per mock to prevent mobile crowding).
- Updated `test/test_portal.js` for the 4-tab desktop & mobile nav and Media Pipe URL.
- Verified: `node test/test_portal.js` PASS, exact 4 desktop + 4 mobile nav labels asserted, Media Pipe URL HTTP `200`.
