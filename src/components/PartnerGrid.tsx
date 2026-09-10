import { For } from "solid-js";
import Reveal from "~/components/home/Reveal";
import type { Partner } from "~/data/partners";

export interface PartnerGroupDef {
  label: string;
  partners: Partner[];
}

export default function PartnerGrid(props: {
  eyebrow: string;
  heading: string;
  lede: string;
  note: string;
  partners?: Partner[];
  groups?: PartnerGroupDef[];
  showHeader?: boolean;
  class?: string;
}) {
  const groups: PartnerGroupDef[] =
    props.groups ?? [{ label: "", partners: props.partners ?? [] }];

  return (
    <section class={props.class ?? "py-12"}>
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        {props.showHeader !== false && (
          <Reveal class="mb-5 max-w-[640px]">
            <div class="mb-[14px] text-xs font-bold uppercase tracking-[0.12em] text-blue-mid">
              {props.eyebrow}
            </div>
            <h2 class="text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.015em] text-blue">
              {props.heading}
            </h2>
            <p class="mt-3 text-[14px] leading-[1.7] text-ink-soft">{props.lede}</p>
          </Reveal>
        )}

        {groups.map((group, gi) => (
          <div>
            {group.label && (
              <h3
                class={`${
                  gi > 0 ? "mt-12 " : ""
                }text-[14px] font-extrabold uppercase tracking-[0.04em] text-blue-mid`}
              >
                {group.label}
              </h3>
            )}
            <div
              class={`grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-[14px] ${
                group.label ? "mt-[8px]" : "mt-9"
              }`}
            >
              <For each={group.partners}>
                {(partner, i) => (
                  <a
                    href={partner.url}
                    target={partner.external ? "_blank" : undefined}
                    rel={partner.external ? "noopener" : undefined}
                    class="flex flex-col items-center gap-3 rounded-xl border-[1.5px] border-border bg-white px-[14px] py-5 text-center transition-all duration-[180ms] hover:-translate-y-[3px] hover:border-blue-tint-2 hover:shadow-2"
                  >
                    <span class="flex h-[56px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[14px]">
                      {partner.image ? (
                        <img
                          src={partner.image}
                          alt={partner.name}
                          loading="lazy"
                          class="max-h-[56px] max-w-[130px] object-contain"
                        />
                      ) : (
                        <span
                          class={`text-[14px] font-extrabold tracking-[0.02em] ${
                            ["text-blue", "text-blue-mid", "text-blue-dark", "text-blue-darker"][
                              i() % 4
                            ]
                          }`}
                        >
                          {partner.acronym}
                        </span>
                      )}
                    </span>
                    <span class="text-xs font-semibold leading-[1.4] text-ink">
                      {partner.name}
                    </span>
                  </a>
                )}
              </For>
            </div>
          </div>
        ))}

        {/* {props.note && (
          <Reveal>
            <p class="mt-4 text-[12px] italic leading-[1.6] text-ink-soft">{props.note}</p>
          </Reveal>
        )} */}
      </div>
    </section>
  );
}