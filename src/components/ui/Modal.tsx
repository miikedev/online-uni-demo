import type { JSX } from "solid-js";
import { Show, createEffect, onCleanup } from "solid-js";
import { Portal } from "solid-js/web";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: JSX.Element;
  /** Wider panel for content-heavy modals (e.g. file preview). */
  wide?: boolean;
}

/** Generic overlay + panel. Closes on Escape or backdrop click. Rendered via
 * <Portal> so it always sits above the portal shell regardless of where it's
 * mounted in the component tree. */
export default function Modal(props: ModalProps) {
  createEffect(() => {
    if (!props.open) return;

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") props.onClose();
    };
    document.addEventListener("keydown", onKeydown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    onCleanup(() => {
      document.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = prevOverflow;
    });
  });

  return (
    <Show when={props.open}>
      <Portal>
        <div
          class="fixed inset-0 z-[150] flex items-center justify-center bg-[rgba(7,20,30,0.45)] p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) props.onClose();
          }}
        >
          <div
            class={`w-full rounded-[10px] border-[1.5px] border-border bg-white p-7 pb-6 shadow-2 ${
              props.wide ? "max-h-[92vh] max-w-[860px] overflow-auto" : "max-w-[420px]"
            }`}
          >
            {props.children}
          </div>
        </div>
      </Portal>
    </Show>
  );
}
