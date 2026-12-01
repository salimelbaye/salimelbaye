import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';
import { apps } from '@/lib/site';
import { Chip } from '@/components/ui/card';
import { Section, SectionHead } from '@/components/shared/section';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * The two published apps, one full-width feature each. Links are plain <a>:
 * the privacy policies are served by separate Workers, so a client-side
 * navigation or prefetch would ask this app for routes it does not have.
 */
export function Apps() {
  return (
    <Section id="apps">
      <Reveal>
        <SectionHead
          eyebrow="Published apps"
          title="Two apps, live on Google Play."
          lead="Both are free, need no account and are published under my studio name, DawnSpar. I designed, built and released each one myself."
        />
      </Reveal>

      <ul className="flex flex-col gap-6">
        {apps.map((app, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={app.slug} id={app.slug} className="scroll-mt-28">
              <Reveal delay={0.05 * i}>
                <article className="relative overflow-hidden rounded-3xl border border-line surface-card">
                  {/* The apps' own colour: a low red light behind the phone. */}
                  <div
                    aria-hidden
                    className={cn(
                      'pointer-events-none absolute top-1/2 size-[560px] -translate-y-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(239,68,68,0.20),transparent_70%)] blur-[30px] max-lg:bottom-[-220px] max-lg:left-1/2 max-lg:top-auto max-lg:-translate-x-1/2 max-lg:translate-y-0',
                      flip ? 'lg:-left-28' : 'lg:-right-28',
                    )}
                  />

                  <div
                    className={cn(
                      'relative grid items-center gap-10 p-7 sm:p-10 lg:gap-14 lg:p-12',
                      flip ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'lg:grid-cols-[1.2fr_0.8fr]',
                    )}
                  >
                    <div className={cn('flex flex-col gap-5', flip && 'lg:order-2')}>
                      <div className="flex items-center gap-4">
                        <Image
                          src={app.icon}
                          alt=""
                          width={64}
                          height={64}
                          className="size-16 rounded-[18px] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                        />
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-label text-ink-dim">
                            {String(i + 1).padStart(2, '0')} · {app.platform} · {app.category}
                          </p>
                          <h3 className="mt-1.5 text-[clamp(1.3rem,2.2vw,1.6rem)] font-bold leading-[1.15] -tracking-[0.03em]">
                            {app.name}
                          </h3>
                        </div>
                      </div>

                      <p className="max-w-[40ch] text-[1.08rem] font-semibold leading-[1.4] -tracking-[0.015em] text-ink">
                        {app.tagline}
                      </p>
                      <p className="max-w-[58ch] text-[15px] leading-[1.68] text-ink-muted">{app.summary}</p>

                      <ul className="flex flex-col gap-2.5">
                        {app.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-[14.5px] leading-[1.5] text-ink">
                            <span className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.1)] text-[#6EE7B7]">
                              <Check className="size-[11px]" strokeWidth={3} aria-hidden />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <ul aria-label="Store facts" className="flex flex-wrap gap-[7px]">
                        {app.facts.map((f) => (
                          <li key={f} className="flex">
                            <Chip>{f}</Chip>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a
                          href={app.storeUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={buttonVariants()}
                        >
                          Get it on Google Play <ArrowUpRight />
                          <span className="sr-only"> — {app.name}</span>
                        </a>
                        <a
                          href={app.studioUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={buttonVariants({ variant: 'ghost' })}
                        >
                          App page on DawnSpar
                          <span className="sr-only"> for {app.name}</span>
                        </a>
                        <a
                          href={app.privacyUrl}
                          className="inline-flex items-center gap-1.5 text-sm text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-accent-blue"
                        >
                          Privacy policy
                          <span className="sr-only"> for {app.name}</span>
                        </a>
                      </div>
                    </div>

                    <div className={cn('relative mx-auto w-[min(250px,68%)]', flip && 'lg:order-1')}>
                      <Image
                        src={app.screen}
                        alt={app.screenAlt}
                        width={720}
                        height={1279}
                        sizes="250px"
                        className="h-auto w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.75)]"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
