import { A } from "@solidjs/router";
import type { JSX } from "solid-js";
import { Show } from "solid-js";

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "md" | "sm";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[9px] border-[1.5px] font-bold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0";

const sizeClasses: Record<ButtonSize, string> = {
  md: "px-6 py-[13px] text-[14px]",
  sm: "px-4 py-[9px] text-[13px]",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-blue text-white hover:bg-blue-dark",
  outline: "border-border bg-white text-blue hover:border-blue-mid hover:bg-blue-tint",
  ghost: "border-transparent bg-transparent text-ink-soft hover:bg-blue-tint",
};

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  class?: string;
  children?: JSX.Element;
  /** If set, renders as a link (internal route via <A>, plain <a> for
   * external/anchor/mailto hrefs) instead of a <button>. */
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (e: MouseEvent) => void;
}

/** Pill button matching the look already used in ComingSoon/ErrorPage,
 * factored into one reusable primitive for the admission portal. */
export default function Button(props: ButtonProps) {
  const classes = () =>
    [
      base,
      sizeClasses[props.size ?? "md"],
      variantClasses[props.variant ?? "primary"],
      props.fullWidth ? "w-full" : "",
      props.class ?? "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <Show
      when={props.href}
      fallback={
        <button
          type={props.type ?? "button"}
          class={classes()}
          disabled={props.disabled}
          onClick={props.onClick as JSX.EventHandler<HTMLButtonElement, MouseEvent>}
        >
          {props.children}
        </button>
      }
    >
      {(href) => {
        // Anything with a URL scheme (http(s)://, blob:, data:, mailto:) or an
        // in-page anchor bypasses the router's <A> and uses a plain <a>.
        const isExternal = /^([a-z][a-z0-9+.-]*:|#)/i.test(href());
        return isExternal ? (
          <a
            href={href()}
            target={props.target}
            rel={props.rel}
            class={classes()}
            onClick={props.onClick as JSX.EventHandler<HTMLAnchorElement, MouseEvent>}
          >
            {props.children}
          </a>
        ) : (
          <A href={href()} class={classes()} onClick={props.onClick as JSX.EventHandler<HTMLAnchorElement, MouseEvent>}>
            {props.children}
          </A>
        );
      }}
    </Show>
  );
}
