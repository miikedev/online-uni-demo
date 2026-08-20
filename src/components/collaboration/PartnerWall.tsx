import { For } from "solid-js";
import Reveal from "~/components/home/Reveal";
import type { Partner } from "~/data/collaboration";

export default function PartnerWall(props: {
  eyebrow: string;
  heading: string;
  lede: string;
  note: string;
  partners: Partner[];
}) {
  return (
    <>
      <section class="pb-2 pt-16">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal class="max-w-[640px]">
            <div class="mb-[14px] text-xs font-bold uppercase tracking-[0.12em] text-blue-mid">
              {props.eyebrow}
            </div>
            <h2 class="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.015em] text-blue">
              {props.heading}
            </h2>
            <p class="mt-3 text-[14.5px] leading-[1.7] text-ink-soft">{props.lede}</p>
          </Reveal>
        </div>
      </section>

      <section class="pb-24 pt-9">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal class="mt-2 grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-[14px]">
            <For each={props.partners}>
              {(partner) => (
                <a
                  href={partner.url}
                  target={partner.external ? "_blank" : undefined}
                  rel={partner.external ? "noopener" : undefined}
                  class="flex flex-col items-center gap-3 rounded-[12px] border-[1.5px] border-border bg-white px-[14px] py-5 text-center transition-all duration-[180ms] hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
                >
                  <span class="flex h-[72px] w-full shrink-0 items-center justify-center">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      class="max-h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </span>
                  <span class="text-xs font-semibold leading-[1.4] text-ink">{partner.name}</span>
                </a>
              )}
            </For>
          </Reveal>
          <p class="mt-4 text-[12.5px] italic text-ink-soft">{props.note}</p>
        </div>
      </section>
    </>
  );
}
