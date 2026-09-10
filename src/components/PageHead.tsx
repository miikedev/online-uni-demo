import { A } from "@solidjs/router";
import type { AboutCrumb } from "~/data/about";

export default function PageHead(props: {
  title: string;
  subtitle: string;
  crumbs?: AboutCrumb[];
}) {
  const trail = () => props.crumbs ?? [{ label: "Home", href: "/" }, { label: props.title }];
  return (
    <header class="bg-white pt-[38px] pb-[32px] text-ink">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="mb-4 flex items-center gap-2 text-[12px] font-semibold text-blue-mid">
          {trail().map((crumb, i) => (
            <>
              {i > 0 && <span>/</span>}
              {crumb.href ? (
                <A href={crumb.href} class="text-blue-mid transition-colors duration-150 hover:text-blue">
                  {crumb.label}
                </A>
              ) : (
                <span class="text-ink">{crumb.label}</span>
              )}
            </>
          ))}
        </div>
        <h1 class="max-w-[640px] text-[clamp(26px,3.6vw,38px)] font-extrabold tracking-display text-blue-darker">{props.title}</h1>
        <p class="mt-[14px] max-w-[560px] text-[14px] leading-[1.7] text-ink-soft">{props.subtitle}</p>
      </div>
    </header>
  );
}