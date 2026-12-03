import { For, createMemo, createUniqueId } from "solid-js";
import { Dynamic } from "solid-js/web";
import Reveal from "~/components/home/Reveal";
import type { Partner } from "~/data/partners";
import type { PartnerGroup } from "~/data/partner-categories";

export default function PartnerGrid(props: {
  eyebrow: string;
  heading: string;
  lede: string;
  note: string;
  partners?: Partner[];
  groups?: PartnerGroup<Partner>[];
  showHeader?: boolean;
  class?: string;
}) {
  const headingId = createUniqueId();
  const groups = createMemo<PartnerGroup<Partner>[]>(() =>
    (props.groups ?? [{ id: "all", heading: "", partners: props.partners ?? [] }])
      .filter(group => group.partners.length > 0),
  );

  return (
    <section class={props.class ?? "py-12"}>
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        {props.showHeader !== false && (
          <Reveal class="mb-5 max-w-[640px]">
            <div class="mb-[14px] text-xs font-bold uppercase tracking-[0.12em] text-blue-mid">
              {props.eyebrow}
            </div>
            <h2 class="text-heading-section font-extrabold tracking-[-0.015em] text-blue">
              {props.heading}
            </h2>
            <p class="mt-3 text-body leading-[1.7] text-ink-soft">{props.lede}</p>
          </Reveal>
        )}

        <For each={groups()} fallback={<p class="text-body text-ink-soft">No collaboration partners are available yet.</p>}>
          {(group, gi) => (
          <div role={group.heading ? "region" : undefined} aria-labelledby={group.heading ? `${headingId}-${group.id}` : undefined}>
            {group.heading && (
              <div class={gi() > 0 ? "mt-12" : ""}>
                <div class="flex flex-wrap items-baseline gap-3">
                  <Dynamic
                    component={props.showHeader === false ? "h2" : "h3"}
                    id={`${headingId}-${group.id}`}
                    class="text-title-sm font-extrabold text-blue"
                  >
                    {group.heading}
                  </Dynamic>
                  {/* <span class="text-label font-semibold text-blue-mid">
                    {group.partners.length} {group.partners.length === 1 ? "partner" : "partners"}
                  </span> */}
                </div>
                {group.description && <p class="mt-2 max-w-[640px] text-body leading-body text-ink-soft">{group.description}</p>}
              </div>
            )}
            <div
              class={`grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-[14px] ${
                group.heading ? "mt-[8px]" : "mt-9"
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
                          class={`text-body font-extrabold tracking-[0.02em] ${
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
          )}
        </For>

        {/* {props.note && (
          <Reveal>
            <p class="mt-4 text-caption italic leading-[1.6] text-ink-soft">{props.note}</p>
          </Reveal>
        )} */}
      </div>
    </section>
  );
}
