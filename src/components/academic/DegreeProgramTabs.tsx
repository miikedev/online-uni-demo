import { For, createSignal } from "solid-js";
import Reveal from "~/components/home/Reveal";
import { programUrls, type DegreeCategory } from "~/data/academic";

export default function DegreeProgramTabs(props: { categories: DegreeCategory[] }) {
  const [activeId, setActiveId] = createSignal(props.categories[0].id);
  const active = () => props.categories.find((c) => c.id === activeId())!;

  return (
    <>
      <section class="bg-blue-tint pt-11">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <div class="flex flex-wrap gap-2 pb-8">
            {props.categories.map((cat) => {
              const isActive = () => activeId() === cat.id;
              return (
                <button
                  onClick={() => setActiveId(cat.id)}
                  class={`cursor-pointer rounded-full border-[1.5px] px-5 py-[11px] text-[13.5px] font-bold transition-colors ${
                    isActive()
                      ? "border-blue bg-blue text-white"
                      : "border-border bg-white text-blue hover:border-blue-mid"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section class="bg-blue-tint pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal>
            <h2 class="mb-5 text-[clamp(20px,2.6vw,26px)] font-extrabold tracking-[-0.015em] text-blue">
              {active().label}
            </h2>
            {active().programs.length > 0 ? (
              <div class="grid grid-cols-2 gap-[14px] max-[760px]:grid-cols-1">
                <For each={active().programs}>
                  {(program) => {
                    const url = programUrls[program];
                    return (
                      <a
                        href={url ?? "#"}
                        class={`group flex items-center gap-[14px] rounded-[12px] border-[1.5px] border-border bg-white px-5 py-[18px] shadow-1 transition-all duration-[180ms] hover:-translate-y-0.5 hover:border-blue-tint-2 hover:shadow-2 ${
                          url ? "border-blue-mid shadow-[0_0_0_3px_rgba(14,92,140,0.1)]" : ""
                        }`}
                      >
                        <span class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] bg-blue-tint">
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
                          <span class={`block text-[11px] font-bold uppercase tracking-[0.05em] ${url ? "text-blue" : "text-blue-mid"}`}>
                            Undergraduate
                          </span>
                          <span class="mt-0.5 block text-sm font-semibold leading-[1.5] text-ink">{program}</span>
                        </span>
                        {url && (
                          <span class="shrink-0 text-[13px] font-bold text-blue-mid opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                            →
                          </span>
                        )}
                      </a>
                    );
                  }}
                </For>
              </div>
            ) : (
              <p class="rounded-[12px] border-[1.5px] border-dashed border-border bg-white px-5 py-[70px] text-center text-[14.5px] text-ink-soft">
                No degree programs are available right now.
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
