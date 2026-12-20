/**
 * Professional Browser Cookie Manager
 * Handles cookie import/export, anti-bot evasion, and session persistence
 */

import { BrowserContext, Page, Cookie } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

export interface CookieJar {
  cookies: Cookie[];
  domain: string;
  createdAt: string;
  userAgent: string;
}

export class ProfessionalCookieManager {
  private context: BrowserContext;
  private cookieDir: string;

  constructor(context: BrowserContext, cookieDir: string = '/data/workspace/browser-cookies') {
    this.context = context;
    this.cookieDir = cookieDir;
    if (!fs.existsSync(this.cookieDir)) {
      fs.mkdirSync(this.cookieDir, { recursive: true, mode: 0o700 });
    }
  }

  /**
   * Export cookies to encrypted file
   */
  async exportCookies(domain: string, password?: string): Promise<string> {
    const cookies = await this.context.cookies();
    const jar: CookieJar = {
      cookies: cookies.filter(c => c.domain.includes(domain) || domain.includes(c.domain.replace(/^\./, ''))),
      domain,
      createdAt: new Date().toISOString(),
      userAgent: await this.getUserAgent()
    };

    const filePath = path.join(this.cookieDir, `${domain.replace(/[^a-zA-Z0-9]/g, '_')}.cookies.json`);
    let content = JSON.stringify(jar, null, 2);
    
    if (password) {
      content = this.encrypt(content, password);
    }
    
    fs.writeFileSync(filePath, content, { mode: 0o600 });
    return filePath;
  }

  /**
   * Import cookies from file
   */
  async importCookies(filePath: string, password?: string): Promise<number> {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Cookie file not found: ${filePath}`);
    }

    let content = fs.readFileSync(filePath, 'utf-8');
    
    if (password) {
      content = this.decrypt(content, password);
    }

    const jar: CookieJar = JSON.parse(content);
    
    // Filter valid cookies
    const validCookies = jar.cookies.filter(c => {
      return c.name && c.value && c.domain && 
             (!c.expires || c.expires > Date.now() / 1000);
    });

    if (validCookies.length > 0) {
      await this.context.addCookies(validCookies);
    }

    return validCookies.length;
  }

  /**
   * Auto-save cookies on navigation
   */
  async enableAutoSave(domain: string, intervalMs: number = 30000): Promise<void> {
    setInterval(async () => {
      try {
        await this.exportCookies(domain);
      } catch (e) {
        console.error('Auto-save cookies failed:', e);
      }
    }, intervalMs);
  }

  /**
   * Clear cookies for domain
   */
  async clearCookies(domain: string): Promise<void> {
    const cookies = await this.context.cookies();
    const toRemove = cookies.filter(c => c.domain.includes(domain));
    for (const cookie of toRemove) {
      await this.context.clearCookies({ name: cookie.name, domain: cookie.domain, path: cookie.path });
    }
  }

  /**
   * Get current user agent
   */
  private async getUserAgent(): Promise<string> {
    const page = await this.context.newPage();
    const ua = await page.evaluate(() => navigator.userAgent);
    await page.close();
    return ua;
  }

  /**
   * Simple encryption (use proper crypto in production)
   */
  private encrypt(text: string, password: string): string {
    // Simple XOR for demo - use proper encryption like AES-GCM in production
    let result = '';
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ password.charCodeAt(i % password.length));
    }
    return Buffer.from(result).toString('base64');
  }

  private decrypt(encrypted: string, password: string): string {
    const text = Buffer.from(encrypted, 'base64').toString('binary');
    let result = '';
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ password.charCodeAt(i % password.length));
    }
    return result;
  }
}

/**
 * Anti-bot evasion utilities
 */
export class AntiBotEvasion {
  static async applyStealth(page: Page): Promise<void> {
    // Override navigator properties
    await page.addInitScript(() => {
      // Remove webdriver flag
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
      Object.defineProperty(navigator, 'languages', {
        get: () => ['en-US', 'en', 'es']
      });

      // Mock platform
      Object.defineProperty(navigator, 'platform', {
        get: () => 'Win32'
      });

      // Mock hardware concurrency
      Object.defineProperty(navigator, 'hardwareConcurrency', {
        get: () => 8
      });

      // Mock device memory
      Object.defineProperty(navigator, 'deviceMemory', {
        get: () => 8
      });

      // Mock screen
      Object.defineProperty(screen, 'colorDepth', { get: () => 24 });
      Object.defineProperty(screen, 'pixelDepth', { get: () => 24 });

      // Remove automation indicators
      delete (window as any).__driver_evaluate;
      delete (window as any).__webdriver_evaluate;
      delete (window as any).__selenium_evaluate;
      delete (window as any).__fxdriver_evaluate;
      delete (window as any).__Selenium_IDE_Recorder;
      delete (window as any)._selenium;
      delete (window as any).calledSelenium;
      delete (window as any)._WEBDRIVER_ELEM_CACHE;
      delete (window as any).ChromeDriverw;
    });
  }

  static async randomizeFingerprint(page: Page): Promise<void> {
    await page.addInitScript(() => {
      // Randomize canvas fingerprint
      const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
      HTMLCanvasElement.prototype.toDataURL = function(type?: string, quality?: number) {
        const ctx = this.getContext('2d');
        if (ctx) {
          // Add subtle noise
          const imageData = ctx.getImageData(0, 0, this.width, this.height);
          for (let i = 0; i < imageData.data.length; i += 4) {
            imageData.data[i] += Math.floor(Math.random() * 2) - 1;
            imageData.data[i + 1] += Math.floor(Math.random() * 2) - 1;
            imageData.data[i + 2] += Math.floor(Math.random() * 2) - 1;
          }
          ctx.putImageData(imageData, 0, 0);
        }
        return originalToDataURL.call(this, type, quality);
      };

      // Randomize WebGL fingerprint
      const getParameter = WebGLRenderingContext.prototype.getParameter;
      WebGLRenderingContext.prototype.getParameter = function(parameter) {
        if (parameter === 37445) return 'Google Inc. (NVIDIA)'; // UNMASKED_VENDOR_WEBGL
        if (parameter === 37446) return 'ANGLE (NVIDIA, NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0)'; // UNMASKED_RENDERER_WEBGL
        return getParameter.call(this, parameter);
      };
    });
  }

  static async humanizeBehavior(page: Page): Promise<void> {
    // Add human-like delays and movements
    await page.addInitScript(() => {
      const originalClick = Element.prototype.click;
      Element.prototype.click = function() {
        const rect = this.getBoundingClientRect();
        const x = rect.left + Math.random() * rect.width;
        const y = rect.top + Math.random() * rect.height;
        
        // Dispatch mouse events
        ['mousedown', 'mouseup', 'click'].forEach(type => {
          this.dispatchEvent(new MouseEvent(type, {
            view: window,
            bubbles: true,
            cancelable: true,
            clientX: x,
            clientY: y
          }));
        });
        
        return originalClick.apply(this);
      };
    });
  }
}

export default { ProfessionalCookieManager, AntiBotEvasion };
