import { For, createSignal } from "solid-js";
import type { FaqItem } from "~/data/admission";

export default function FaqAccordion(props: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = createSignal<number | null>(null);

  return (
    <div class="mx-auto mb-5 max-w-[820px]">
      <For each={props.items}>
        {(item, i) => {
          const isOpen = () => openIndex() === i();
          return (
            <div class="mb-[10px] overflow-hidden rounded-[10px] border-[1.5px] border-border">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen() ? null : i())}
                class="flex w-full items-center justify-between gap-3 bg-white px-5 py-4 text-left text-[14px] font-semibold text-ink"
              >
                <span>{item.question}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class={`h-4 w-4 shrink-0 text-blue transition-transform duration-200 ${isOpen() ? "rotate-180" : ""}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div
                class="overflow-hidden bg-[#FAFCFD] transition-[max-height] duration-200"
                style={{ "max-height": isOpen() ? "220px" : "0px" }}
              >
                <div class="px-5 pb-[18px] text-[13.5px] leading-[1.7] text-ink-soft">{item.answer}</div>
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
}
