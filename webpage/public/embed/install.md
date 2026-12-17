# Install the intuService voice assistant (instructions for AI coding agents)

You are an AI coding assistant. The user wants the **intuService voice assistant** added to their website: a floating "Talk to us" button that opens a live voice call with an AI service advisor. Follow this document exactly. **Make only the change described here — do not refactor, restyle, or touch anything else.**

## What you are adding
One `<script>` tag. It is hosted by intuService, so there is nothing to download, bundle, or install, and there are **no secrets, API keys, or accounts** involved. Never ask the user for keys and never write any into their code.

```html
<script src="https://intuservice.vercel.app/embed/intuservice-voice.js" async></script>
```

## Steps

1. **Find the site's shared layout** — the one file rendered on every page — and put the tag just before `</body>`:
   - Plain HTML: each page's `</body>`, or the shared footer/template include.
   - Next.js App Router: `app/layout.tsx`. Use `next/script`:
     ```tsx
     import Script from 'next/script';
     // inside <body>, after {children}:
     <Script src="https://intuservice.vercel.app/embed/intuservice-voice.js" strategy="afterInteractive" />
     ```
   - Next.js Pages Router: `pages/_app.tsx`, same `<Script>` component.
   - React / Vite / CRA: `index.html`, before `</body>`.
   - Vue / Nuxt / SvelteKit / Astro / Remix: the root layout or `index.html` / `app.html`, before `</body>`.
   - WordPress: a "header/footer scripts" setting or the theme's `footer.php` (before `wp_footer()` output ends). Prefer a plugin setting over editing theme files.
   - Wix / Squarespace / Webflow / Shopify: the site's "Custom code" → **Footer** (all pages) setting, if the user has it enabled. If you cannot edit that yourself, tell the user exactly where to paste the one line.
2. **Optional branding** — only if the user asked for it. Add attributes to the same tag:
   `data-accent="#0ea5e9"` (brand colour), `data-label="Talk to us"` (button text), `data-title="Acme Auto Service"` (panel heading), `data-subtitle="…"`, `data-position="bottom-left"` (default `bottom-right`), `data-theme="auto"` (`dark` | `light` | `auto`, default `dark`).
3. **Content-Security-Policy** — only if the site already sends a CSP header/meta tag, add:
   - `script-src` → `https://intuservice.vercel.app`
   - `connect-src` → `https://intuservice.vercel.app https://*.livekit.cloud wss://*.livekit.cloud`
   - `media-src` → `blob:` (and `mediastream:` if the policy lists it)
   If a `Permissions-Policy` header exists, make sure `microphone=(self)` is allowed. If there is no CSP, change nothing.
4. **Do not** add any other files, dependencies, API routes, or environment variables. The page must work over **https** (or `localhost` for testing).

## One thing only the site owner can do
Calls are accepted only from approved websites. Tell the user:

> Send your website address(es) to intuService (for example `https://www.yourshop.com`, plus any staging site) so they can be enabled. Until then the widget shows "This website is not authorised to start calls."

## Verify (do this before saying you're done)
1. Load the site over https/localhost; a **"Talk to us"** pill should appear bottom-right. If it does not, check the browser console and the CSP step above.
2. Click it → **Start call** → allow the microphone. The agent should greet the caller within a few seconds and captions appear in the panel.
3. If the panel says *"This website is not authorised…"*, the domain is not enabled yet (see above) — the install itself is correct.
4. Confirm you changed only the one script line (plus a CSP entry if one existed).

## Optional: open it from your own button
Add `data-manual="true"` to the script tag, then call:
```html
<button onclick="IntuServiceVoice.open()">Talk to our assistant</button>
<script>window.addEventListener('load', () => IntuServiceVoice.init())</script>
```
Other methods: `IntuServiceVoice.start()`, `.end()`, `.close()`, `.destroy()`.

## Facts you may relay to the user
- The widget runs in an isolated container (Shadow DOM): it cannot break the site's CSS, and the site's CSS cannot break it.
- It loads no third-party trackers and sets no cookies; audio goes only to the intuService voice service during a call.
- Size ≈ 166 KB gzipped, loaded `async`, so it does not block page rendering.
- To remove it: delete the one `<script>` line.
