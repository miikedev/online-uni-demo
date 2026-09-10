import PartnerGrid from "~/components/PartnerGrid";
import { collaborationPage } from "~/data/collaboration";
import { partners } from "~/data/partners";

export default function PartnerWall() {
  const local = partners.filter((p) => p.group !== "International");
  const international = partners.filter((p) => p.group === "International");
  return (
    <PartnerGrid
      eyebrow={collaborationPage.eyebrow}
      heading={collaborationPage.heading}
      lede={collaborationPage.lede}
      note={collaborationPage.note}
      showHeader={false}
      groups={[
        { label: "Local", partners: local },
        { label: "International", partners: international },
      ]}
      class="pt-16 pb-24"
    />
  );
}
