import { For } from "solid-js";
import type { ProgramPage } from "~/data/academic";

export default function ProgramDetail(props: { page: ProgramPage; slug: string }) {
  const facultyUrl = () => `/academic/faculties/${props.slug}`;
  return (
    <>
      <section class="bg-white pt-10">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="grid grid-cols-4 gap-[14px] pb-9 max-[860px]:grid-cols-2 max-[520px]:grid-cols-1">
            <For each={props.page.facts}>
              {(fact) => (
                <div class="rounded-[12px] border-[1.5px] border-border bg-white px-5 py-[18px] shadow-1">
                  <div class="mb-2 text-[11px] font-bold uppercase tracking-[0.05em] text-blue-mid">
                    {fact.label}
                  </div>
                  <div class="text-[15px] font-bold leading-[1.4] text-blue">{fact.value}</div>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="bg-white pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="grid grid-cols-[2fr_1fr] items-start gap-7 max-[900px]:grid-cols-1">
            <div class="rounded-[12px] border-[1.5px] border-border bg-white p-9 shadow-1">
              <h2 class="mb-[14px] text-[19px] font-extrabold tracking-[-0.01em] text-blue">
                Overview
              </h2>
              <p class="text-sm leading-[1.8] text-ink-soft">{props.page.overview}</p>

              <h2 class="mb-[14px] mt-8 text-[19px] font-extrabold tracking-[-0.01em] text-blue">
                Program Objectives
              </h2>
              <ul class="mt-1 flex flex-col gap-[10px]">
                <For each={props.page.objectives}>
                  {(item) => (
                    <li class="flex items-start gap-[10px] text-sm leading-[1.7] text-ink-soft">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        class="mt-[3px] h-4 w-4 shrink-0 text-blue-mid"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  )}
                </For>
              </ul>

              <h2 class="mb-[14px] mt-8 text-[19px] font-extrabold tracking-[-0.01em] text-blue">
                Curriculum Highlights
              </h2>
              <div class="mt-1 grid grid-cols-2 gap-x-5 max-[560px]:grid-cols-1">
                <For each={props.page.curriculum}>
                  {(item) => (
                    <div class="border-b border-blue-tint-2 py-[9px] text-[13.5px] text-ink-soft">
                      {item}
                    </div>
                  )}
                </For>
              </div>

              <h2 class="mb-[14px] mt-8 text-[19px] font-extrabold tracking-[-0.01em] text-blue">
                Career Opportunities
              </h2>
              <ul class="mt-1 flex flex-col gap-[10px]">
                <For each={props.page.careers}>
                  {(item) => (
                    <li class="flex items-start gap-[10px] text-sm leading-[1.7] text-ink-soft">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        class="mt-[3px] h-4 w-4 shrink-0 text-blue-mid"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  )}
                </For>
              </ul>
            </div>

            <aside class="sticky top-[150px] flex flex-col gap-4">
              <div class="rounded-[12px] border-[1.5px] border-border bg-white p-6 shadow-1">
                <h3 class="mb-3 text-sm font-extrabold text-blue">Ready to apply?</h3>
                <p class="mb-4 text-[13px] leading-[1.7] text-ink-soft">{props.page.applyNote}</p>
                <a
                  href="/academic/admission"
                  class="block rounded-lg bg-blue-mid py-3 text-center text-[13.5px] font-bold text-white transition-colors hover:bg-[#136ba3]"
                >
                  Apply Now
                </a>
                <a
                  href={facultyUrl()}
                  class="mt-[10px] block rounded-lg border-[1.5px] border-border bg-white py-[11px] text-center text-[13.5px] font-bold text-blue transition-colors hover:border-blue-mid hover:text-blue-mid"
                >
                  Back to Faculty Programs
                </a>
              </div>
              <div class="rounded-[12px] border-[1.5px] border-border bg-white p-6 shadow-1">
                <h3 class="mb-3 text-sm font-extrabold text-blue">Faculty</h3>
                <p class="mb-4 text-[13px] leading-[1.7] text-ink-soft">
                  {props.page.facultyName} — {props.page.facultyBurmese}
                </p>
                <a
                  href="/academic/faculty-school"
                  class="block rounded-lg border-[1.5px] border-border bg-white py-[11px] text-center text-[13.5px] font-bold text-blue transition-colors hover:border-blue-mid hover:text-blue-mid"
                >
                  View All Faculties
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
