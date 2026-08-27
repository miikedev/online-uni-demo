import PartnerGrid from "~/components/PartnerGrid";
import { collaborationPage } from "~/data/collaboration";
import { partners } from "~/data/partners";

export default function PartnerWall() {
  return (
    <PartnerGrid
      eyebrow={collaborationPage.eyebrow}
      heading={collaborationPage.heading}
      lede={collaborationPage.lede}
      note={collaborationPage.note}
      partners={partners}
      class="pt-16 pb-24"
    />
  );
}
