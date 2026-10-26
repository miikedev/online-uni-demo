import { For } from "solid-js";

export interface StepperProps {
  labels: readonly string[];
  /** 1-indexed current step. */
  current: number;
  class?: string;
}

/** Generic step indicator shared by the 7-step registration wizard and the
 *  4-step Google onboarding wizard. */
export default function Stepper(props: StepperProps) {
  return (
    <div class={`mb-10 flex max-w-[920px] items-start justify-between ${props.class ?? ""}`}>
      <For each={props.labels}>
        {(label, i) => {
          const n = i() + 1;
          const done = () => n < props.current;
          const active = () => n === props.current;
          const isLast = i() === props.labels.length - 1;
          return (
            <div class="relative flex flex-1 flex-col items-center text-center">
              {!isLast && (
                <div
                  class={`absolute top-[17px] z-0 h-[2px] ${done() ? "bg-green" : "bg-border"}`}
                  style={{ left: "calc(50% + 22px)", right: "calc(-50% + 22px)" }}
                />
              )}
              <div
                class={`relative z-[1] mb-2 flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 text-[13px] font-bold ${
                  done()
                    ? "border-green bg-green text-white"
                    : active()
                      ? "border-blue bg-blue text-white"
                      : "border-border bg-white text-ink-soft"
                }`}
              >
                {done() ? "✓" : n}
              </div>
              <div class={`max-w-[100px] text-[11.5px] font-semibold ${active() ? "text-blue" : "text-ink-soft"}`}>
                {label}
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
}
