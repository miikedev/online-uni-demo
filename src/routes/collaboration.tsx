import PartnerWall from "~/components/collaboration/PartnerWall";
import PageHead from "~/components/PageHead";
import { collaborationPage, partners } from "~/data/collaboration";

export default function Collaboration() {
  const page = collaborationPage;
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <PartnerWall
        eyebrow={page.eyebrow}
        heading={page.heading}
        lede={page.lede}
        note={page.note}
        partners={partners}
      />
    </>
  );
}
