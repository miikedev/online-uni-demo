import { A } from "@solidjs/router";
import { news } from "~/data/homepage";
import Reveal from "~/components/home/Reveal";

export default function NewsSection() {
  return (
    <section class="bg-white py-24">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="mb-[44px] flex flex-wrap items-end justify-between gap-6">
          <h2 class="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.015em] text-blue">
            {news.heading}
          </h2>
          <A
            href={news.viewAll.href}
            class="group inline-flex items-center gap-2 text-[14px] font-bold text-blue"
          >
            {news.viewAll.label}
            <span class="transition-transform duration-150 group-hover:translate-x-1">→</span>
          </A>
        </Reveal>

        <div class="grid grid-cols-3 gap-[22px] max-[860px]:grid-cols-1">
          {news.cards.map((card) => (
            <Reveal class="rounded-2xl border-[1.5px] border-transparent bg-blue-tint p-7 transition-all duration-150 hover:-translate-y-1 hover:border-blue-tint-2 hover:shadow-2">
              <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-[10px] bg-blue">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  stroke-width="1.8"
                  class="h-[22px] w-[22px] text-white"
                >
                  {card.paths.map((d) => (
                    <path d={d} />
                  ))}
                </svg>
              </div>
              <h4 class="mb-2 text-[16px] font-bold text-blue">{card.title}</h4>
              <p class="mb-4 text-[13.5px] leading-[1.65] text-ink-soft">{card.description}</p>
              <span class="inline-flex items-center gap-[6px] text-[13px] font-bold text-blue-mid">
                Read more →
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
