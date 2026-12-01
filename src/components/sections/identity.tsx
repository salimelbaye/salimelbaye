import { pillars } from '@/lib/site';

/**
 * The five things that describe Salim, stated plainly. This strip used to hold
 * animated statistics; it now holds identity, because nothing here should be a
 * number that cannot be backed up.
 */
export function Identity() {
  return (
    <section
      aria-label="Who Salim is"
      className="border-y border-line bg-[linear-gradient(180deg,rgba(11,16,35,0.7),rgba(5,8,22,0))]"
    >
      <div className="container">
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {pillars.map(({ title, line, icon: Icon }) => (
            <li
              key={title}
              className="relative flex flex-col items-center px-4 py-9 text-center max-sm:last:col-span-2 [&:not(:first-child)]:before:absolute [&:not(:first-child)]:before:inset-y-[26%] [&:not(:first-child)]:before:left-0 [&:not(:first-child)]:before:w-px [&:not(:first-child)]:before:bg-line"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-[rgba(148,163,184,0.05)]">
                <Icon className="size-[18px]" stroke="url(#icg)" aria-hidden />
              </span>
              <p className="mt-4 text-[15px] font-bold -tracking-[0.02em] text-ink">{title}</p>
              <p className="mt-1.5 max-w-[24ch] text-[12.5px] leading-[1.55] text-ink-muted">{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
