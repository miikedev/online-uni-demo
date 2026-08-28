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
    <nav ref={navRef} class="sticky top-0 z-50 border-b border-white/10 bg-blue-darker">
      <div class="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 px-8 py-[14px] max-sm:px-5">
        <A href="/" class="flex items-center gap-3" onClick={close}>
          <img src={nav.logo} alt="mnou logo" width={40} />
          <div class="flex flex-col leading-[1.15] gap-1">
            <span class="text-[15px] font-extrabold tracking-[0.01em] text-white">{nav.brandName}</span>
            <span class="font-burmese text-[11px] font-medium text-sky-mist">
              {nav.brandBurmese}
            </span>
          </div>
        </A>

        <button
          class="hidden cursor-pointer border-0 bg-transparent p-1 text-[22px] text-white max-[1140px]:block"
          aria-label={open() ? "Close menu" : "Open menu"}
          aria-expanded={open()}
          aria-controls="mobile-nav"
          onClick={toggle}
        >
          {open() ? "✕" : "☰"}
        </button>

        <ul
          id="mobile-nav"
          class={`min-[1140px]:flex items-center gap-[18px] max-[1140px]:absolute max-[1140px]:top-full max-[1140px]:left-0 max-[1140px]:right-0 max-[1140px]:flex-wrap max-[1140px]:items-start max-[1140px]:gap-x-4 max-[1140px]:gap-y-3 max-[640px]:gap-y-2.5 max-[1140px]:max-h-[calc(100dvh-60px)] max-[1140px]:overflow-y-auto max-[1140px]:overscroll-contain max-[1140px]:border-b max-[1140px]:border-white/10 max-[1140px]:bg-blue-darker max-[1140px]:px-8 max-[1140px]:py-2 max-[1140px]:pb-4 max-[640px]:pb-3 max-sm:px-5 ${
            open() ? "flex" : "hidden"
          }`}
        >
          {navs.map((item) => (
            <li>
              <A
                href={item.url}
                onClick={close}
                class={`whitespace-nowrap border-b-2 text-[13.5px] font-semibold transition-colors max-[640px]:block max-[640px]:w-full ${
                  isActive(item.url)
                    ? "text-white"
                    : "border-transparent text-ice hover:text-white"
                }`}
              >
                {item.name}
              </A>
            </li>
          ))}
          <li class="max-[1140px]:w-[calc(50%-8px)]">
            <a
              href={nav.ctaOutline.url}
              onClick={close}
              class="whitespace-nowrap rounded-lg border border-white/35 px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10 max-[1140px]:block max-[1140px]:w-full max-[1140px]:text-center"
            >
              {nav.ctaOutline.label}
            </a>
          </li>
          <li class="max-[1140px]:w-[calc(50%-8px)]">
            <A
              href={nav.ctaPrimary.url}
              onClick={close}
              class="whitespace-nowrap rounded-lg bg-blue-mid px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:bg-[#136ba3] max-[1140px]:block max-[1140px]:w-full max-[1140px]:text-center"
            >
              {nav.ctaPrimary.label}
            </A>
          </li>
        </ul>
      </div>
    </nav>
  );
}