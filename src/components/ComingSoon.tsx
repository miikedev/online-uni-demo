import { A } from "@solidjs/router";

export default function ComingSoon(props: {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const ctaLabel = props.ctaLabel;
  const ctaHref = props.ctaHref;
  return (
    <section class="bg-white pt-24 pb-[108px]">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="mx-auto max-w-[620px] text-center">
          <div class="mx-auto mb-[26px] flex h-16 w-16 items-center justify-center rounded-2xl border-[1.5px] border-border bg-white shadow-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              class="h-[30px] w-[30px] text-blue"
            >
              <path d="M12 8v4l3 3M12 22a10 10 0 100-20 10 10 0 000 20z" />
            </svg>
          </div>
          <div class="mb-[14px] text-[12px] font-bold uppercase tracking-[0.08em] text-blue-mid">
            {props.eyebrow}
          </div>
          <h2 class="mb-4 text-[clamp(24px,3.2vw,32px)] font-extrabold tracking-[-0.015em] text-blue">
            {props.title}
          </h2>
          <p class="mx-auto mb-[34px] max-w-[480px] text-[15px] leading-[1.8] text-ink-soft">
            {props.description}
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            {ctaLabel ? (
              <A
                href={ctaHref ?? "/"}
                class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-blue px-6 py-[13px] text-[13.5px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-mid"
              >
                {ctaLabel}
              </A>
            ) : (
              <>
                <A
                  href="/"
                  class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-blue px-6 py-[13px] text-[13.5px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-mid"
                >
                  Back to Home
                </A>
                <A
                  href="/academic"
                  class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-border bg-white px-6 py-[13px] text-[13.5px] font-bold text-blue transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-mid"
                >
                  Explore Academics
                </A>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
