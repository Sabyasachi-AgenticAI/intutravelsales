/**
 * intuService Voice Widget
 *
 * One <script> tag adds a floating "Talk to us" button to any website. A click
 * opens a small call panel that connects the visitor to the intuService voice
 * agent over LiveKit (microphone in, agent voice out, live captions).
 *
 *   <script src="intuservice-voice.js"
 *           data-endpoint="https://YOUR-HOST/api/embed-token"
 *           data-accent="#7C3AED" async></script>
 *
 * Optional: data-button="false" hides the floating button, and
 * data-trigger="a[href*='#demo']" makes matching links/buttons start the call.
 *
 * Everything renders inside a Shadow DOM, so the host page's CSS cannot break
 * it and it cannot break the host page. No secrets live in this file: it only
 * asks the token endpoint for a short-lived, single-room join token.
 */
import { Room, RoomEvent, Track } from 'livekit-client';

const VERSION = '1.0.0';

const DEFAULTS = {
  endpoint: 'https://intuservice.vercel.app/api/embed-token',
  title: 'Talk to our AI advisor',
  subtitle: 'Voice assistant · answers instantly',
  label: 'Talk to us',
  accent: '#7C3AED',
  position: 'bottom-right', // bottom-right | bottom-left
  theme: 'dark', // dark | light | auto
  open: false, // open the panel on page load
  button: true, // show the floating launcher button (false = only your own buttons start calls)
  trigger: '', // CSS selector; clicking a matching element starts the call immediately
  zIndex: 2147483000,
  metadata: null, // optional object forwarded to the token endpoint
};

const ICONS = {
  mic:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"/></svg>',
  micOff:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 11h-2a5 5 0 0 1-.6 2.4l1.5 1.5A7 7 0 0 0 19 11Zm-4 .17V6a3 3 0 0 0-5.9-.76L15 11.17ZM4.27 3 3 4.27l6 6V11a3 3 0 0 0 4.4 2.65l1.6 1.6A5 5 0 0 1 7 11H5a7 7 0 0 0 6 6.92V21h2v-3.08c.8-.12 1.55-.37 2.24-.72L19.73 21 21 19.73 4.27 3Z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1L6.6 10.8Z"/></svg>',
  hangup:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.99.99 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.3 11.3 0 0 0-2.67-1.85.99.99 0 0 1-.56-.9v-3.1A15.3 15.3 0 0 0 12 9Z"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3 1.4 1.4Z" transform="translate(1.2 0)"/></svg>',
};

