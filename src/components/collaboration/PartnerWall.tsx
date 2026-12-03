import { Show, createResource } from "solid-js";
import PartnerGrid from "~/components/PartnerGrid";
import { collaborationPage } from "~/data/collaboration";
import { groupPartners } from "~/data/partner-categories";
import { loadPartnerCatalog } from "~/lib/partner-catalog";

export default function PartnerWall() {
  const [catalog] = createResource(() => loadPartnerCatalog());
  return (
    <Show when={!catalog.error} fallback={<div class="mx-auto max-w-[1180px] px-8 py-16 text-body text-ink-soft" role="alert">Collaboration partners are temporarily unavailable.</div>}>
      <Show when={catalog()} fallback={<div class="mx-auto max-w-[1180px] px-8 py-16 text-body text-ink-soft" role="status">Loading collaboration partners…</div>}>
        {(data) => (
          <PartnerGrid
            eyebrow={collaborationPage.eyebrow}
            heading={collaborationPage.heading}
            lede={collaborationPage.lede}
            note={collaborationPage.note}
            showHeader={false}
            groups={groupPartners(data().categories, data().partners)}
            class="pt-16 pb-24"
          />
        )}
      </Show>
    </Show>
  );
}
