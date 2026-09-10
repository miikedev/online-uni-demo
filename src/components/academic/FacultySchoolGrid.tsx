import { For, createMemo, createSignal } from "solid-js";
import Reveal from "~/components/home/Reveal";
import type { Faculty } from "~/data/academic";

export default function FacultySchoolGrid(props: { faculties: Faculty[] }) {
  const [query, setQuery] = createSignal("");
  const total = () => props.faculties.length;

  const visible = createMemo(() => {
    const q = query().trim().toLowerCase();
    if (!q) return props.faculties;
    return props.faculties.filter((f) =>
      `${f.name} ${f.burmese}`.toLowerCase().includes(q),
    );
  });

  return (
    <>
      <section class="bg-white pt-[44px]">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="flex flex-wrap items-center justify-between gap-5 pb-8">
            <div>
              <h2 class="text-[clamp(22px,2.8vw,28px)] font-extrabold tracking-[-0.015em] text-blue">
                All faculties
              </h2>
              <div class="mt-2 inline-flex items-center gap-1.5 rounded-[20px] border-[1.5px] border-border bg-white px-3 py-[5px] text-xs font-bold text-blue-mid">
                {visible().length === total()
                  ? `${total()} faculties`
                  : `${visible().length} of ${total()} faculties`}
              </div>
            </div>
            <div class="flex shrink-0 items-center gap-[10px] max-[760px]:w-full">
              <div class="relative w-full max-w-[280px] min-w-[70px] max-[760px]:order-1 max-[760px]:flex-1 max-[760px]:basis-full">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  class="absolute left-[14px] top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <input
                  type="text"
                  value={query()}
                  onInput={(e) => setQuery(e.currentTarget.value)}
                  placeholder="Search faculties…"
                  autocomplete="off"
                  class="w-full rounded-[10px] border-[1.5px] border-border bg-white py-3 pl-10 pr-[14px] text-[14px] text-ink transition-colors placeholder:text-ink-soft/70 focus:border-blue-mid focus:outline-none focus:shadow-[0_0_0_3px_rgba(14,92,140,0.14)]"
                />
              </div>
              <a
                href="/academic/admission"
                class="whitespace-nowrap rounded-lg bg-blue px-[22px] py-[11px] text-[14px] font-bold text-white transition-colors hover:bg-blue-dark max-[760px]:order-2 max-[760px]:w-full max-[760px]:text-center"
              >
                View Admission
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal class="grid auto-rows-fr grid-cols-3 gap-[18px] max-[920px]:grid-cols-2 max-[620px]:grid-cols-1">
            <For each={visible()}>
              {(faculty) => (
                <a
                  href={faculty.slug ? `/academic/faculties/${faculty.slug}` : undefined}
                  class="group flex flex-col rounded-[12px] border-[1.5px] border-border bg-white p-6 shadow-1 transition-all duration-[180ms] hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
                >
                  <div class="mb-[18px] flex items-start justify-between gap-3">
                    <div class="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-white">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        class="h-[22px] w-[22px] text-blue"
                        innerHTML={faculty.icon}
                      />
                    </div>
                    <span class="text-[11px] font-bold tabular-nums text-border">
                      {faculty.idx}
                    </span>
                  </div>
                  <h4 class="mb-1.5 text-[16px] font-bold leading-[1.4] text-blue">
                    {faculty.name}
                  </h4>
                  <p class="font-burmese text-[14px] font-semibold leading-[1.6] text-ink-soft">
                    {faculty.burmese}
                  </p>
                  <span class="mt-4 inline-flex -translate-x-1 items-center gap-1.5 text-[12px] font-bold text-blue-mid opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
                    View programs
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      class="h-[13px] w-[13px]"
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </span>
                </a>
              )}
            </For>
          </Reveal>
          {visible().length === 0 && (
            <p class="rounded-[12px] border-[1.5px] border-dashed border-border bg-white px-5 py-[70px] text-center text-[14.5px] text-ink-soft">
              No faculties match your search. Try a different name.
            </p>
          )}
        </div>
      </section>
    </>
  );
}