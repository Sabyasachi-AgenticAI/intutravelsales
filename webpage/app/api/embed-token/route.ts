import { NextResponse } from 'next/server';
import { AccessToken, type VideoGrant } from 'livekit-server-sdk';
import { RoomAgentDispatch, RoomConfiguration } from '@livekit/protocol';

/**
 * Token endpoint for the embeddable voice widget (embed-widget/).
 *
 * Client websites load the widget script; the widget POSTs here to get a
 * short-lived token that can join ONE new room and dispatch the voice agent.
 * The LiveKit secret never leaves the server, and the agent name is fixed
 * server-side so a caller cannot dispatch anything else.
 *
 * Env vars (set in Vercel):
 *   LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET  — the LiveKit project
 *   ALLOWED_ORIGINS  — comma-separated origins allowed to start calls, e.g.
 *                      "https://client.com,https://www.client.com,https://*.client.com"
 *                      If unset, only this site's own origin is allowed.
 *   AGENT_NAME       — optional, defaults to "my-agent"
 *   EMBED_RATE_LIMIT — optional, max calls per IP per 10 min (default 8)
 */

export const revalidate = 0;

const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;
const AGENT_NAME = process.env.AGENT_NAME || 'my-agent';
const RATE_LIMIT = Number(process.env.EMBED_RATE_LIMIT) || 8;
const WINDOW_MS = 10 * 60 * 1000;

// Best-effort limiter: in-memory, so it is per server instance. It stops casual
// abuse; for hard limits add Vercel Firewall rate-limit rules on this path.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function originAllowed(origin: string | null, selfOrigin: string): boolean {
  if (!origin) return false;
  if (origin === selfOrigin) return true;
  const list = (process.env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return list.some((rule) => {
    if (rule === '*') return true;
    if (!rule.includes('*')) return rule === origin;
    const re = new RegExp(
      '^' + rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[a-z0-9-]+(?:\\.[a-z0-9-]+)*') + '$',
      'i'
    );
    return re.test(origin);
  });
}

function corsHeaders(origin: string | null): Headers {
  const h = new Headers({
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  });
  if (origin) h.set('Access-Control-Allow-Origin', origin);
  return h;
}

export async function OPTIONS(req: Request) {
  const origin = req.headers.get('origin');
  const self = new URL(req.url).origin;
  if (!originAllowed(origin, self)) return new NextResponse(null, { status: 403, headers: corsHeaders(null) });
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  const self = new URL(req.url).origin;

  if (!originAllowed(origin, self)) {
    return NextResponse.json({ error: 'origin_not_allowed' }, { status: 403, headers: corsHeaders(null) });
  }
  const headers = corsHeaders(origin);

  const ip = (req.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers });
  }

  if (!LIVEKIT_URL || !API_KEY || !API_SECRET) {
    console.error('embed-token: LIVEKIT_URL / LIVEKIT_API_KEY / LIVEKIT_API_SECRET are not all set');
    return NextResponse.json({ error: 'server_not_configured' }, { status: 500, headers });
  }

  const body = await req.json().catch(() => ({}));
  // Optional per-site hints from the widget (e.g. { shop: "Acme Auto" }).
  // Passed to the agent as dispatch metadata; capped so it can't be abused.
  const meta = JSON.stringify({
    siteOrigin: origin,
    ...(body && typeof body.metadata === 'object' && body.metadata ? { client: body.metadata } : {}),
  }).slice(0, 2000);

  const id = Math.floor(Math.random() * 1e9).toString(36);
  const roomName = `embed_${id}`;
  const identity = `visitor_${id}`;

  const at = new AccessToken(API_KEY, API_SECRET, { identity, name: 'Website visitor', ttl: '10m' });
  const grant: VideoGrant = {
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  };
  at.addGrant(grant);
  at.roomConfig = new RoomConfiguration({
    agents: [new RoomAgentDispatch({ agentName: AGENT_NAME, metadata: meta })],
    maxParticipants: 4,
    emptyTimeout: 30,
  });

  return NextResponse.json(
    { serverUrl: LIVEKIT_URL, participantToken: await at.toJwt(), roomName },
    { headers }
  );
}
