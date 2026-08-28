import { hero, nav } from "~/data/homepage";

export default function Hero() {
  return (
    <header class="hero-gradient relative overflow-hidden pt-[88px] text-white">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[1.15fr_0.85fr] items-center gap-12 pb-[76px] max-[920px]:grid-cols-1">
          <div>
            <div class="before:mr-2 before:inline-block before:h-[1.5px] before:w-[26px] before:bg-hero-line before:align-middle pb-5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-hero-sky">
              {hero.eyebrow}
            </div>
            <h1 class="max-w-[640px] text-[clamp(32px,4.6vw,52px)] font-extrabold leading-[1.08] tracking-display">
              {hero.title.map((part) =>
                part.em ? <em class="text-hero-sky not-italic">{part.em}</em> : <>{part.text}</>,
              )}
            </h1>
            <p class="mt-[22px] max-w-[520px] text-[16px] leading-[1.75] text-ice">{hero.lede}</p>
            <div class="mt-[34px] flex flex-wrap gap-[14px]">
              <a
                href={hero.cta.href}
                class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-white px-6 py-[13px] text-[14px] font-bold text-blue-dark transition-all duration-150 hover:-translate-y-0.5 hover:shadow-2"
              >
                {hero.cta.label}
              </a>
            </div>
          </div>
          <div class="relative flex items-center justify-center">
            <div class="absolute h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(159,199,222,0.28),transparent_70%)] blur-[6px] max-[480px]:hidden" />
            <img
              src={nav.logo}
              alt="MNOU logo"
              class="relative w-[min(320px,60vw)] animate-float drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] max-[480px]:hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
