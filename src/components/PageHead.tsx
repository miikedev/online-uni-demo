import { A } from "@solidjs/router";
import type { AboutCrumb } from "~/data/about";

export default function PageHead(props: {
  title: string;
  subtitle: string;
  crumbs?: AboutCrumb[];
}) {
  const trail = () => props.crumbs ?? [{ label: "Home", href: "/" }, { label: props.title }];
  return (
    <header class="bg-gradient-to-b from-blue-dark to-blue-darker pt-[52px] pb-[46px] text-white">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="mb-4 flex items-center gap-2 text-[12.5px] font-semibold text-sky-mist">
          {trail().map((crumb, i) => (
            <>
              {i > 0 && <span>/</span>}
              {crumb.href ? (
                <A href={crumb.href} class="text-sky-mist transition-colors duration-150 hover:text-white">
                  {crumb.label}
                </A>
              ) : (
                <span class="text-white">{crumb.label}</span>
              )}
            </>
          ))}
        </div>
        <h1 class="max-w-[640px] text-[clamp(26px,3.6vw,38px)] font-extrabold tracking-display">{props.title}</h1>
        <p class="mt-[14px] max-w-[560px] text-[14.5px] leading-[1.7] text-ice">{props.subtitle}</p>
      </div>
    </header>
  );
}
