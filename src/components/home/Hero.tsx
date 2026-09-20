import { A } from "@solidjs/router";
import { hero, nav } from "~/data/homepage";

export default function Hero() {
  return (
    <header class="relative mt-0 overflow-hidden bg-white pt-[44px] above-md:pt-[70px] text-ink">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[1.15fr_0.85fr] items-center gap-12 pb-12 max-sm:pb-7 below-920:grid-cols-1">
          <div>
            <div class="before:mr-2 before:inline-block before:h-[1.5px] before:w-[26px] before:bg-blue-mid before:align-middle pb-5 text-[12px] font-bold uppercase tracking-[0.14em] text-blue-mid">
              {hero.eyebrow}
            </div>
            <h1 class="max-w-[640px] text-[clamp(32px,4.6vw,52px)] font-extrabold leading-[1.08] tracking-display">
              {hero.title.map((part) =>
                part.em ? <em class="text-blue not-italic">{part.em}</em> : <>{part.text}</>,
              )}
            </h1>
            <p class="mt-[22px] max-w-[520px] text-[16px] leading-[1.75] text-ink-soft">{hero.lede}</p>
            <div class="mt-[34px] flex flex-wrap gap-[14px]">
              <A
                href={hero.cta.href}
                class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-blue px-6 py-[13px] text-[14px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-dark hover:shadow-2"
              >
                {hero.cta.label}
              </A>
            </div>
          </div>
          <div class="relative flex items-center justify-center">
            <img
              src={hero.image}
              alt="MNOU logo"
              class="relative w-[min(320px,60vw)] animate-float"
            />
          </div>
        </div>
      </div>
    </header>
  );
}