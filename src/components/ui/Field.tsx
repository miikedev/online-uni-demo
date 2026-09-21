import type { JSX } from "solid-js";
import { Show } from "solid-js";

/** Shared control styling for <input>/<select>/<textarea>, so consumers can
 * apply it directly to whichever element they render inside <Field>. */
export const fieldControlClass =
  "w-full rounded-[8px] border-[1.5px] border-border bg-white px-[14px] py-[11px] text-[14px] text-ink transition-colors duration-150 focus:border-blue focus:outline-none focus:ring-[3px] focus:ring-blue-tint-2 disabled:cursor-default disabled:border-transparent disabled:bg-transparent disabled:px-0 disabled:py-[6px] disabled:ring-0";

/** Selects keep the browser's native affordance rather than a custom
 * arrow (avoids a brittle inline SVG data-URI in an arbitrary Tailwind value). */
export const fieldSelectClass = fieldControlClass + " disabled:appearance-none";

export interface FieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  /** Span both columns of a 2-column form-grid. */
  full?: boolean;
  children: JSX.Element;
  class?: string;
}

export default function Field(props: FieldProps) {
  return (
    <div class={`flex flex-col gap-[6px] ${props.full ? "col-span-full" : ""} ${props.class ?? ""}`}>
      <label class="text-[13px] font-semibold text-ink">
        {props.label} <Show when={props.required}>
          <span class="text-red">*</span>
        </Show>
      </label>
      {props.children}
      <Show when={props.error}>
        <div class="text-[11.5px] font-medium text-red">{props.error}</div>
      </Show>
      <Show when={props.hint && !props.error}>
        <div class="text-[11.5px] text-ink-soft">{props.hint}</div>
      </Show>
    </div>
  );
}
