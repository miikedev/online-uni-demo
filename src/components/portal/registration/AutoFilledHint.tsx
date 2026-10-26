import { Show } from "solid-js";

/** Shown above a form that was seeded from the student's completed Google
 * onboarding profile, so pre-filled values don't look like they came out of
 * nowhere. */
export default function AutoFilledHint(props: { visible: boolean }) {
  return (
    <Show when={props.visible}>
      <div class="mb-4 rounded-[8px] bg-blue-tint px-[14px] py-[10px] text-[11.5px] text-ink-soft">
        Auto-filled from your profile — feel free to update any field.
      </div>
    </Show>
  );
}
