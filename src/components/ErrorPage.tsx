import { A } from "@solidjs/router";
import ErrorIllustration from "~/components/ErrorIllustration";
import type { ErrorPageContent } from "~/data/pages";

export default function ErrorPage(props: { code: number } & ErrorPageContent) {
  return (
    <section class="bg-white py-[72px] text-ink">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid w-full grid-cols-[1.1fr_0.9fr] items-center gap-12 max-[920px]:grid-cols-1">
          <div>
            <div class="mb-5 inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-blue-mid">
              <span class="inline-block h-[1.5px] w-[26px] bg-blue-mid" />
              {props.eyebrow}
            </div>
            <div class="mb-2 bg-gradient-to-b from-blue to-blue-mid bg-clip-text text-[clamp(64px,9vw,112px)] font-extrabold leading-none tracking-[-0.02em] text-transparent">
              {props.code}
            </div>
            <h1 class="mb-4 text-[clamp(24px,3.2vw,34px)] font-extrabold leading-[1.3] tracking-[-0.01em]">
              {props.headline}
            </h1>
            <p class="max-w-[480px] text-[17px] leading-[1.8] text-ink-soft">{props.lede}</p>
            <div class="flex flex-wrap gap-3.5 pt-8">
              {props.ctas.map((cta) =>
                cta.reload ? (
                  <button
                    onClick={() => location.reload()}
                    class="inline-flex cursor-pointer items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-blue-dark px-6 py-[13px] text-[14px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-2"
                  >
                    {cta.label}
                  </button>
                ) : (
                  <A
                    href={cta.href!}
                    class={`inline-flex items-center gap-2 rounded-[9px] border-[1.5px] px-6 py-[13px] text-[14px] font-bold transition-all duration-150 hover:-translate-y-0.5 ${
                      cta.style === "primary"
                        ? "border-transparent bg-blue-dark text-white hover:shadow-2"
                        : "border-border bg-transparent text-blue-dark hover:border-blue-dark"
                    }`}
                  >
                    {cta.label}
                  </A>
                )
              )}
            </div>
          </div>
          <ErrorIllustration />
        </div>
      </div>
    </section>
  );
}
