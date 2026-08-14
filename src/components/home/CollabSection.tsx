import { collab, type PartnerColor } from "~/data/homepage";
import Eyebrow from "~/components/home/Eyebrow";
import Reveal from "~/components/home/Reveal";

const partnerBg: Record<PartnerColor, string> = {
  blue: "bg-blue",
  "blue-mid": "bg-blue-mid",
  "blue-dark": "bg-blue-dark",
  "blue-darker": "bg-blue-darker",
};

export default function CollabSection() {
  return (
    <section class="bg-blue-tint py-24">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="mb-5 max-w-[640px]">
          <Eyebrow>{collab.eyebrow}</Eyebrow>
          <h2 class="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.015em] text-blue">
            {collab.heading}
          </h2>
          <p class="mt-3 text-[14.5px] leading-[1.7] text-ink-soft">{collab.lede}</p>
        </Reveal>

        <Reveal class="mt-9 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-[14px]">
          {collab.partners.map((partner) => (
            <a
              href={partner.url}
              target="_blank"
              rel="noopener"
              class="flex flex-col items-center gap-3 rounded-xl border-[1.5px] border-border bg-white p-[20px_14px] text-center transition-all duration-150 hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
            >
              <div
                class={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] text-[14px] font-extrabold tracking-[0.02em] text-white ${partnerBg[partner.color]}`}
              >
                {partner.mark}
              </div>
              <span class="text-[12px] font-semibold leading-[1.4] text-ink">{partner.name}</span>
            </a>
          ))}
        </Reveal>

        <Reveal class="mt-4 text-[12.5px] italic text-ink-soft">{collab.note}</Reveal>
      </div>
    </section>
  );
}
