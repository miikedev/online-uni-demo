import { A } from "@solidjs/router";
import { admission } from "~/data/homepage";
import Eyebrow from "~/components/home/Eyebrow";
import Reveal from "~/components/home/Reveal";

export default function AdmissionSection() {
  return (
    <section id="admission" class="bg-white py-12 max-sm:py-7">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-[0.9fr_1.1fr] items-center gap-14 max-[860px]:grid-cols-1">
          <Reveal>
            <Eyebrow>{admission.eyebrow}</Eyebrow>
            <h2 class="mb-4 text-[clamp(24px,3vw,32px)] font-extrabold leading-[1.2] tracking-[-0.015em] text-blue">
              {admission.heading}
            </h2>
            <p class="max-w-[440px] text-[16px] leading-[1.75] text-ink-soft">{admission.lede}</p>
            <div class="mt-7">
              <A
                href={admission.cta.href}
                class="inline-flex items-center gap-2 rounded-[9px] border-[1.5px] border-transparent bg-blue px-6 py-[13px] text-[14px] font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-mid"
              >
                {admission.cta.label}
              </A>
            </div>
          </Reveal>

          <Reveal class="rounded-[16px] border-[1.5px] border-blue-tint-2 bg-white p-8">
            {admission.eligibility.map((item, i) => (
              <div
                class={`flex gap-[14px] py-[14px] ${i < admission.eligibility.length - 1 ? "border-b border-blue-tint-2" : ""}`}
              >
                <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue text-[12px] font-bold text-white">
                  {i + 1}
                </div>
                <p class="pt-[3px] text-[14px] leading-[1.6] text-ink">{item}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
