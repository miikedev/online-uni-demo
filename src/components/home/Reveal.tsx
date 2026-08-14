import { createEffect, createSignal, splitProps, type JSX } from "solid-js";

export default function Reveal(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const [revealed, setRevealed] = createSignal(false);
  const [local, rest] = splitProps(props, ["class", "children"]);
  let el: HTMLDivElement | undefined;

  createEffect(() => {
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRevealed(true);
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  });

  return (
    <div
      {...rest}
      ref={el}
      class={`transition-[opacity,transform] duration-700 ease-out ${
        revealed() ? "translate-y-0 opacity-100" : "translate-y-[18px] opacity-0"
      } ${local.class ?? ""}`}
    >
      {local.children}
    </div>
  );
}
