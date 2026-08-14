import Reveal from "~/components/home/Reveal";
import type { AboutTimelineItem } from "~/data/about";

export default function AboutTimeline(props: { title: string; items: AboutTimelineItem[] }) {
  return (
    <section class="bg-white pt-[72px] pb-24">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="mb-10">
          <h2 class="text-[clamp(22px,2.8vw,28px)] font-extrabold tracking-[-0.015em] text-blue">
            {props.title}
          </h2>
        </Reveal>
        <div class="relative max-w-[760px] pl-9">
          <div class="pointer-events-none absolute left-[6px] top-0 h-full w-[2px] -translate-x-1/2 bg-border" />
          {props.items.map((item) => (
            <Reveal class="relative pb-10 last:pb-0">
              <span class="absolute top-[3px] left-[-30px] h-[14px] w-[14px] -translate-x-1/2 rounded-full border-[3px] border-white bg-blue-mid shadow-[0_0_0_2px_var(--color-blue-mid)]" />
              <div class="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-blue-mid">
                {item.date}
              </div>
              <h3 class="mb-2 text-[16.5px] font-extrabold leading-[1.4] text-blue">{item.heading}</h3>
              <p class="text-sm leading-[1.75] text-ink-soft">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
