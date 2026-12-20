/**
 * Professional Browser Usage Examples
 * Demonstrates all capabilities of the professional browser setup
 */

import { ProfessionalBrowserController, BrowserProfile } from './browser-controller';
import { ProfessionalCookieManager, AntiBotEvasion } from './cookie-manager';

async function main() {
  const controller = new ProfessionalBrowserController();
  await controller.initialize();

  // ============================================
  // 1. Create a stealth browser session
  // ============================================
  const stealthProfile: BrowserProfile = {
    name: 'stealth-session',
    browserType: 'chromium',
    headless: true,
    stealth: true,
    viewport: { width: 1920, height: 1080 },
    recordVideo: '/data/workspace/browser-recordings',
    recordHar: '/data/workspace/browser-har/stealth.har',
  };

  const session = await controller.createSession(stealthProfile);
  console.log('Created stealth session');

  // ============================================
  // 2. Navigate with anti-bot handling
  // ============================================
  await controller.navigate('stealth-session', 'https://example.com');
  console.log('Navigated to example.com');

  // ============================================
  // 3. Handle Cloudflare challenges
  // ============================================
  const cfHandled = await controller.handleCloudflareChallenge('stealth-session');
  if (cfHandled) {
    console.log('Cloudflare challenge handled');
  }

  // ============================================
  // 4. Cookie management
  // ============================================
  // Export cookies after login
  await controller.exportCookies('stealth-session', 'example.com');
  
  // Import cookies for next session
  // await controller.importCookies('stealth-session', '/data/workspace/browser-cookies/example_com.cookies.json');

  // ============================================
  // 5. Take screenshot
  // ============================================
  await controller.screenshot('stealth-session', { 
    fullPage: true, 
    path: '/data/workspace/screenshots/example.png' 
  });

  // ============================================
  // 5. Get page content
  // ============================================
  const content = await controller.getContent('stealth-session');
  console.log(`Page title: ${content.title}`);
  console.log(`URL: ${content.url}`);
  console.log(`Cookies: ${content.cookies.length}`);

  // ============================================
  // 6. Execute custom script with anti-bot protection
  // ============================================
  const data = await controller.executeScript('stealth-session', async (page) => {
    // This runs with anti-bot protection applied
    const data = await page.evaluate(() => {
      return {
        title: document.title,
        url: window.location.href,
        cookies: document.cookie,
        localStorage: Object.fromEntries(Object.entries(localStorage)),
        userAgent: navigator.userAgent,
      };
    });
    return data;
  });
  console.log('Extracted data:', data);

  // ============================================
  // 7. Cookie persistence across sessions
  // ============================================
  // Save cookies before closing
  await controller.exportCookies('stealth-session', 'example.com');
  
  // Close session
  await controller.closeSession('stealth-session');
  
  // Create new session with same cookies
  const newProfile: BrowserProfile = {
    name: 'stealth-session-2',
    browserType: 'chromium',
    headless: true,
    stealth: true,
    cookies: '/data/workspace/browser-cookies/example_com.cookies.json',
  };
  
  const newSession = await controller.createSession(newProfile);
  console.log('Created new session with imported cookies');

  // ============================================
  // 8. Multi-browser support
  // ============================================
  const firefoxProfile: BrowserProfile = {
    name: 'firefox-session',
    browserType: 'firefox',
    headless: true,
    stealth: true,
  };
  
  const firefoxSession = await controller.createSession(firefoxProfile);
  
  const webkitProfile: BrowserProfile = {
    name: 'webkit-session',
    browserType: 'webkit',
    headless: true,
    stealth: true,
  };
  
  const webkitSession = await controller.createSession(webkitProfile);

  // ============================================
  // 9. Proxy support
  // ============================================
  const proxyProfile: BrowserProfile = {
    name: 'proxy-session',
    browserType: 'chromium',
    headless: true,
    stealth: true,
    proxy: {
      server: 'http://proxy.example.com:8080',
      username: 'user',
      password: 'pass',
    },
  };
  
  // const proxySession = await controller.createSession(proxyProfile);

  // ============================================
  // 10. Extension support
  // ============================================
  const extensionProfile: BrowserProfile = {
    name: 'extension-session',
    browserType: 'chromium',
    headless: false, // Extensions need non-headless
    stealth: true,
    extensions: [
      '/path/to/extension1',
      '/path/to/extension2',
    ],
  };
  
  // const extSession = await controller.createSession(extensionProfile);

  // ============================================
  // Cleanup
  // ============================================
  await controller.closeAll();
  console.log('All sessions closed');
}

// Run if executed directly
if (require.main === module) {
  main().catch(console.error);
}

export { ProfessionalBrowserController, BrowserProfile };
