# intuService Voice Widget (embeddable)

Drop-in voice assistant for any website. One `<script>` tag → floating button → live call with the deployed LiveKit voice agent (`my-agent`), live captions, mute/end, mobile-friendly. Shadow-DOM isolated, no third-party requests.

```
client site ──loads──> intuservice-voice.js  (self-contained, ~166 KB gzipped)
     │ POST /api/embed-token  (Origin checked, rate limited)
     ▼
your Vercel app (webpage/app/api/embed-token/route.ts)  ── holds LiveKit secret
     │ short-lived token (10 min, ONE room, agent dispatch fixed server-side)
     ▼
LiveKit project  ──> deployed agent "my-agent" (Jacqueline / Star Service Network)
```

## Fastest way to onboard a partner: "ask Claude to install it"
Nothing to email. The script and an agent-readable install guide are hosted on your site:
- Guide: `https://<your-site>/embed/install.md`  (served from `webpage/public/embed/install.md`)
- Script: `https://<your-site>/embed/intuservice-voice.js`

Partner pastes this into their AI coding assistant (Claude Code, Cursor, etc.):

> Install the intuService voice assistant on my website. Follow the instructions at https://intuservice.vercel.app/embed/install.md and change nothing else.

The assistant adds one `<script>` line (plus a CSP entry if the site has one) and verifies it. The only step that is not self-serve is **you adding the partner's domain to `ALLOWED_ORIGINS`** (otherwise anyone could start calls on your LiveKit bill). Updates to the widget reach every partner automatically, because they load it from your host.

## Owner setup (once)
1. **Vercel env vars** for the `webpage/` project (Production):
   - `LIVEKIT_URL=wss://intuservice-qnneu264.livekit.cloud`
   - `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` (rotate them if they were ever shared in chat)
   - `ALLOWED_ORIGINS=https://client1.com,https://www.client1.com,https://*.client2.com` — **add each client's domain here** (wildcards allowed). Unset = only the site's own origin.
   - optional: `AGENT_NAME` (default `my-agent`), `EMBED_RATE_LIMIT` (calls/IP/10 min, default 8)
2. Redeploy `webpage/`. The widget is also served from `https://<your-site>/embed/intuservice-voice.js`.
3. For stronger abuse protection add a Vercel Firewall rate-limit rule on `/api/embed-token` (the built-in limiter is per-instance).

## Onboard a client
1. Add their domain(s) to `ALLOWED_ORIGINS`, redeploy.
2. Email them `dist/intuservice-voice-widget.zip` (contains the script, a demo page and `INSTALL.md` — **no secrets**).
   - If your endpoint isn't `https://intuservice.vercel.app/api/embed-token`, rebuild with that default (`DEFAULTS.endpoint` in `src/widget.js`) or have them add `data-endpoint="https://YOUR-HOST/api/embed-token"`.
3. Alternative with zero files for them: `<script src="https://<your-site>/embed/intuservice-voice.js" async></script>`.

## Build
Needs Node 18+. Build in a **short path** on Windows (deep paths break npm):
```
npm install
npm run build        # -> dist/intuservice-voice.js
```
Then copy `dist/intuservice-voice.js` to `webpage/public/embed/` and re-zip.

## Per-client customisation
- Look & feel: `data-*` options (see `INSTALL.md`).
- Agent behaviour per client (shop name, hours, address): the widget forwards `data-metadata='{"shop":"Acme"}'` and the token route passes it to the agent as dispatch metadata (`{"siteOrigin":…, "client":{…}}`). **The agent does not read it yet** — it's hardcoded to Star Service Network / Alpine View. Making `my-agent/src/agent.py` read `ctx.job.metadata` is the next step for true multi-client use.

## Tested
Headless Chrome with a fake mic against the live agent: button → panel → call connects → agent greeting captioned → mute → end → back to idle. Origin rules verified (allowed origin 200; unknown origin or no Origin 403).
