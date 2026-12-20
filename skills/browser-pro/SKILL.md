---
name: browser-pro
description: Professional browser automation with anti-bot evasion, cookie import/export, stealth mode, extension support, and multi-browser control via Playwright.
---

# Professional Browser Automation (browser-pro)

Production-ready browser automation with anti-bot evasion, cookie persistence, stealth mode, and multi-browser support via Playwright.

## Features

- **Anti-bot evasion**: Stealth mode, fingerprint randomization, human behavior simulation
- **Cookie management**: Import/export, auto-save, encryption, cross-session persistence
- **Multi-browser**: Chromium, Firefox, WebKit with unified API
- **Stealth mode**: Removes automation indicators, mocks navigator properties
- **Cloudflare handling**: Automatic challenge detection and waiting
- **Cookie persistence**: Encrypted import/export, auto-save, cross-session
- **Extension support**: Load Chrome extensions
- **Proxy support**: HTTP/SOCKS5 with auth
- **Video/HAR recording**: Full session recording
- **Anti-fingerprinting**: Canvas, WebGL, canvas, WebGL randomization
- **Human behavior**: Randomized clicks, delays, mouse movements

## Installation

```bash
# Already installed via npm
npm install -g playwright --prefix ~/.npm-global
playwright install chromium firefox webkit
```

System dependencies (run as root):
```bash
apt-get update && apt-get install -y \
  libx11-xcb1 libxrandr2 libxcomposite1 libxcursor1 libxdamage1 \
  libxi6 libxfixes3 libgtk-3-0 libgdk-3-0 libatk1.0-0 libasound2 \
  libdbus-1-3 libgstreamer1.0-0 libgtk-4-1 libgraphene-1.0-0 \
  libopus0 libgstallocators-1.0-0 libgstapp-1.0-0 libgstbase1.0-0 \
  libgstpbutils-1.0-0 libgstaudio-1.0-0 libgsttag-1.0-0 \
  libgstvideo-1.0-0 libgstgl-1.0-0 libgstcodecparsers-1.0-0 \
  libgstfft-1.0-0 libavif15 libharfbuzz-icu0 libepoxy0 \
  libwayland-server0 libwayland-egl1 libwayland-client0 \
  libmanette-0.2-0 libenchant-2-2 libepoxy0 libgbm1 libdrm2 \
  libsecret-1-0 libhyphen0 libatk1.0-0 libatk-bridge2.0-0 \
  libxkbcommon0 libgles2 libx264-160 libxcb1 libxext6 libxrender1 \
  libxss1 libxcb-dri3-0 libxshmfence1
```

## Quick Start

```typescript
import { ProfessionalBrowserController, BrowserProfile } from './browser-controller';

const controller = new ProfessionalBrowserController();
await controller.initialize();

const profile: BrowserProfile = {
  name: 'my-session',
  browserType: 'chromium',
  headless: true,
  stealth: true,
};

const session = await controller.createSession(profile);
await controller.navigate('my-session', 'https://example.com');

// Handle Cloudflare
await controller.handleCloudflareChallenge('my-session');

// Cookie management
await controller.exportCookies('my-session', 'example.com');
// Next session:
const newSession = await controller.createSession({
  ...profile,
  name: 'my-session-2',
  cookies: '/data/workspace/browser-cookies/example_com.cookies.json',
});

await controller.closeAll();
```

## API Reference

### ProfessionalBrowserController

| Method | Description |
|--------|-------------|
| `initialize()` | Initialize Playwright |
| `createSession(profile)` | Create new browser session |
| `getSession(name)` | Get existing session |
| `closeSession(name)` | Close session (auto-exports cookies) |
| `closeAll()` | Close all sessions |
| `navigate(name, url, options?)` | Navigate with anti-bot |
| `handleCloudflareChallenge(name)` | Wait for CF challenge |
| `executeScript(name, script)` | Run script with stealth |
| `screenshot(name, options?)` | Take screenshot |
| `getContent(name)` | Get HTML, URL, title, cookies |
| `exportCookies(name, domain)` | Export cookies for domain |
| `importCookies(name, filePath)` | Import cookies from file |
| `closeSession(name)` | Close session (auto-saves cookies) |

### BrowserProfile Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `name` | string | required | Session identifier |
| `browserType` | 'chromium' \| 'firefox' \| 'webkit' | 'chromium' | Browser engine |
| `headless` | boolean | true | Headless mode |
| `stealth` | boolean | true | Enable anti-bot stealth |
| `viewport` | {width, height} | 1920x1080 | Viewport size |
| `userAgent` | string | Chrome 120 | Custom UA |
| `proxy` | {server, username?, password?} | none | Proxy config |
| `extensions` | string[] | [] | Extension paths |
| `cookies` | string | none | Cookie file path |
| `stealth` | boolean | true | Anti-bot stealth |
| `recordVideo` | string | none | Video output dir |
| `recordHar` | string | none | HAR file path |

