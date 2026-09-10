import { A } from "@solidjs/router";
import { footer } from "~/data/homepage";

const columns = footer.columns;
const socials = footer.socials;

export default function Footer() {
  return (
    <footer class="bg-white pt-[76px] text-ink-soft">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 border-b border-[rgba(185,206,218,0.4)] pb-14 max-[920px]:grid-cols-2 max-[520px]:grid-cols-1">
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2.5">
              <img src={footer.brand.logo} alt="MNOU logo" class="h-[32px] w-auto" />
              <span class="text-[16px] font-extrabold text-ink">{footer.brand.name}</span>
            </div>
            <p class="max-w-[260px] text-[14px] leading-[1.7] text-ink-soft">
              {footer.brand.description}
            </p>
          </div>

          {columns.map((col) => (
            <div>
              <h5 class="mb-4 text-[12px] font-bold uppercase tracking-[0.06em] text-ink">{col.title}</h5>
              <ul class="space-y-[11px]">
                {col.links.map((link) => (
                  <li>
                    {link.url.startsWith("#") ? (
                      <a
                        href={link.url}
                        class="text-[14px] text-ink-soft transition-colors duration-150 hover:text-blue"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <A
                        href={link.url}
                        class="text-[14px] text-ink-soft transition-colors duration-150 hover:text-blue"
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
          <p class="text-xs text-ink-soft">{footer.copyright}</p>
          <div class="flex gap-[14px]">
            {socials.map((social) => (
              <a
                href={social.href}
                target={social.target}
                rel={social.rel}
                aria-label={social.label}
                class="group flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white transition-colors duration-150 hover:bg-blue-mid"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4 text-blue transition-colors duration-150 group-hover:text-white">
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