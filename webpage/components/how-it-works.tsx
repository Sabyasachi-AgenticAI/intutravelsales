import { Eye, PlugZap, Rocket, TrendingUp } from 'lucide-react';
import { Container } from './container';
import { Reveal } from './reveal';

// Step copy is unchanged; the layout is a connected timeline — numbered
// badges on a dashed line, each step a tinted card with its own colour/icon.
const STEPS = [
  {
    n: '01',
    title: 'Connect your line',
    body: 'Shop hours, pricing, and services loaded in. No hardware to install, no phone swap.',
    c1: '#7c3aed',
    c2: '#c026d3',
    Icon: PlugZap,
  },
  {
    n: '02',
    title: 'Shadow mode',
    body: 'intuService runs alongside your current line so nothing changes for customers yet.',
    c1: '#e11d74',
    c2: '#f43f5e',
    Icon: Eye,
  },
  {
    n: '03',
    title: 'Go live',
    body: 'Full coverage, with daily call review while your team gets comfortable with it.',
    c1: '#0891b2',
    c2: '#2563eb',
    Icon: Rocket,
  },
  {
    n: '04',
    title: 'Track & tune',
    body: 'A weekly summary of calls answered, jobs booked, and revenue recovered.',
    c1: '#d97706',
    c2: '#ea580c',
    Icon: TrendingUp,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden border-y border-[var(--line)] py-16 sm:py-20 lg:py-28"
      style={{
        background:
          'radial-gradient(60% 60% at 8% 0%, rgba(124,58,237,0.08), transparent 70%), radial-gradient(50% 60% at 100% 100%, rgba(236,72,153,0.07), transparent 70%), var(--ground-soft)',
      }}
    >
      <Container>
        <Reveal className="max-w-[860px]">
          <div className="eyebrow">Getting Live</div>
          <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.7rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-[var(--ink)]">
            From first call to full coverage in two weeks.
          </h2>
        </Reveal>

        <div className="relative mt-12 lg:mt-16">
          <div
            aria-hidden
            className="absolute top-[30px] right-10 left-10 hidden border-t-2 border-dashed border-[color-mix(in_oklab,#7c3aed_35%,transparent)] lg:block"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="flex h-full flex-col">
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className="flex h-[60px] w-[60px] flex-none items-center justify-center rounded-full font-[family-name:var(--font-tagline)] text-[20px] font-extrabold text-white ring-[6px] ring-[var(--ground-soft)]"
                      style={{
                        background: `linear-gradient(135deg, ${s.c1}, ${s.c2})`,
                        boxShadow: `0 14px 28px -12px ${s.c1}`,
                      }}
                    >
                      {s.n}
                    </span>
                  </div>

                  <div
                    className="mt-5 flex flex-1 flex-col rounded-[26px] border p-6 transition-all duration-300 hover:-translate-y-1 lg:p-7"
                    style={{
                      background: `linear-gradient(160deg, color-mix(in oklab, ${s.c1} 9%, white) 0%, #ffffff 60%)`,
                      borderColor: `color-mix(in oklab, ${s.c1} 22%, white)`,
                      boxShadow: `0 18px 38px -26px color-mix(in oklab, ${s.c1} 55%, transparent)`,
                    }}
                  >
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        color: s.c1,
                        background: `color-mix(in oklab, ${s.c1} 12%, white)`,
                      }}
                    >
                      <s.Icon size={22} strokeWidth={2.1} />
                    </span>
                    <span
                      className="mt-5 font-[family-name:var(--font-tagline)] text-[12.5px] font-bold tracking-[0.14em] uppercase"
                      style={{ color: s.c1 }}
                    >
                      Call log {s.n}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-tagline)] text-[clamp(1.25rem,1.6vw,1.55rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[var(--ink)]">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--ink-dim)] lg:text-[16px]">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
