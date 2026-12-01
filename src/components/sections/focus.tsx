import { focus } from '@/lib/site';
import { Card, CardBody } from '@/components/ui/card';
import { Section, SectionHead } from '@/components/shared/section';
import { Reveal } from '@/components/shared/reveal';
import { cn } from '@/lib/utils';

const tones = {
  blue: 'text-[#93B4FF] border-[rgba(79,125,249,0.35)]',
  purple: 'text-[#BCA6FF] border-[rgba(139,92,246,0.35)]',
  emerald: 'text-[#6EE7B7] border-[rgba(16,185,129,0.38)]',
} as const;

export function Focus() {
  return (
    <Section id="focus" tight>
      <Reveal>
        <SectionHead
          eyebrow="Focus"
          title="One direction: my own mobile apps."
          lead="No detours. Everything I do points at the same thing — designing, publishing and growing mobile apps under DawnSpar."
        />
      </Reveal>

      <ul className="grid gap-5 md:grid-cols-2">
        {focus.map(({ title, body, icon: Icon, tone }, i) => (
          <li key={title} className="h-full">
            <Reveal delay={0.06 * i} className="h-full">
              <Card className="h-full">
                <CardBody className="h-full justify-start gap-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'grid size-11 place-items-center rounded-[14px] border bg-[linear-gradient(180deg,#141B2E,#0C1222)] shadow-[0_10px_26px_-14px_rgba(0,0,0,0.9)]',
                        tones[tone],
                      )}
                    >
                      <Icon className="size-[19px]" aria-hidden />
                    </span>
                    <span className="font-mono text-[11px] tracking-label text-ink-dim">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold -tracking-[0.02em]">{title}</h3>
                  <p className="max-w-[56ch] text-[14.5px] leading-[1.65] text-ink-muted">{body}</p>
                </CardBody>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
