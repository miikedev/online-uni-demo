import type { JSX } from "solid-js";
import { Show } from "solid-js";

export function ReviewRow(props: { label: string; value: string | undefined }) {
  return (
    <div class="flex justify-between gap-6 py-[5px] text-[13px] max-sm:flex-col max-sm:gap-[2px]">
      <span class="shrink-0 text-ink-soft">{props.label}</span>
      <Show
        when={props.value}
        fallback={<span class="text-right font-medium italic text-ink-soft max-sm:text-left">Not provided</span>}
      >
        <span class="text-right font-semibold break-words text-ink max-sm:text-left">{props.value}</span>
      </Show>
    </div>
  );
}

export function ReviewGroup(props: { title: string; onEdit?: () => void; children: JSX.Element }) {
  return (
    <div class="mb-4 rounded-[10px] border-[1.5px] border-border p-[20px_22px]">
      <h4 class="mb-3 flex items-center justify-between gap-3 border-b border-blue-tint-2 pb-2 text-[13.5px] font-bold text-blue">
        <span>{props.title}</span>
        <Show when={props.onEdit}>
          <button type="button" onClick={props.onEdit} class="cursor-pointer text-[12px] font-semibold text-blue-mid hover:underline">
            Edit
          </button>
        </Show>
      </h4>
      {props.children}
    </div>
  );
}
