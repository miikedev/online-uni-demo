import { A, useLocation } from "@solidjs/router";
import { createSignal } from "solid-js";

const navs = [
  { name: "Home", url: "/" },
  { name: "Academic", url: "/academic" },
  { name: "Admission", url: "/admission" },
  { name: "News & Events", url: "/news-events" },
  { name: "E-Library", url: "/e-library" },
  { name: "Research", url: "/research" },
  { name: "About", url: "/about" },
  { name: "Collaboration", url: "/collaboration" },
];

export default function Nav() {
  const location = useLocation();
  const [open, setOpen] = createSignal(false);
  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <nav class="sticky top-0 z-50 border-b border-white/10 bg-blue-darker">
      <div class="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 px-8 py-[14px]">
        <A href="/" class="flex items-center gap-3">
          <img src="/logo.png" alt="mnou logo" class="h-[38px] w-[38px]" />
          <div class="flex flex-col leading-[1.15]">
            <span class="text-[15px] font-extrabold tracking-[0.01em] text-white">MNOU</span>
            <span class="font-burmese text-[11px] font-medium text-sky-mist">
              မြန်မာနွေဦးတက္ကသိုလ်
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
                    ? "border-blue text-white"
                    : "border-transparent text-ice hover:text-white"
                }`}
              >
                {item.name}
              </A>
            </li>
          ))}
          <li>
            <a
              href="#"
              class="whitespace-nowrap rounded-lg border border-white/35 px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              Moodle
            </a>
          </li>
          <li>
            <A
              href="/admission"
              class="whitespace-nowrap rounded-lg bg-blue-mid px-[18px] py-[9px] text-[13px] font-bold text-white transition-colors hover:bg-[#136ba3]"
            >
              Apply Now
            </A>
          </li>
        </ul>
      </div>
    </nav>
  );
}
