import { For } from "solid-js";
import Reveal from "~/components/home/Reveal";
import { programLevel, type FacultyPage } from "~/data/academic";

export default function FacultyDetail(props: { page: FacultyPage }) {
  return (
    <>
      <section class="bg-white pt-11">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="flex flex-wrap items-end justify-between gap-5 pb-7">
            <div>
              <h2 class="text-[clamp(20px,2.6vw,26px)] font-extrabold tracking-[-0.015em] text-blue">
                Programs offered
              </h2>
              <p class="mt-2 max-w-[520px] text-[13.5px] leading-[1.6] text-ink-soft">
                {props.page.description}
              </p>
            </div>
            <div class="inline-flex items-center gap-1.5 rounded-[20px] border-[1.5px] border-border bg-white px-3 py-[5px] text-xs font-bold text-blue-mid">
              {props.page.programCount} {props.page.programCount === 1 ? "program" : "programs"}
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal class="grid grid-cols-2 gap-[14px] max-[760px]:grid-cols-1">
            <For each={props.page.programs}>
              {(program) => {
                const isFeatured = Boolean(program.slug);
                return (
                  <a
                    href={program.slug ? `/academic/programs/${program.slug}` : undefined}
                    class={`group flex items-center gap-[14px] rounded-[12px] border-[1.5px] border-border bg-white px-5 py-[18px] shadow-1 transition-all duration-[180ms] hover:-translate-y-0.5 hover:border-blue-tint-2 hover:shadow-2 ${
                      isFeatured ? "border-blue-mid shadow-[0_0_0_3px_rgba(14,92,140,0.1)]" : ""
                    }`}
                  >
                    <span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] bg-white">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        class="h-[17px] w-[17px] text-blue"
                      >
                        <path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
                      </svg>
                    </span>
                    <span class="min-w-0 flex-1">
                      <span
                        class={`block text-[11px] font-bold uppercase tracking-[0.05em] ${
                          isFeatured ? "text-blue" : "text-blue-mid"
                        }`}
                      >
                        {programLevel(program.name)}
                      </span>
                      <span class="mt-0.5 block text-sm font-semibold leading-[1.5] text-ink">
                        {program.name}
                      </span>
                    </span>
                    {isFeatured && (
                      <span class="shrink-0 text-[13px] font-bold text-blue-mid opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        →
                      </span>
                    )}
                  </a>
                );
              }}
            </For>
          </Reveal>
        </div>
      </section>
    </>
  );
}
