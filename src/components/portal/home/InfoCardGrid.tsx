import { For, Show } from "solid-js";
import Button from "~/components/ui/Button";
import { infoCards } from "~/data/admission";

export default function InfoCardGrid() {
  return (
    <div class="grid grid-cols-3 gap-6 below-1140:grid-cols-2 max-sm:grid-cols-1">
      <For each={infoCards}>
        {(card) => (
          <div class="flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-border bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-mid hover:shadow-2">
            <div class="flex h-[130px] items-center justify-center border-b-[1.5px] border-border bg-blue-tint">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-11 w-11 text-blue"
                innerHTML={card.icon}
              />
            </div>
            <div class="flex flex-1 flex-col gap-2 p-[20px_20px_24px]">
              <h3 class="text-[16px] font-bold text-blue">{card.title}</h3>
              <p class="flex-1 text-[13.5px] leading-[1.6] text-ink-soft">{card.description}</p>
              <Show when={card.href} fallback={<Button variant="outline" size="sm" class="self-start">{card.ctaLabel}</Button>}>
                <Button href={card.href} variant="outline" size="sm" class="self-start">
                  {card.ctaLabel}
                </Button>
              </Show>
            </div>
          </div>
        )}
      </For>
    </div>
  );
}
