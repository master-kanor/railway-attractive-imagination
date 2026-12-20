/**
 * Professional Browser Controller
 * Full-featured browser automation with anti-bot, cookie management, and extension support
 */

import { chromium, firefox, webkit, Browser, BrowserContext, Page, Playwright } from 'playwright';
import { ProfessionalCookieManager, AntiBotEvasion } from './cookie-manager';

export interface BrowserProfile {
  name: string;
  browserType: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  viewport?: { width: number; height: number };
  userAgent?: string;
  proxy?: { server: string; username?: string; password?: string };
  extensions?: string[];
  cookies?: string; // Path to cookie file
  stealth?: boolean;
  recordVideo?: string;
  recordHar?: string;
}

export interface BrowserSession {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  cookieManager: ProfessionalCookieManager;
  profile: BrowserProfile;
}

export class ProfessionalBrowserController {
  private playwright: Playwright;
  private sessions: Map<string, BrowserSession> = new Map();

  constructor() {
    this.playwright = {} as Playwright;
  }

  async initialize(): Promise<void> {
    this.playwright = await import('playwright');
  }

  /**
   * Create a new browser session with professional settings
   */
  async createSession(profile: BrowserProfile): Promise<BrowserSession> {
    const { browserType, headless = true, viewport = { width: 1920, height: 1080 }, 
            userAgent, proxy, extensions = [], cookies, stealth = true, 
            recordVideo, recordHar } = profile;

    // Select browser
    const browserLauncher = this.playwright[browserType];
    if (!browserLauncher) {
      throw new Error(`Unknown browser type: ${browserType}`);
    }

    // Launch browser with anti-detection flags
    const browser = await browserLauncher.launch({
      headless,
      args: [
        '--disable-blink-features=AutomationControlled',
        '--disable-dev-shm-usage',
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-web-security',
        '--disable-features=IsolateOrigins,site-per-process',
        '--disable-site-isolation-trials',
        '--disable-extensions-except',
        '--load-extension=' + extensions.join(','),
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-field-trial-config',
        '--disable-back-forward-cache',
        '--disable-ipc-flooding-protection',
      ].filter(Boolean),
      proxy: proxy ? { server: proxy.server, username: proxy.username, password: proxy.password } : undefined,
    });

    // Create context with anti-fingerprinting
    const context = await browser.newContext({
      viewport,
      userAgent: userAgent || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      locale: 'en-US',
      timezoneId: 'America/New_York',
      permissions: ['geolocation', 'notifications', 'clipboard-read', 'clipboard-write'],
      extraHTTPHeaders: {
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
      },
      recordVideo: recordVideo ? { dir: recordVideo, size: { width: 1920, height: 1080 } } : undefined,
      recordHar: recordHar ? { path: recordHar, omitContent: false } : undefined,
      ignoreHTTPSErrors: true,
      javaScriptEnabled: true,
      bypassCSP: true,
      ignoreDefaultArgs: ['--enable-automation'],
    });

    // Apply stealth if enabled
    if (stealth) {
      await this.applyStealthToContext(context);
    }

    // Create page
    const page = await context.newPage();

    // Apply anti-bot evasion
    await AntiBotEvasion.applyStealth(page);
    await AntiBotEvasion.randomizeFingerprint(page);
    await AntiBotEvasion.humanizeBehavior(page);

    // Set up cookie manager
    const cookieManager = new ProfessionalCookieManager(context);

    // Import cookies if provided
    if (cookies) {
      await cookieManager.importCookies(cookies);
    }

    const session: BrowserSession = {
      browser,
      context,
      page,
      cookieManager,
      profile,
    };

    this.sessions.set(profile.name, session);
    return session;
  }

  /**
   * Apply stealth scripts to context
   */
  private async applyStealthToContext(context: BrowserContext): Promise<void> {
    await context.addInitScript(() => {
      // Remove automation indicators
      Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
      
      // Mock plugins
      Object.defineProperty(navigator, 'plugins', {
        get: () => [
          { name: 'Chrome PDF Plugin', filename: 'internal-pdf-viewer' },
          { name: 'Chrome PDF Viewer', filename: 'mhjfbmdgcfjbbpaeojofohoefgiehjai' },
          { name: 'Native Client', filename: 'internal-nacl-plugin' }
        ]
      });

      // Mock languages
      Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] });
      
