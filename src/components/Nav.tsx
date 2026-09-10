import { A, useLocation } from "@solidjs/router";
import { createEffect, createSignal, onCleanup } from "solid-js";
import { nav } from "~/data/homepage";

const navs = nav.links;

export default function Nav() {
  const location = useLocation();
  const [open, setOpen] = createSignal(false);
  let navRef: HTMLElement | undefined;

  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  const close = () => setOpen(false);
  const toggle = () => setOpen((v) => !v);

  createEffect(() => {
    location.pathname;
    close();
  });

  createEffect(() => {
    if (!open()) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDocClick = (e: MouseEvent) => {
      if (navRef && !navRef.contains(e.target as Node)) close();
    };

    document.addEventListener("keydown", onKeydown);
    document.addEventListener("click", onDocClick);

    onCleanup(() => {
      document.removeEventListener("keydown", onKeydown);
      document.removeEventListener("click", onDocClick);
      document.body.style.overflow = prevOverflow;
    });
  });

  return (
    <nav
      ref={navRef}
      class="sticky top-0 z-[100] bg-white shadow-[0_1px_2px_rgba(7,70,110,0.08)]"
    >
      <div class="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 px-8 py-[14px] max-sm:px-5">
        <A href="/" class="flex items-center" onClick={close}>
          <img src={nav.logo} alt="mnou logo" class="h-[34px] w-auto" />
        </A>

        <button
          class="hidden cursor-pointer border-0 bg-transparent p-1 text-[22px] text-ink below-1140:block"
          aria-label={open() ? "Close menu" : "Open menu"}
          aria-expanded={open()}
          aria-controls="mobile-nav"
          onClick={toggle}
        >
          {open() ? "✕" : "☰"}
        </button>

        <ul
          id="mobile-nav"
          class={`above-1140:flex items-center gap-[30px] below-1140:absolute below-1140:top-full below-1140:left-0 below-1140:right-0 below-1140:flex-wrap below-1140:items-start below-1140:gap-4 below-1140:max-h-[calc(100dvh-60px)] below-1140:overflow-y-auto below-1140:overscroll-contain below-1140:border-b below-1140:border-border below-1140:bg-white below-1140:px-8 below-1140:py-7 below-1140:pb-7 below-1140:shadow-2 max-sm:px-5 ${
            open() ? "flex" : "hidden"
          }`}
        >
          {navs.map((item) => (
            <li>
              <A
                href={item.url}
                onClick={close}
                class={`whitespace-nowrap text-[14px] font-semibold transition-colors below-640:block below-640:w-full ${
                  isActive(item.url) ? "text-blue" : "text-ink-soft hover:text-blue"
                }`}
              >
                {item.name}
              </A>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}