import { stats } from "~/data/homepage";
import Reveal from "~/components/home/Reveal";

export default function Stats() {
  return (
    <section class="bg-blue-dark">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-4 max-[760px]:grid-cols-2">
          {stats.map((stat, i) => (
            <Reveal
              class={`border-white/10 p-[44px_24px] text-left max-[760px]:border-b last:border-r-0 max-[760px]:[&:nth-child(2)]:border-r-0 max-[760px]:[&:nth-last-child(-n+2)]:border-b-0 ${
                i < stats.length - 1 ? "border-r" : ""
              }`}
            >
              <div class="text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-[-0.02em] text-white">
                {stat.value}
              </div>
              <div class="mt-2 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-sky-mist">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
