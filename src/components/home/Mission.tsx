import { A } from "@solidjs/router";
import { mission } from "~/data/homepage";
import Eyebrow from "~/components/home/Eyebrow";
import Reveal from "~/components/home/Reveal";

export default function Mission() {
  return (
    <section class="bg-blue-tint py-[88px]">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-2 items-start gap-14 max-[860px]:grid-cols-1">
          <Reveal>
            <Eyebrow>{mission.eyebrow}</Eyebrow>
            <h2 class="mb-5 text-[clamp(24px,3vw,32px)] font-extrabold leading-[1.2] tracking-[-0.015em] text-blue">
              {mission.heading}
            </h2>
            {mission.paragraphs.map((paragraph, i) => (
              <p
                class={`text-[15px] leading-[1.8] text-ink-medium ${i > 0 ? "mt-[14px]" : ""}`}
              >
                {paragraph}
              </p>
            ))}
            <A
              href={mission.link.href}
              class="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-blue"
            >
              {mission.link.label}
              <span class="transition-transform duration-150 group-hover:translate-x-1">→</span>
            </A>
          </Reveal>

          <div class="grid grid-cols-2 gap-4">
            {mission.crests.map((crest) => (
              <Reveal class="rounded-xl border-[1.5px] border-border bg-white p-[22px_20px] shadow-1 transition-all duration-150 hover:-translate-y-[3px] hover:shadow-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  class="mb-[14px] h-[34px] w-[34px] text-blue"
                >
                  {crest.paths.map((d) => (
                    <path d={d} />
                  ))}
                </svg>
                <h4 class="mb-[6px] text-[14.5px] font-bold text-blue">{crest.title}</h4>
                <p class="text-[12.5px] leading-[1.6] text-ink-soft">{crest.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
