import type { JSX } from "solid-js";
import { Show } from "solid-js";

export interface AuthCardProps {
  /** Panel max-width in px — 440 for simple forms, wider for multi-field screens. */
  maxWidth?: number;
  /** "plain" = white banner with the crest (Login/Forgot Password). "blue" =
   * solid blue banner, no crest (Privacy/Member Registration/Onboarding). */
  variant?: "plain" | "blue";
  title: string;
  subtitle?: string;
  children: JSX.Element;
}

/** Shared full-screen auth wrapper + banner/card, used by every pre-login
 * screen (Login, Forgot Password, Privacy Agreement, Member Registration,
 * Google Onboarding) so the banner markup isn't duplicated five times. */
export default function AuthCard(props: AuthCardProps) {
  const isPlain = () => (props.variant ?? "blue") === "plain";
  return (
    <div class="flex min-h-screen items-center justify-center bg-blue-tint p-6">
      <div
        class="w-full overflow-hidden rounded-[10px] border-[1.5px] border-border bg-white shadow-2"
        style={{ "max-width": `${props.maxWidth ?? 440}px` }}
      >
        <div class={`px-8 py-[30px] text-center ${isPlain() ? "" : "bg-blue"}`}>
          <Show when={isPlain()}>
            <img src="/mnou-original-logo-new.svg" alt="MNOU logo" class="mx-auto mb-3 h-[52px] w-[52px] object-contain" />
          </Show>
          <h1 class={`text-[19px] font-extrabold ${isPlain() ? "text-blue" : "text-white"}`}>{props.title}</h1>
          <Show when={props.subtitle}>
            <p class={`mt-1 text-[12.5px] ${isPlain() ? "text-ink-soft" : "text-blue-tint-2"}`}>{props.subtitle}</p>
          </Show>
        </div>
        <div class="flex flex-col gap-[18px] px-8 pt-8 pb-[34px] max-sm:px-[22px] max-sm:pt-[26px] max-sm:pb-7">
          {props.children}
        </div>
      </div>
    </div>
  );
}