const CSS = `
:host { all: initial; }
*, *::before, *::after { box-sizing: border-box; }
.root {
  --accent: #7C3AED;
  --bg: #0f0d1a; --bg2: #181528; --fg: #f4f2ff; --muted: #a7a2c4;
  --line: rgba(255,255,255,.10); --bubble-you: rgba(255,255,255,.08);
  --shadow: 0 18px 50px rgba(8,6,20,.55);
  position: fixed; bottom: 20px; z-index: var(--z);
  font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: var(--fg);
}
.root.light {
  --bg: #ffffff; --bg2: #f5f3ff; --fg: #1b1733; --muted: #6a6585;
  --line: rgba(27,23,51,.12); --bubble-you: rgba(27,23,51,.06);
  --shadow: 0 18px 50px rgba(40,30,90,.22);
}
@media (prefers-color-scheme: light) {
  .root.auto {
    --bg: #ffffff; --bg2: #f5f3ff; --fg: #1b1733; --muted: #6a6585;
    --line: rgba(27,23,51,.12); --bubble-you: rgba(27,23,51,.06);
    --shadow: 0 18px 50px rgba(40,30,90,.22);
  }
}
.root.right { right: 20px; } .root.left { left: 20px; }
button { font: inherit; color: inherit; cursor: pointer; border: 0; background: none; }
button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
svg { width: 20px; height: 20px; fill: currentColor; flex: none; }

.fab {
  display: inline-flex; align-items: center; gap: 10px; padding: 14px 20px 14px 16px;
  border-radius: 999px; color: #fff; font-weight: 600; font-size: 15px;
  background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #ec4899));
  box-shadow: 0 10px 30px color-mix(in srgb, var(--accent) 45%, transparent);
  transition: transform .15s ease, box-shadow .15s ease;
}
.fab:hover { transform: translateY(-2px); }
.root.nofab .fab { display: none; }
.root.nofab .panel { bottom: 0; }
.fab .dot { width: 9px; height: 9px; border-radius: 50%; background: #34d399; box-shadow: 0 0 0 0 rgba(52,211,153,.7); animation: ping 2s infinite; }
.root.incall .fab .dot { background: #f87171; }
@keyframes ping { 70% { box-shadow: 0 0 0 9px rgba(52,211,153,0); } 100% { box-shadow: 0 0 0 0 rgba(52,211,153,0); } }

.panel {
  position: absolute; bottom: 64px; width: 360px; max-width: calc(100vw - 24px);
  background: var(--bg); border: 1px solid var(--line); border-radius: 20px;
  box-shadow: var(--shadow); overflow: hidden;
  opacity: 0; transform: translateY(10px) scale(.98); pointer-events: none; visibility: hidden;
  transition: opacity .18s ease, transform .18s ease, visibility .18s;
}
.right .panel { right: 0; } .left .panel { left: 0; }
.panel.open { opacity: 1; transform: none; pointer-events: auto; visibility: visible; }

.head { display: flex; align-items: center; gap: 12px; padding: 16px 16px 12px; border-bottom: 1px solid var(--line);
  background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 16%, transparent), transparent); }
.head .t { flex: 1; min-width: 0; }
.head .title { font-weight: 650; font-size: 15px; }
.head .sub { color: var(--muted); font-size: 12.5px; }
.iconbtn { width: 32px; height: 32px; border-radius: 10px; display: grid; place-items: center; color: var(--muted); }
.iconbtn:hover { background: var(--bubble-you); color: var(--fg); }
.iconbtn svg { width: 16px; height: 16px; }

.stage { padding: 18px 16px 8px; display: grid; justify-items: center; gap: 10px; }
.orb { width: 108px; height: 108px; border-radius: 50%; display: grid; place-items: center;
  background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent) 38%, transparent), color-mix(in srgb, var(--accent) 6%, transparent) 70%);
  border: 1px solid var(--line); }
.bars { display: flex; align-items: center; gap: 4px; height: 44px; }
.bars i { display: block; width: 5px; height: 6px; border-radius: 3px; background: var(--accent); transition: height .08s linear, opacity .2s; opacity: .55; }
.root.live .bars i { opacity: 1; }
.status { color: var(--muted); font-size: 13px; min-height: 20px; text-align: center; }
.status b { color: var(--fg); font-weight: 600; }
.timer { font-variant-numeric: tabular-nums; }

.caps { margin: 4px 16px 0; max-height: 150px; min-height: 0; overflow-y: auto; display: grid; gap: 6px; scrollbar-width: thin; }
.caps:empty { display: none; }
.msg { padding: 8px 12px; border-radius: 14px; max-width: 88%; word-wrap: break-word; font-size: 13.5px; }
.msg.agent { background: color-mix(in srgb, var(--accent) 20%, transparent); justify-self: start; border-bottom-left-radius: 4px; }
.msg.you { background: var(--bubble-you); justify-self: end; border-bottom-right-radius: 4px; }

.err { margin: 8px 16px 0; padding: 9px 12px; border-radius: 12px; font-size: 13px; color: #fecaca; background: rgba(220,38,38,.16); border: 1px solid rgba(248,113,113,.35); }
.root.light .err { color: #7f1d1d; }
.err[hidden] { display: none; }

.controls { display: flex; justify-content: center; align-items: center; gap: 12px; padding: 14px 16px 10px; }
.btn { display: inline-flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 999px; font-weight: 600; }
.btn.primary { color: #fff; background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #ec4899)); }
.btn.danger { color: #fff; background: #dc2626; }
.btn.ghost { background: var(--bubble-you); }
.btn[disabled] { opacity: .6; cursor: progress; }
.btn.round { padding: 0; width: 44px; height: 44px; justify-content: center; }
.btn.muted { background: #f59e0b; color: #1b1733; }
.foot { text-align: center; color: var(--muted); font-size: 11.5px; padding: 0 16px 14px; }
[hidden] { display: none !important; }

@media (max-width: 480px) {
  .root { bottom: 12px; } .root.right { right: 12px; } .root.left { left: 12px; }
  .panel { position: fixed; left: 8px; right: 8px; bottom: 76px; width: auto; max-width: none; }
}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

function readScriptConfig() {
  const el = document.currentScript || document.querySelector('script[data-intuservice-voice]');
  const cfg = {};
  if (!el) return cfg;
  const d = el.dataset;
  for (const key of ['endpoint', 'title', 'subtitle', 'label', 'accent', 'position', 'theme']) {
    if (d[key]) cfg[key] = d[key];
  }
  if (d.open) cfg.open = d.open === 'true';
  if (d.button) cfg.button = d.button !== 'false';
  if (d.trigger) cfg.trigger = d.trigger;
  if (d.zIndex) cfg.zIndex = Number(d.zIndex) || DEFAULTS.zIndex;
  if (d.metadata) {
    try {
      cfg.metadata = JSON.parse(d.metadata);
    } catch {
      console.warn('[intuService] data-metadata is not valid JSON; ignoring it.');
    }
  }
  return cfg;
}

function fmt(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

class VoiceWidget {
  constructor(options) {
    this.cfg = { ...DEFAULTS, ...options };
    this.room = null;
    this.state = 'idle'; // idle | connecting | live
    this.agentState = null;
    this.muted = false;
    this.seconds = 0;
    this.timer = null;
    this.raf = null;
    this.segments = new Map();
    this.audioEls = new Set();
    this.build();
    this.bindTriggers();
    if (this.cfg.open) this.open();
  }

  /* ---------- UI ---------- */
  build() {
    const c = this.cfg;
    this.host = document.createElement('div');
    this.host.setAttribute('data-intuservice-voice-host', '');
    this.shadow = this.host.attachShadow({ mode: 'open' });
    const side = c.position === 'bottom-left' ? 'left' : 'right';
    this.shadow.innerHTML = `
      <style>${CSS}</style>
      <div class="root ${side} ${c.theme}${c.button ? '' : ' nofab'}" part="root">
        <section class="panel" role="dialog" aria-label="${esc(c.title)}" aria-modal="false">
          <div class="head">
            <div class="t"><div class="title">${esc(c.title)}</div><div class="sub">${esc(c.subtitle)}</div></div>
            <button class="iconbtn" data-act="close" aria-label="Close">${ICONS.close}</button>
          </div>
          <div class="stage">
            <div class="orb"><div class="bars" aria-hidden="true">${'<i></i>'.repeat(7)}</div></div>
            <div class="status" role="status" aria-live="polite"></div>
          </div>
          <div class="caps" aria-live="off"></div>
          <div class="err" role="alert" hidden></div>
          <div class="controls">
            <button class="btn primary" data-act="start">${ICONS.phone}<span>Start call</span></button>
            <button class="btn round ghost" data-act="mute" aria-label="Mute microphone" hidden>${ICONS.mic}</button>
            <button class="btn danger" data-act="end" hidden>${ICONS.hangup}<span>End call</span></button>
          </div>
          <div class="foot">AI voice assistant · your call may be transcribed</div>
        </section>
        <button class="fab" data-act="toggle" aria-haspopup="dialog" aria-expanded="false">
          <span class="dot"></span>${ICONS.mic}<span>${esc(c.label)}</span>
        </button>
      </div>`;
    const root = this.shadow.querySelector('.root');
    root.style.setProperty('--z', String(c.zIndex));
    root.style.setProperty('--accent', safeColor(c.accent));
    this.$ = {
      root,
      panel: this.shadow.querySelector('.panel'),
      fab: this.shadow.querySelector('.fab'),
      status: this.shadow.querySelector('.status'),
      caps: this.shadow.querySelector('.caps'),
      err: this.shadow.querySelector('.err'),
      start: this.shadow.querySelector('[data-act=start]'),
      mute: this.shadow.querySelector('[data-act=mute]'),
      end: this.shadow.querySelector('[data-act=end]'),
      bars: [...this.shadow.querySelectorAll('.bars i')],
    };
    this.shadow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'toggle') this.toggle();
      else if (act === 'close') this.close();
      else if (act === 'start') this.start();
      else if (act === 'end') this.end();
      else if (act === 'mute') this.toggleMute();
    });
    this.shadow.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
    this.onPageHide = () => this.end(true);
    window.addEventListener('pagehide', this.onPageHide);
    (document.body || document.documentElement).appendChild(this.host);
    this.render();
  }

  render() {
    const { root, status, start, mute, end } = this.$;
    const live = this.state === 'live';
    root.classList.toggle('incall', this.state !== 'idle');
    root.classList.toggle('live', live);
    start.hidden = this.state !== 'idle';
    mute.hidden = !live;
    end.hidden = this.state === 'idle';
    start.disabled = false;
    mute.classList.toggle('muted', this.muted);
    mute.innerHTML = this.muted ? ICONS.micOff : ICONS.mic;
    mute.setAttribute('aria-label', this.muted ? 'Unmute microphone' : 'Mute microphone');
    if (this.state === 'idle') {
      status.innerHTML = 'Press <b>Start call</b> to talk — your browser will ask for the microphone.';
    } else if (this.state === 'connecting') {
      status.textContent = 'Connecting…';
    } else {
      const label =
        { speaking: 'Speaking', thinking: 'Thinking…', listening: 'Listening', initializing: 'Joining…' }[
          this.agentState
        ] || 'Connected';
      status.innerHTML = `<b>${label}</b> · <span class="timer">${fmt(this.seconds)}</span>`;
    }
  }

  showError(msg) {
    this.$.err.textContent = msg;
    this.$.err.hidden = !msg;
  }

  open() {
    this.$.panel.classList.add('open');
    this.$.fab.setAttribute('aria-expanded', 'true');
  }
  close() {
    this.$.panel.classList.remove('open');
    this.$.fab.setAttribute('aria-expanded', 'false');
  }
  toggle() {
    this.$.panel.classList.contains('open') ? this.close() : this.open();
  }

  /* ---------- call lifecycle ---------- */
  async start() {
    if (this.state !== 'idle') return;
    this.open();
    this.showError('');
    this.$.caps.textContent = '';
    this.segments.clear();
    this.state = 'connecting';
    this.agentState = null;
    this.muted = false;
    this.render();
    try {
      const res = await fetch(this.cfg.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metadata: this.cfg.metadata || undefined }),
      });
      if (!res.ok) {
        const reason = res.status === 429 ? 'Too many calls right now — please try again in a few minutes.' : res.status === 403 ? 'This website is not authorised to start calls.' : 'The voice service is unavailable right now.';
        throw Object.assign(new Error(reason), { friendly: true });
      }
      const { serverUrl, participantToken } = await res.json();

      const room = new Room({ adaptiveStream: true, dynacast: true });
      this.room = room;
      this.wire(room);
      await room.connect(serverUrl, participantToken);
      await room.localParticipant.setMicrophoneEnabled(true);
      room.startAudio().catch(() => {});
      this.state = 'live';
      this.seconds = 0;
      this.timer = setInterval(() => {
        this.seconds += 1;
        this.render();
      }, 1000);
      this.loop();
      this.render();
    } catch (err) {
      const denied = err && (err.name === 'NotAllowedError' || /permission|denied/i.test(String(err.message)));
      this.showError(
        err && err.friendly
          ? err.message
          : denied
            ? 'Microphone access was blocked. Allow the microphone in your browser, then try again.'
            : 'Could not start the call. Please check your connection and try again.',
      );
      console.warn('[intuService] start failed:', err);
      await this.teardown();
    }
  }

  wire(room) {
    room.on(RoomEvent.TrackSubscribed, (track) => {
      if (track.kind !== Track.Kind.Audio) return;
      const el = track.attach();
      el.style.display = 'none';
      this.shadow.appendChild(el);
      this.audioEls.add(el);
    });
    room.on(RoomEvent.TrackUnsubscribed, (track) => {
      track.detach().forEach((el) => {
        this.audioEls.delete(el);
        el.remove();
      });
    });
    const syncAgentState = () => {
      let st = null;
      room.remoteParticipants.forEach((p) => {
        if (p.attributes && p.attributes['lk.agent.state']) st = p.attributes['lk.agent.state'];
      });
      this.agentState = st;
      this.render();
    };
    room.on(RoomEvent.ParticipantAttributesChanged, syncAgentState);
    room.on(RoomEvent.ParticipantConnected, syncAgentState);
    room.on(RoomEvent.Disconnected, () => {
      if (this.state !== 'idle') {
        this.showError(this.state === 'live' ? '' : 'The call ended unexpectedly.');
        this.teardown();
      }
    });
    room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
      if (!room.canPlaybackAudio) room.startAudio().catch(() => {});
    });
    room.registerTextStreamHandler('lk.transcription', async (reader, info) => {
      const attrs = reader.info.attributes || {};
      const key = attrs['lk.segment_id'] || reader.info.id;
      const mine = info.identity === room.localParticipant.identity;
      let text = '';
      for await (const chunk of reader) {
        text += chunk;
        this.caption(key, mine ? 'you' : 'agent', text);
      }
    });
  }

  caption(key, who, text) {
    if (!text.trim()) return;
    let el = this.segments.get(key);
    if (!el) {
      el = document.createElement('div');
      el.className = `msg ${who}`;
      this.segments.set(key, el);
      this.$.caps.appendChild(el);
    }
    el.textContent = text;
    this.$.caps.scrollTop = this.$.caps.scrollHeight;
  }

  async toggleMute() {
    if (!this.room || this.state !== 'live') return;
    this.muted = !this.muted;
    try {
      await this.room.localParticipant.setMicrophoneEnabled(!this.muted);
    } catch (e) {
      console.warn('[intuService] mute failed:', e);
    }
    this.render();
  }

  async end(silent) {
    if (this.state === 'idle') return;
    await this.teardown(silent);
  }

  async teardown() {
    clearInterval(this.timer);
    cancelAnimationFrame(this.raf);
    this.timer = null;
    this.raf = null;
    const room = this.room;
    this.room = null;
    this.state = 'idle';
    this.agentState = null;
    this.muted = false;
    this.audioEls.forEach((el) => el.remove());
    this.audioEls.clear();
    if (room) {
      try {
        await room.disconnect();
      } catch {
        /* already closed */
      }
    }
    this.$.bars.forEach((b) => (b.style.height = '6px'));
    this.render();
  }

  /* Animate the 7 bars from live audio levels (agent voice, or your mic while listening). */
  loop() {
    const tick = () => {
      if (!this.room) return;
      let level = 0;
      this.room.remoteParticipants.forEach((p) => {
        level = Math.max(level, p.audioLevel || 0);
      });
      if (level < 0.02 && !this.muted) level = Math.max(level, (this.room.localParticipant.audioLevel || 0) * 0.6);
      const t = performance.now() / 160;
      this.$.bars.forEach((b, i) => {
        const wobble = 0.55 + 0.45 * Math.sin(t + i * 0.9);
        const h = 6 + Math.min(1, level * 3.2) * 38 * wobble;
        b.style.height = `${h.toFixed(1)}px`;
      });
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  // Any element matching data-trigger starts the call right where the visitor
  // clicked, instead of following its link.
  bindTriggers() {
    const sel = this.cfg.trigger;
    if (!sel) return;
    this.onTriggerClick = (e) => {
      const el = e.target && e.target.closest ? e.target.closest(sel) : null;
      if (!el || this.host.contains(el)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (this.state === 'idle') this.start();
      else this.open();
    };
    document.addEventListener('click', this.onTriggerClick, true);
  }

  destroy() {
    if (this.onTriggerClick) document.removeEventListener('click', this.onTriggerClick, true);
    window.removeEventListener('pagehide', this.onPageHide);
    this.teardown().finally(() => this.host.remove());
  }
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function safeColor(c) {
  return /^#[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$|^rgb(a)?\([\d\s.,%]+\)$|^hsl(a)?\([\d\s.,%deg]+\)$/.test(String(c)) ? c : DEFAULTS.accent;
}

/* ---------- public API ---------- */
let instance = null;
const api = {
  version: VERSION,
  init(options = {}) {
    if (instance) return api;
    const make = () => {
      instance = new VoiceWidget({ ...readScriptConfigCache, ...options });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', make, { once: true });
    else make();
    return api;
  },
  open: () => instance && instance.open(),
  close: () => instance && instance.close(),
  start: () => instance && instance.start(),
  end: () => instance && instance.end(),
  destroy() {
    if (instance) instance.destroy();
    instance = null;
  },
};
const readScriptConfigCache = readScriptConfig();

if (typeof window !== 'undefined') {
  if (!window.IntuServiceVoice) {
    window.IntuServiceVoice = api;
    // Auto-start unless the page asks to initialise manually: data-manual="true".
    const el = document.currentScript;
    if (!(el && el.dataset && el.dataset.manual === 'true')) api.init();
  }
}
