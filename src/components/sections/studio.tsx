import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { studio } from '@/lib/site';
import { Section } from '@/components/shared/section';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';

/** DawnSpar: the studio Salim founded, and where every app is published. */
export function Studio() {
  return (
    <Section id="dawnspar" tight>
      <Reveal>
        <div className="relative grid overflow-hidden rounded-3xl border border-line surface-card lg:grid-cols-[0.78fr_1.22fr]">
          <div className="relative flex min-h-[260px] flex-col items-center justify-center gap-5 overflow-hidden border-b border-line bg-[#070910] px-8 py-12 lg:border-b-0 lg:border-r">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(239,68,68,0.22),transparent_70%)] blur-[20px]"
            />
            <Image
              src={studio.mark}
              alt="DawnSpar logo"
              width={600}
              height={400}
              sizes="220px"
              className="relative h-auto w-[200px]"
            />
            <p className="relative text-[15px] font-semibold tracking-[0.34em] text-white">
              DAWN<span className="text-[#EF4444]">SPAR</span>
            </p>
          </div>

          <div className="flex flex-col gap-5 p-7 sm:p-10 lg:p-12">
            <span className="eyebrow">The studio</span>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] -tracking-[0.035em]">
              DawnSpar is where I ship.
            </h2>
            <p className="max-w-[60ch] text-[1.02rem] leading-[1.68] text-ink-muted">{studio.summary}</p>

            <ol className="mt-1 grid gap-x-8 gap-y-5 sm:grid-cols-3">
              {studio.principles.map((p, i) => (
                <li key={p.title} className="border-t border-line pt-4">
                  <span className="font-mono text-[10.5px] tracking-label text-ink-dim">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1.5 text-[15px] font-bold -tracking-[0.02em]">{p.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">{p.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-2">
              <a
                href={studio.url}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonVariants({ variant: 'ghost' })}
              >
                Visit dawnspar.com <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
