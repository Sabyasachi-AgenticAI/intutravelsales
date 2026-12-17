import { Container } from './container';
import { Reveal } from './reveal';
import { VoiceDemo } from './voice-demo';

const POINTS = [
  { c: 'var(--violet)', t: 'This is the real thing', b: 'Not a mockup — you\'re talking to the same voice agent a shop\'s customers reach.' },
  { c: 'var(--magenta)', t: 'It listens like a person', b: "It waits for you to finish a thought before it answers, and doesn't talk over you." },
  { c: 'var(--teal)', t: 'Try a real scenario', b: '"My brakes are squeaking" or "I need an oil change tomorrow" both work.' },
];

export function LiveDemo({ agentName }: { agentName: string }) {
  return (
    <section id="demo" className="relative overflow-hidden border-y border-[var(--line)] py-16 sm:py-20 lg:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(90% 60% at 15% 20%, var(--violet-bg), transparent 60%), radial-gradient(90% 60% at 85% 80%, var(--magenta-bg), transparent 60%)',
        }}
      />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-24">
        <Reveal>
          <div className="eyebrow">Try It Yourself</div>
          <h2 className="mt-4 max-w-[720px] text-[clamp(2.1rem,4.2vw,3.7rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-[var(--ink)]">
            Don&apos;t take our word for it. Call it.
          </h2>
          <p className="mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[var(--ink-dim)] lg:text-[19px]">
            This is a live connection to the actual intuService voice agent — the same one that
            answers real calls for a real shop. Say hello.
          </p>

          <div className="mt-10 space-y-6">
            {POINTS.map((p) => (
              <div key={p.t} className="flex gap-4">
                <span
                  className="mt-2 h-3 w-3 flex-none rounded-full"
                  style={{ background: p.c, boxShadow: `0 0 0 4px color-mix(in oklab, ${p.c} 20%, transparent)` }}
                />
                <div>
                  <div className="text-[17px] font-semibold text-[var(--ink)] lg:text-[18px]">{p.t}</div>
                  <div className="mt-1 text-[15px] leading-[1.55] text-[var(--ink-dim)] lg:text-[16px]">{p.b}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80} className="flex justify-center lg:justify-end">
          <VoiceDemo agentName={agentName} />
        </Reveal>
      </Container>
    </section>
  );
}
