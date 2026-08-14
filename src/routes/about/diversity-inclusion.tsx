import PageHead from "~/components/PageHead";
import AboutIntro from "~/components/about/AboutIntro";
import AboutStats from "~/components/about/AboutStats";
import AboutSubnav from "~/components/about/AboutSubnav";
import AboutTimeline from "~/components/about/AboutTimeline";
import { aboutPages } from "~/data/about";

export default function AboutDiversityInclusion() {
  const page = aboutPages["diversity-inclusion"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AboutSubnav />
      <AboutIntro paragraphs={page.intro} />
      <AboutStats items={page.stats!} />
      <AboutTimeline title={page.timelineTitle!} items={page.timeline!} />
    </>
  );
}