      // Mock platform
      Object.defineProperty(navigator, 'platform', { get: () => 'Win32' });
      
      // Remove automation indicators
      delete (window as any).__driver_evaluate;
      delete (window as any).__webdriver_evaluate;
      delete (window as any).__selenium_evaluate;
      delete (window as any).__fxdriver_evaluate;
      delete (window as any).__Selenium_IDE_Recorder;
      delete (window as any)._selenium;
      delete (window as any).calledSelenium;
    });
  }

  /**
   * Get existing session
   */
  getSession(name: string): BrowserSession | undefined {
    return this.sessions.get(name);
  }

  /**
   * Close session
   */
  async closeSession(name: string): Promise<void> {
    const session = this.sessions.get(name);
    if (session) {
      // Export cookies before closing
      try {
        await session.cookieManager.exportCookies(session.profile.name);
      } catch (e) {
        console.error('Failed to export cookies:', e);
      }
      await session.context.close();
      await session.browser.close();
      this.sessions.delete(name);
    }
  }

  /**
   * Close all sessions
   */
  async closeAll(): Promise<void> {
    for (const name of this.sessions.keys()) {
      await this.closeSession(name);
    }
  }

  /**
   * Execute script with anti-bot handling
   */
  async executeScript<T>(sessionName: string, script: (page: Page) => Promise<T>): Promise<T> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    return script(session.page);
  }

  /**
   * Navigate with anti-bot handling
   */
  async navigate(sessionName: string, url: string, options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle'; timeout?: number }): Promise<void> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    
    await session.page.goto(url, {
      waitUntil: options?.waitUntil || 'networkidle',
      timeout: options?.timeout || 60000,
    });

    // Re-apply stealth after navigation
    await AntiBotEvasion.applyStealth(session.page);
    await AntiBotEvasion.randomizeFingerprint(session.page);
  }

  /**
   * Handle Cloudflare challenges
   */
  async handleCloudflareChallenge(sessionName: string): Promise<boolean> {
    const session = this.sessions.get(sessionName);
    if (!session) return false;

    const page = session.page;
    
    // Wait for challenge to appear
    try {
      await page.waitForSelector('#challenge-running, .cf-browser-verification, #cf-challenge-running', { timeout: 10000 });
      
      // Wait for challenge to complete (max 60 seconds)
      await page.waitForFunction(() => !document.querySelector('#challenge-running, .cf-browser-verification, #cf-challenge-running'), { timeout: 60000 });
      
      return true;
    } catch {
      return false; // No challenge found or timed out
    }
  }

  /**
   * Take screenshot with metadata
   */
  async screenshot(sessionName: string, options?: { fullPage?: boolean; path?: string }): Promise<Buffer> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    
    return session.page.screenshot({
      fullPage: options?.fullPage || false,
      path: options?.path,
      type: 'png',
    });
  }

  /**
   * Get page content with metadata
   */
  async getContent(sessionName: string): Promise<{ html: string; url: string; title: string; cookies: any[] }> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    
    const [html, url, title, cookies] = await Promise.all([
      session.page.content(),
      session.page.url(),
      session.page.title(),
      session.context.cookies(),
    ]);
    
    return { html, url, title, cookies };
  }

  /**
   * Export session cookies
   */
  async exportCookies(sessionName: string, domain: string): Promise<string> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    return session.cookieManager.exportCookies(domain);
  }

  /**
   * Import cookies to session
   */
  async importCookies(sessionName: string, filePath: string): Promise<number> {
    const session = this.sessions.get(sessionName);
    if (!session) {
      throw new Error(`Session not found: ${sessionName}`);
    }
    return session.cookieManager.importCookies(filePath);
  }
}

// Re-export types
export { ProfessionalCookieManager, AntiBotEvasion } from './cookie-manager';
export type { CookieJar } from './cookie-manager';
