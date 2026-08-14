import { A, useLocation } from "@solidjs/router";
import { createSignal } from "solid-js";
import { nav } from "~/data/homepage";

const navs = nav.links;

export default function Nav() {
  const location = useLocation();
  const [open, setOpen] = createSignal(false);
  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <nav class="sticky top-0 z-50 border-b border-white/10 bg-blue-darker">
      <div class="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 px-8 py-[14px]">
        <A href="/" class="flex items-center gap-3">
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
          aria-label="Toggle menu"
          onClick={() => setOpen(!open())}
        >
          ☰
        </button>

        <ul
          class={`min-[1140px]:flex items-center gap-[18px] max-[1140px]:absolute max-[1140px]:top-full max-[1140px]:left-0 max-[1140px]:right-0 max-[1140px]:flex-col max-[1140px]:items-start max-[1140px]:gap-4 max-[1140px]:border-b max-[1140px]:border-white/10 max-[1140px]:bg-blue-darker max-[1140px]:px-8 max-[1140px]:py-2 max-[1140px]:pb-5 ${
            open() ? "flex" : "hidden"
          }`}
        >
          {navs.map((item) => (
            <li>
              <A
                href={item.url}
                class={`whitespace-nowrap border-b-2 text-[13.5px] font-semibold transition-colors ${
                  isActive(item.url)
                    ? "text-white"
                    : "border-transparent text-ice hover:text-white"
                }`}
              >
                {item.name}
              </A>
            </li>
          ))}
          <li>
            <a
              href={nav.ctaOutline.url}
              class="whitespace-nowrap rounded-lg border border-white/35 px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              {nav.ctaOutline.label}
            </a>
          </li>
          <li>
            <A
              href={nav.ctaPrimary.url}
              class="whitespace-nowrap rounded-lg bg-blue-mid px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:bg-[#136ba3]"
            >
              {nav.ctaPrimary.label}
            </A>
          </li>
        </ul>
      </div>
    </nav>
  );
}
