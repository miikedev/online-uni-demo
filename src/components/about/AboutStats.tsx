import Reveal from "~/components/home/Reveal";
import type { AboutStat } from "~/data/about";

export default function AboutStats(props: {
  items: AboutStat[];
  cols?: 2 | 4;
  variant?: "default" | "quote";
}) {
  const cols = props.cols ?? 4;
  const quote = props.variant === "quote";
  return (
    <section class="bg-white py-10 pb-2">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal
          class={`grid gap-[18px] ${
            cols === 2 ? "grid-cols-2" : "grid-cols-4 max-[760px]:grid-cols-2"
          }`}
        >
          {props.items.map((stat) => (
            <div
              class={`rounded-[12px] border-[1.5px] border-border bg-blue-tint ${
                quote ? "px-7 py-8 text-left" : "px-5 py-[22px] text-center"
              }`}
            >
              {quote ? (
                <>
                  <div class="text-caption font-bold uppercase tracking-[0.06em] text-blue-mid">
                    {stat.label}
                  </div>
                  <div class="mt-2 text-title font-extrabold tracking-[-0.01em] text-blue">
                    {stat.num}
                  </div>
                </>
              ) : (
                <>
                  <div class="text-title-lg font-extrabold tracking-[-0.01em] text-blue">{stat.num}</div>
                  <div class="mt-1.5 text-xs font-semibold leading-[1.4] text-ink-soft">
                    {stat.label}
                  </div>
                </>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
