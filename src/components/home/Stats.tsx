import { stats } from "~/data/homepage";
import Reveal from "~/components/home/Reveal";

export default function Stats() {
  return (
    <section class="bg-white py-12 max-sm:py-7">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <div class="grid grid-cols-4 gap-5 max-[760px]:grid-cols-2">
          {stats.map((stat) => (
            <Reveal class="rounded-xl border border-[rgba(185,206,218,0.5)] bg-white p-[36px_24px] text-left shadow-1 transition-all duration-[180ms] hover:-translate-y-[3px] hover:shadow-2">
              <div class="text-[clamp(28px,3.4vw,40px)] font-extrabold tracking-[-0.02em] text-blue-darker">
                {stat.value}
              </div>
              <div class="mt-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-blue-mid">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}