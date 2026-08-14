import Reveal from "~/components/home/Reveal";
import type { AboutFacultyItem } from "~/data/about";

export default function AboutFaculty(props: { items: AboutFacultyItem[] }) {
  return (
    <section class="bg-blue-tint pb-24">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="grid grid-cols-3 gap-[18px] max-[920px]:grid-cols-2 max-[620px]:grid-cols-1">
          {props.items.map((item) => (
            <div class="rounded-[12px] border-[1.5px] border-border bg-white p-6 shadow-1 transition-all duration-[180ms] hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2">
              <div class="mb-[18px] flex items-start justify-between gap-3">
                <div class="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-blue-tint">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="h-[22px] w-[22px] text-blue"
                    innerHTML={item.icon}
                  />
                </div>
              </div>
              <h4 class="mb-1.5 text-[15px] font-bold leading-[1.4] text-blue">{item.name}</h4>
              <p class="text-[13px] leading-[1.6] text-ink-soft">{item.description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
