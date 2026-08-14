import PageHead from "~/components/PageHead";
import AboutIntro from "~/components/about/AboutIntro";
import AboutSubnav from "~/components/about/AboutSubnav";
import Reveal from "~/components/home/Reveal";
import { aboutPages } from "~/data/about";

export default function AboutChancellorsMessage() {
  const page = aboutPages["chancellors-message"];
  return (
    <>
      <PageHead title={page.title} subtitle={page.subtitle} crumbs={page.crumbs} />
      <AboutSubnav />
      <AboutIntro paragraphs={page.intro} />
      <section class="bg-white pt-6 pb-24">
        <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
          <Reveal class="max-w-[760px] rounded-[12px] border-[1.5px] border-border bg-blue-tint px-[34px] py-9 text-left">
            {page.letter!.paragraphs.map((p, i) => (
              <p class={`text-[15px] leading-[1.9] text-ink-soft ${i > 0 ? "mt-4" : ""}`}>{p}</p>
            ))}
            <p class="mt-7 text-[14.5px] font-bold text-blue">
              {page.letter!.signature}
              <br />
              <span class="font-semibold text-ink-soft">{page.letter!.signatureTitle}</span>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
