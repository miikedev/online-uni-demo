import { For, createSignal } from "solid-js";

interface ToastItem {
  id: number;
  message: string;
  variant: "success" | "error";
}

// Module-level signal: a single toast queue shared across the whole portal,
// mirroring the prototype's global toast() function + #toast-wrap div.
// Mount <ToastHost/> once (in PortalLayout) and call showToast() from anywhere.
const [toasts, setToasts] = createSignal<ToastItem[]>([]);
let nextId = 0;

export function showToast(message: string, variant: "success" | "error" = "success") {
  const id = nextId++;
  setToasts((list) => [...list, { id, message, variant }]);
  setTimeout(() => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, 3200);
}

export default function ToastHost() {
  return (
    <div class="fixed top-6 right-6 z-[200] flex flex-col gap-[10px] max-sm:left-4 max-sm:right-4 max-sm:top-4">
      <For each={toasts()}>
        {(t) => (
          <div
            class={`min-w-[260px] rounded-[8px] border-[1.5px] border-border border-l-4 bg-white px-[18px] py-[14px] text-[13px] font-semibold text-ink shadow-2 max-sm:min-w-0 ${
              t.variant === "error" ? "border-l-red" : "border-l-green"
            }`}
          >
            {t.message}
          </div>
        )}
      </For>
    </div>
  );
}
