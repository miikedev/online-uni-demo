import PartnerWall from "~/components/collaboration/PartnerWall";
import PageHead from "~/components/PageHead";
import { collaborationPage } from "~/data/collaboration";

export default function Collaboration() {
  const page = collaborationPage;
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <PartnerWall />
    </>
  );
}
