import type { JSX } from "solid-js";

export type BadgeVariant = "green" | "orange" | "red" | "blue";

const variantClasses: Record<BadgeVariant, string> = {
  green: "bg-green-bg text-green",
  orange: "bg-orange-bg text-orange",
  red: "bg-red-bg text-red",
  blue: "bg-blue-tint text-blue-mid",
};

export default function Badge(props: { variant: BadgeVariant; children: JSX.Element; class?: string }) {
  return (
    <span
      class={`inline-flex items-center gap-[6px] rounded-full px-[13px] py-[5px] text-caption font-bold before:h-[6px] before:w-[6px] before:rounded-full before:bg-current ${variantClasses[props.variant]} ${props.class ?? ""}`}
    >
      {props.children}
    </span>
  );
}