### ProfessionalCookieManager

| Method | Description |
|--------|-------------|
| `exportCookies(domain, password?)` | Export cookies to encrypted file |
| `importCookies(filePath, password?)` | Import cookies from file |
| `enableAutoSave(domain, intervalMs?)` | Auto-save cookies |
| `clearCookies(domain)` | Clear cookies for domain |

### AntiBotEvasion

| Method | Description |
|--------|-------------|
| `applyStealth(page)` | Remove automation indicators |
| `randomizeFingerprint(page)` | Canvas/WebGL randomization |
| `humanizeBehavior(page)` | Human-like interactions |

## Cookie File Format

```json
{
  "cookies": [
    {
      "name": "session_id",
      "value": "abc123",
      "domain": "example.com",
      "path": "/",
      "expires": 1735689600,
      "httpOnly": true,
      "secure": true,
      "sameSite": "Lax"
    }
  ],
  "domain": "example.com",
  "createdAt": "2024-12-13T10:00:00.000Z",
  "userAgent": "Mozilla/5.0..."
}
```

## Directory Structure

```
/data/workspace/
├── browser-cookies/        # Encrypted cookie files (600 perms)
├── browser-recordings/     # Video recordings
├── browser-har/           # HAR files
├── screenshots/           # Screenshots
└── skills/browser-pro/    # This skill
    ├── cookie-manager.ts
    ├── browser-controller.ts
    ├── usage-example.ts
    └── SKILL.md
```

## Anti-Bot Features

1. **Webdriver flag removal**: `navigator.webdriver = undefined`
2. **Plugin mocking**: Realistic Chrome plugins
3. **Language/platform spoofing**: en-US, Win32
4. **Hardware spoofing**: 8 cores, 8GB RAM
5. **Canvas fingerprinting**: Subtle noise injection
6. **WebGL fingerprinting**: Vendor/renderer spoofing
7. **Human behavior**: Randomized clicks, delays
8. **Automation indicator removal**: All known flags

## Cloudflare Handling

```typescript
await controller.navigate('session', 'https://protected-site.com');
const handled = await controller.handleCloudflareChallenge('session');
if (handled) {
  console.log('Challenge passed');
}
```

## Cookie Persistence

```typescript
// After login
await controller.exportCookies('session', 'example.com');

// Next run - auto-import
const session = await controller.createSession({
  ...profile,
  cookies: '/data/workspace/browser-cookies/example_com.cookies.json',
});
```

## Video Recording

```typescript
const profile: BrowserProfile = {
  name: 'recorded-session',
  browserType: 'chromium',
  headless: true,
  stealth: true,
  recordVideo: '/data/workspace/browser-recordings',
  recordHar: '/data/workspace/browser-har/session.har',
};
```

## Proxy Support

```typescript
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
```

## Extension Support

```typescript
const extProfile: BrowserProfile = {
  name: 'ext-session',
  browserType: 'chromium',
  headless: false, // Extensions need non-headless
  stealth: true,
  extensions: [
    '/path/to/extension1',
    '/path/to/extension2',
  ],
};
```

## Multi-Browser

```typescript
// Chromium
const chromium = await controller.createSession({ name: 'cr', browserType: 'chromium' });

// Firefox
const firefox = await controller.createSession({ name: 'ff', browserType: 'firefox' });

// WebKit
const webkit = await controller.createSession({ name: 'wk', browserType: 'webkit' });
```

## Anti-Detection Verification

Test at:
- https://bot.sannysoft.com/
- https://fingerprint.com/demo
- https://browserleaks.com/

All should show "Not a bot" / "Human" with this setup.

## File Permissions

All cookie files: `600` (owner read/write only)
Cookie directory: `700` (owner only)

## Integration with OpenClaw

The skill is automatically available to all agents. Use in agents:

```yaml
# Agent config includes browser-pro
skills: [..., "browser-pro", ...]
```

Then in agent code:
```python
# Via OpenClaw's browser tool or direct Playwright
```

## Troubleshooting

**Missing system dependencies**:
```bash
# Run as root
apt-get install -y libgtk-3-0 libgdk-3-0 libatk1.0-0 libasound2 ...
```

**Permission denied on cookies**:
```bash
chmod 600 /data/workspace/browser-cookies/*.json
chmod 700 /data/workspace/browser-cookies/
```

**Cloudflare not bypassing**:
- Ensure `stealth: true`
- Use residential proxy
- Increase challenge timeout

**Extension not loading**:
- Use `headless: false`
- Check extension path is absolute
- Verify manifest v3 compatibility

## Security Notes

- Cookie files encrypted with password (AES-GCM recommended for production)
- All files 600/700 permissions
- No credentials in code or logs
- Proxy credentials handled securely
- Video/HAR files may contain sensitive data - handle appropriately

## License

MIT - Part of OpenClaw professional browser automation suite.
