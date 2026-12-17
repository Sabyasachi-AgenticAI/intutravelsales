import {
  ArrowRight,
  AudioLines,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Mail,
  MessageCircle,
  MessageSquareText,
  PhoneForwarded,
  ScanSearch,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from './container';
import { Reveal } from './reveal';

// Each card pairs the product's own capability copy (unchanged) with a small
// illustrative visual drawn from that same copy — channels, time slots,
// checks — so the grid reads as designed, not as six identical text boxes.

type Feature = {
  n: string;
  tag: string;
  title: string;
  body: string;
  c1: string;
  c2: string;
  Icon: typeof AudioLines;
  visual: ReactNode;
};

function Chip({ children, strong, c1 }: { children: ReactNode; strong?: boolean; c1: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold"
      style={
        strong
          ? { background: c1, borderColor: c1, color: '#fff' }
          : {
              background: 'rgba(255,255,255,0.8)',
              borderColor: `color-mix(in oklab, ${c1} 28%, white)`,
              color: 'var(--ink)',
            }
      }
    >
      {children}
    </span>
  );
}

const BARS = [0.35, 0.6, 0.45, 0.85, 0.5, 1, 0.65, 0.9, 0.4, 0.75, 0.55, 0.95, 0.5, 0.8, 0.4, 0.7, 0.55, 0.9, 0.45, 0.65, 0.35, 0.8, 0.5, 0.6];

const FEATURES: Feature[] = [
  {
    n: '01',
    tag: 'Voice',
    title: 'Natural, human-paced calls',
    body: 'Handles interruptions, follow-up questions, and real conversation — not a rigid menu tree. It waits for you to actually finish a thought before it answers.',
    c1: '#7c3aed',
    c2: '#c026d3',
    Icon: AudioLines,
    visual: (
      <div aria-hidden className="flex h-16 w-full items-end gap-[3px] overflow-hidden sm:gap-[5px]">
        {Array.from({ length: 34 }, (_, i) => BARS[(i * 7) % BARS.length]).map((h, i) => (
          <span
            key={i}
            className="w-[3px] min-w-0 flex-1 origin-bottom rounded-full sm:w-[5px] sm:max-w-[9px]"
            style={{
              height: '100%',
              transform: `scaleY(${h})`,
              background: 'linear-gradient(to top, #7c3aed, #d946ef)',
              animation: 'eq-bar 1.4s ease-in-out infinite',
              animationDelay: `${-i * 0.09}s`,
              opacity: 0.55 + h * 0.45,
            }}
          />
        ))}
      </div>
    ),
  },
  {
    n: '02',
    tag: 'Booking',
    title: 'Live appointment booking',
    body: "Checks the shop's real bay schedule — today or weeks out — and books the open slot while the caller is still on the line. No double-booking, no past-due times.",
    c1: '#e11d74',
    c2: '#f43f5e',
    Icon: CalendarCheck,
    visual: (
      <div className="flex flex-wrap gap-2.5">
        <Chip c1="#e11d74">9:00 AM</Chip>
        <Chip c1="#e11d74" strong>
          <CheckCircle2 size={15} /> 10:30 AM · Booked
        </Chip>
        <Chip c1="#e11d74">2:30 PM</Chip>
      </div>
    ),
  },
  {
    n: '03',
    tag: 'Diagnostics',
    title: 'Vehicle & fault-code grounding',
    body: "Decodes a VIN, checks open recalls, and matches symptoms to likely causes — real service knowledge, not a script that only knows hours and pricing.",
    c1: '#0891b2',
    c2: '#2563eb',
    Icon: ScanSearch,
    visual: (
      <div className="flex flex-wrap gap-2">
        <Chip c1="#0891b2">VIN decoded</Chip>
        <Chip c1="#0891b2">Recalls checked</Chip>
        <Chip c1="#0891b2">Fault code matched</Chip>
      </div>
    ),
  },
  {
    n: '04',
    tag: 'Upsell',
    title: 'Reason-first recommendations',
    body: "Suggests one genuinely relevant add-on with an honest reason — never just because there's a coupon — and only when the caller isn't stressed or in a hurry.",
    c1: '#d97706',
    c2: '#ea580c',
    Icon: Sparkles,
    visual: (
      <div className="flex flex-wrap gap-2">
        <Chip c1="#d97706">One relevant add-on</Chip>
        <Chip c1="#d97706">With an honest reason</Chip>
      </div>
    ),
  },
  {
    n: '05',
    tag: 'Confirmation',
    title: 'Instant multi-channel confirmation',
    body: 'Text, WhatsApp, and email the moment the appointment is booked, with the shop address and directions if they want them.',
    c1: '#059669',
    c2: '#0d9488',
    Icon: BellRing,
    visual: (
      <div className="flex flex-wrap gap-2">
        <Chip c1="#059669">
          <MessageSquareText size={15} /> Text
        </Chip>
        <Chip c1="#059669">
          <MessageCircle size={15} /> WhatsApp
        </Chip>
        <Chip c1="#059669">
          <Mail size={15} /> Email
        </Chip>
      </div>
    ),
  },
  {
    n: '06',
    tag: 'Handoff',
    title: 'Live human handoff',
    body: "Routes straight to a person for anything safety-critical, or whenever a caller needs one — it knows the line between what it can handle and what a human should.",
    c1: '#4f46e5',
    c2: '#7c3aed',
    Icon: PhoneForwarded,
    visual: (
      <div className="flex flex-wrap items-center gap-2.5">
        <Chip c1="#4f46e5">
          <ShieldAlert size={15} /> Safety-critical call
        </Chip>
        <ArrowRight size={18} className="text-[#4f46e5]" />
        <Chip c1="#4f46e5" strong>
          A person picks up
        </Chip>
      </div>
    ),
  },
];

export function Capabilities() {
  return (
    <section id="product" className="py-16 sm:py-20 lg:py-28">
      <Container>
        <Reveal className="max-w-[860px]">
          <div className="eyebrow">The Product</div>
          <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.7rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-[var(--ink)]">
            Smarter than voicemail. Faster than your front desk.
          </h2>
          <p className="mt-5 max-w-[680px] text-[17px] leading-[1.6] text-[var(--ink-dim)] lg:text-[19px]">
            intuService is grounded in real vehicle and service knowledge — not a script tree. It
            answers the way a good service advisor would, on every single call.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1 lg:p-9"
                style={{
                  background: `linear-gradient(155deg, color-mix(in oklab, ${f.c1} 10%, white) 0%, #ffffff 58%)`,
                  borderColor: `color-mix(in oklab, ${f.c1} 24%, white)`,
                  boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 18px 40px -26px color-mix(in oklab, ${f.c1} 55%, transparent)`,
                }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-12 h-48 w-48 rounded-full opacity-[0.16] blur-3xl transition-opacity duration-300 group-hover:opacity-30"
                  style={{ background: `linear-gradient(135deg, ${f.c1}, ${f.c2})` }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-5 right-7 font-[family-name:var(--font-tagline)] text-[56px] leading-none font-extrabold tracking-tighter select-none lg:text-[68px]"
                  style={{ color: f.c1, opacity: 0.1 }}
                >
                  {f.n}
                </span>

                <div className="relative flex items-center gap-3.5">
                  <span
                    className="flex h-[54px] w-[54px] flex-none items-center justify-center rounded-2xl text-white"
                    style={{
                      background: `linear-gradient(135deg, ${f.c1}, ${f.c2})`,
                      boxShadow: `0 12px 26px -10px ${f.c1}`,
                    }}
                  >
                    <f.Icon size={26} strokeWidth={2.1} />
                  </span>
                  <span
                    className="font-[family-name:var(--font-tagline)] text-[14px] font-bold tracking-[0.14em] uppercase"
                    style={{ color: f.c1 }}
                  >
                    {f.tag}
                  </span>
                </div>

                <h3 className="relative mt-6 font-[family-name:var(--font-tagline)] text-[clamp(1.35rem,1.8vw,1.75rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--ink)]">
                  {f.title}
                </h3>
                <p className="relative mt-3 text-[15.5px] leading-[1.65] text-[var(--ink-dim)] lg:text-[16.5px]">
                  {f.body}
                </p>

                <div className="relative mt-auto flex min-h-[64px] items-end pt-7">{f.visual}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
