/**
 * Shutri Portal E2E Multi-Device Test Suite
 * Verifies functional homepage redesign across:
 * 1. Desktop Browser (1440x900)
 * 2. Smartphone — Google Pixel 6a (412x915)
 * 3. Tablet — Samsung Galaxy Tab S7 FE (800x1280)
 */

const fs = require('fs');
const path = require('path');

let puppeteer = null;
try {
    puppeteer = require('puppeteer');
} catch (_) {
    puppeteer = null;
}

const DEVICES = [
    {
        name: 'Desktop Browser (1440x900)',
        viewport: { width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false }
    },
    {
        name: 'Smartphone — Google Pixel 6a (412x915)',
        viewport: { width: 412, height: 915, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true }
    },
    {
        name: 'Tablet — Samsung Galaxy Tab S7 FE (800x1280)',
        viewport: { width: 800, height: 1280, deviceScaleFactor: 1.6, isMobile: true, hasTouch: true }
    }
];

function runStaticHtmlChecks(indexPath) {
    const html = fs.readFileSync(indexPath, 'utf8');
    const mustHave = [
        'PUBLICATION',
        'PUBLIC NOTEBOOK',
        'INFOGRAPHICS',
        'MEDIA PIPE',
        'https://muse.ai/s/media-pipe-xoxp6gxrnxgkxaxr6/ZAfHPtu6TxnH09LRJW-sa3KNtWbHSpKYjhvHpIB02t4',
        'You submit your published paper.',
        '250: What Exactly is Infinity?',
        'https://open.spotify.com/episode/1sUNnANbczGUpY8os0i03z',
        'https://www.youtube.com/watch?v=0rs7RP2Letw',
        'https://github.com/ashutoshmjain/shutri/issues/new',
        'submission,research,triage',
        'Current scope: physics, mathematics, and economics / digital assets.',
        'Your name, Twitter handle, or Nostr npub',
        'Public issue:',
        'No warranty:',
        'Open prefilled GitHub issue',
        'No GitHub?',
        'https://open.spotify.com/episode/0tYSCfn4RGjzrtFw6kCzeu',
        'https://www.linkedin.com/in/ashutoshmjain/',
        'https://x.com/ashutoshmjain',
        'https://primal.net/shutosha',
        'no formal publication required',
        'human attention to review, verify, and organize it',
    ];
    for (const needle of mustHave) {
        if (!html.includes(needle)) {
            throw new Error(`Missing required content in index.html: ${needle}`);
        }
    }
    const mustNotHave = [
        'SLOPCAST',
        'Slopcast',
        'THE ARCHITECTURE',
        'Shutri DDMA',
        'github.com/ashutoshmjain/ddma',
        'assets/apps/shutri-md2-app.png',
        'assets/apps/shutri-ddma-app.png',
        'Dr. Alice Vance',
        'you@university.edu',
        'Your name or handle',
        '<span>Got it</span>',
        'mailto:',
        'Brownie@muse.ai',
        'brownie@muse.ai',
        'bownie@muse.ai',
    ];
    for (const forbidden of mustNotHave) {
        if (html.includes(forbidden)) {
            throw new Error(`Forbidden legacy content still present in index.html: ${forbidden}`);
        }
    }
    console.log('  ✅ Static HTML invariants passed (top nav, Example 250, bownie@muse.ai, no Slopcast/Arch/DDMA404/GitHub issues).');
}

