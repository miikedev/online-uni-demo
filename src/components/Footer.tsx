import { A } from "@solidjs/router";

const columns = [
  {
    title: "About Us",
    links: [
      { label: "History", url: "#" },
      { label: "Slogan", url: "#" },
      { label: "Chancellor's Message", url: "#" },
      { label: "Leadership & Governance", url: "#" },
      { label: "Diversity & Inclusion", url: "#" },
    ],
  },
  {
    title: "Admission",
    links: [
      { label: "Academic Calendar", url: "/admission" },
      { label: "Admission Rules", url: "/admission" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Faculty & School", url: "/academic" },
      { label: "E-Library", url: "/e-library" },
      { label: "Degree Program", url: "#" },
      { label: "Quality Assurance", url: "#" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Key Areas", url: "#" },
      { label: "Research Centers", url: "#" },
      { label: "Collaboration", url: "/collaboration" },
    ],
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/mnou2022",
    target: "_blank",
    rel: "noopener",
    d: "M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z",
  },
  {
    label: "X",
    href: "#",
    target: undefined,
    rel: undefined,
    d: "M18.9 2H22l-7.6 8.6L23 22h-6.6l-5.2-6.6L5.2 22H2l8.1-9.2L1.5 2h6.8l4.7 6.1L18.9 2z",
  },
  {
    label: "Telegram",
    href: "#",
    target: undefined,
    rel: undefined,
    d: "M22 3L2.5 10.7c-1.2.5-1.2 1.2-.2 1.5l4.9 1.5 1.9 5.9c.2.6.4.8.9.8.4 0 .6-.2.8-.4l2.5-2.4 4.9 3.6c.9.5 1.5.2 1.7-.8L22 3z",
  },
];

export default function Footer() {
  return (
    <footer class="bg-blue-darker pt-[76px] text-ice">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 border-b border-white/10 pb-14 max-[920px]:grid-cols-2 max-[520px]:grid-cols-1">
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2.5">
              <img src="/mnou-original-logo.png" alt="MNOU logo" width={40} />
              <span class="text-[15px] font-extrabold text-white">MNOU</span>
            </div>
            <p class="max-w-[260px] text-[13px] leading-[1.7] text-sky-mist-2">
              Public Comprehensive Online University, providing academic programs to students who have lost their
              educational rights.
            </p>
          </div>

          {columns.map((col) => (
            <div>
              <h5 class="mb-4 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">{col.title}</h5>
              <ul class="space-y-[11px]">
                {col.links.map((link) => (
                  <li>
                    {link.url.startsWith("#") ? (
                      <a
                        href={link.url}
                        class="text-[13.5px] text-ice-2 transition-colors duration-150 hover:text-white"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <A
                        href={link.url}
                        class="text-[13.5px] text-ice-2 transition-colors duration-150 hover:text-white"
                      >
                        {link.label}
                      </A>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 py-[22px]">
          <p class="text-xs text-sky-mist-2">© 2024 MNOU. All rights reserved</p>
          <div class="flex gap-3.5">
            {socials.map((social) => (
              <a
                href={social.href}
                target={social.target}
                rel={social.rel}
                aria-label={social.label}
                class="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/[0.06] transition-colors duration-150 hover:bg-blue-mid"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4 text-white">
                  <path d={social.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
