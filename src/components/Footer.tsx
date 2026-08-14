import { A } from "@solidjs/router";
import { footer } from "~/data/homepage";

const columns = footer.columns;
const socials = footer.socials;

export default function Footer() {
  return (
    <footer class="bg-blue-darker pt-[76px] text-ice">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 border-b border-white/10 pb-14 max-[920px]:grid-cols-2 max-[520px]:grid-cols-1">
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2.5">
              <img src={footer.brand.logo} alt="MNOU logo" width={40} />
              <span class="text-[15px] font-extrabold text-white">{footer.brand.name}</span>
            </div>
            <p class="max-w-[260px] text-[13px] leading-[1.7] text-sky-mist-2">
              {footer.brand.description}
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
          <p class="text-xs text-sky-mist-2">{footer.copyright}</p>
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
                  {social.paths.map((d) => (
                    <path d={d} />
                  ))}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