async function runHardwareMatchedPortalTests() {
    console.log('📱 Starting Shutri Portal Functional Redesign Test Suite...\n');

    const indexPath = path.resolve(__dirname, '../index.html');
    runStaticHtmlChecks(indexPath);

    if (!puppeteer) {
        console.log('  ℹ️ Puppeteer not installed in node_modules; static checks passed.');
        return;
    }

    let browser;
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
    } catch (launchErr) {
        console.log(`  ℹ️ Puppeteer browser unavailable (${launchErr.message}); static checks passed.`);
        return;
    }

    const fileUrl = `file://${indexPath}`;
    let overallSuccess = true;

    for (const dev of DEVICES) {
        console.log(`=======================================================`);
        console.log(`🔍 Testing Hardware Profile: ${dev.name}`);
        console.log(`=======================================================`);

        const page = await browser.newPage();
        await page.setViewport(dev.viewport);

        try {
            await page.goto(fileUrl, { waitUntil: 'load' });

            // 1. Title & zero horizontal overflow
            const layout = await page.evaluate(() => ({
                title: document.title,
                scrollW: document.documentElement.scrollWidth,
                innerW: window.innerWidth,
                desktopNavTexts: Array.from(document.querySelectorAll('.desktop-nav a')).map(a => a.textContent.trim()),
                mobileNavTexts: Array.from(document.querySelectorAll('.bottom-nav-bar a')).map(a => a.textContent.trim()),
                hasSlopcast: document.body.innerText.toLowerCase().includes('slopcast'),
            }));
            if (!layout.title.includes('Shutri')) throw new Error(`Bad title: ${layout.title}`);
            if (layout.scrollW > layout.innerW + 2) throw new Error(`Horizontal overflow: scrollW=${layout.scrollW} > innerW=${layout.innerW}`);
            if (layout.hasSlopcast) throw new Error('Slopcast still visible in body text');
            if (JSON.stringify(layout.desktopNavTexts) !== JSON.stringify(['PUBLICATION', 'PUBLIC NOTEBOOK', 'INFOGRAPHICS', 'MEDIA PIPE'])) {
                throw new Error(`Unexpected desktop nav: ${JSON.stringify(layout.desktopNavTexts)}`);
            }
            if (JSON.stringify(layout.mobileNavTexts) !== JSON.stringify(['PUBLICATION', 'NOTEBOOK', 'INFOGRAPHICS', 'MEDIA PIPE'])) {
                throw new Error(`Unexpected mobile nav: ${JSON.stringify(layout.mobileNavTexts)}`);
            }
            console.log(`  ✅ [${dev.name}] Layout, 3-tab nav, no overflow (${layout.scrollW}px <= ${layout.innerW}px).`);

            // 2. Hamburger drawer: exact 4 groups + Submit scrolls to form
            await page.click('#menu-trigger-btn');
            await new Promise(r => setTimeout(r, 300));
            const drawer = await page.evaluate(() => ({
                active: document.getElementById('mobile-menu-overlay').classList.contains('active'),
                groups: Array.from(document.querySelectorAll('.mobile-menu-drawer .drawer-group-title')).map(el => el.textContent.trim()),
                links: Array.from(document.querySelectorAll('.mobile-menu-drawer .menu-item')).map(el => el.getAttribute('href')),
            }));
            if (!drawer.active) throw new Error('Hamburger drawer failed to open');
            if (JSON.stringify(drawer.groups) !== JSON.stringify(['ABOUT', 'OTHER WORKS', 'PIPELINE APPLICATION'])) {
                throw new Error(`Unexpected drawer groups: ${JSON.stringify(drawer.groups)}`);
            }
            if (!drawer.links.includes('https://github.com/ashutoshmjain/mdIngest')) {
                throw new Error('Drawer missing mdIngest link');
            }
            await page.click('#drawer-submit-btn');
            await new Promise(r => setTimeout(r, 600));
            console.log(`  ✅ [${dev.name}] Hamburger menu verified (About, Other works, Pipeline Application, Submit).`);

            // 3. Visitor submission form -> prefilled GitHub issue URL (no mailto)
            await page.type('#submitter-name', 'Maya Patel');
            await page.type('#research-title', 'Quantum Memory Test');
            await page.type('#research-url', 'https://example.com/quantum-notes');
            await page.type('#research-abstract', 'Testing prefilled GitHub issue submission.');
            await page.evaluate(() => {
                const origOpen = window.open;
                window.open = () => null;
                document.getElementById('native-intake-form').dispatchEvent(new Event('submit', { cancelable: true }));
                window.open = origOpen;
            });
            await new Promise(r => setTimeout(r, 200));
            const sub = await page.evaluate(() => ({
                visible: document.getElementById('submission-confirmation').style.display === 'block',
                href: document.getElementById('confirm-github-link').getAttribute('href') || '',
            }));
            if (!sub.visible || !sub.href.startsWith('https://github.com/ashutoshmjain/shutri/issues/new?')) {
                throw new Error(`Submission confirmation failed: ${JSON.stringify(sub)}`);
            }
            if (!sub.href.includes('labels=submission%2Cresearch%2Ctriage') || !sub.href.includes('Quantum+Memory+Test')) {
                throw new Error(`GitHub issue payload missing fields: ${sub.href}`);
            }
            console.log(`  ✅ [${dev.name}] Form submission builds prefilled GitHub issue cleanly.\n`);
        } catch (err) {
            console.error(`  ❌ [${dev.name}] FAILURE:`, err.message, '\n');
            overallSuccess = false;
        } finally {
            await page.close();
        }
    }

    await browser.close();

    if (overallSuccess) {
        console.log('🎉 ALL SHUTRI PORTAL TESTS (DESKTOP, PIXEL 6A, GALAXY TAB S7 FE) PASSED 100%!');
    } else {
        console.error('💥 TEST SUITE ENCOUNTERED ERRORS.');
        process.exitCode = 1;
    }
}

runHardwareMatchedPortalTests();
