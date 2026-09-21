import { For } from "solid-js";
import { processSteps } from "~/data/admission";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-[22px] w-[22px] text-blue opacity-60">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export default function AdmissionProcessDiagram() {
  return (
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-start justify-center gap-0 overflow-x-auto pb-1 below-1140:flex-wrap">
      <For each={processSteps}>
        {(step, i) => (
          <>
            <div class="flex w-[150px] min-w-[120px] shrink-0 flex-col items-center p-[10px] text-center below-1140:w-[44%] below-1140:min-w-0 max-sm:w-full">
              <div class="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-blue bg-blue-tint text-[19px] font-extrabold text-blue">
                {step.step}
              </div>
              <h4 class="mb-1 text-[13.5px] font-bold text-ink">{step.title}</h4>
              <p class="text-[12px] leading-[1.5] text-ink-soft">{step.description}</p>
            </div>
            {i() < processSteps.length - 1 && (
              <div class="mt-[10px] flex h-14 w-8 shrink-0 items-center justify-center below-1140:hidden">
                <ArrowIcon />
              </div>
            )}
          </>
        )}
      </For>
    </div>
  );
}
