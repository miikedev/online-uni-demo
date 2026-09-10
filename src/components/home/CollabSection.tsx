import PartnerGrid from "~/components/PartnerGrid";
import { collab } from "~/data/homepage";
import { partners } from "~/data/partners";

export default function CollabSection() {
  return (
    <PartnerGrid
      eyebrow={collab.eyebrow}
      heading={collab.heading}
      lede={collab.lede}
      note={collab.note}
      partners={partners}
      class="bg-white py-12 max-sm:py-7"
    />
  );
}
