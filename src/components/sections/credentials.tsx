import { ShieldCheck } from 'lucide-react';
import { credentials } from '@/lib/site';
import { Section, SectionHead } from '@/components/shared/section';
import { Reveal } from '@/components/shared/reveal';
import { Chip } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl border border-line surface-card p-7">
    <h3 className="mb-[18px] font-mono text-[10.5px] font-medium uppercase tracking-label text-ink-dim">{title}</h3>
    {children}
  </div>
);

const STEPS = [1, 2, 3, 4, 5] as const;

export function Credentials() {
  return (
    <Section id="credentials" tight>
      <Reveal>
        <SectionHead
          eyebrow="Credentials"
          title="Languages, certification and tools."
          lead="Stated as they are. Five languages at five different levels, and I list each one at the level I actually hold."
        />
      </Reveal>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Reveal>
          <Panel title="Languages">
            <ul>
              {credentials.languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center gap-4 border-b border-[rgba(148,163,184,0.07)] py-3.5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="w-[92px] text-[14.5px] font-semibold -tracking-[0.015em]">{l.name}</span>
                  <span className="flex flex-1 gap-1.5" aria-hidden>
                    {STEPS.map((s) => (
                      <i
                        key={s}
                        className={cn(
                          'h-1.5 flex-1 rounded-full',
                          s <= l.steps
                            ? 'bg-[linear-gradient(90deg,#4F7DF9,#8B5CF6)]'
                            : 'bg-[rgba(148,163,184,0.12)]',
                        )}
                      />
                    ))}
                  </span>
                  <span className="w-[96px] whitespace-nowrap text-right font-mono text-[11px] text-ink-muted">
                    {l.level}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-col gap-5">
            <Panel title="Certification">
              {credentials.certifications.map((c) => (
                <div key={c.title} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] border border-[rgba(16,185,129,0.38)] bg-[linear-gradient(180deg,#141B2E,#0C1222)] text-[#6EE7B7]">
                    <ShieldCheck className="size-[19px]" aria-hidden />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold -tracking-[0.015em]">{c.title}</p>
                    <p className="mt-[3px] text-[13px] text-ink-muted">{c.detail}</p>
                  </div>
                </div>
              ))}
            </Panel>

            <Panel title="Toolbox">
              {credentials.toolbox.map((g) => (
                <div
                  key={g.group}
                  className="border-b border-[rgba(148,163,184,0.07)] py-3.5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <p className="mb-2 text-xs text-ink-dim">{g.group}</p>
                  <div className="flex flex-wrap gap-[7px]">
                    {g.items.map((i) => (
                      <Chip key={i}>{i}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </Panel>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
