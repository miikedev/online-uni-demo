import { history } from "~/data/homepage";
import Eyebrow from "~/components/home/Eyebrow";
import Reveal from "~/components/home/Reveal";

export default function HistorySection() {
  return (
    <section class="bg-blue-tint py-24">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="mb-14 max-w-[640px]">
          <Eyebrow>{history.eyebrow}</Eyebrow>
          <h2 class="text-[clamp(24px,3vw,32px)] font-extrabold leading-[1.2] tracking-[-0.015em] text-blue">
            {history.heading}
          </h2>
        </Reveal>

        <div class="relative max-w-[820px]">
          <div class="absolute bottom-[6px] top-[6px] left-[74px] w-[2px] bg-border max-[640px]:left-[14px]" />
          {history.timeline.map((item) => (
            <Reveal class="relative grid grid-cols-[60px_1fr] gap-7 pb-[38px] last:pb-0 max-[640px]:grid-cols-[0_1fr] max-[640px]:gap-8">
              <div class="pt-[2px] text-right text-[12.5px] font-bold text-blue-mid max-[640px]:hidden">
                {item.date}
              </div>
              <div class="absolute top-1 left-[74px] h-3 w-3 -translate-x-1/2 rounded-full border-[3px] border-blue-tint bg-blue shadow-[0_0_0_2px_var(--color-border)] max-[640px]:left-[14px]" />
              <div class="rounded-xl border-[1.5px] border-border bg-white p-[18px_22px] shadow-1">
                <div class="mb-[6px] hidden text-[12px] font-bold text-blue-mid max-[640px]:block">
                  {item.mobileDate ?? item.date}
                </div>
                <h4 class="mb-[6px] text-[15px] font-bold text-blue">{item.title}</h4>
                <p class="text-[13.5px] leading-[1.65] text-ink-soft">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
