import Reveal from "~/components/home/Reveal";

export default function AboutIntro(props: { paragraphs: string[] }) {
  return (
    <section class="bg-white pt-16 pb-3">
      <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
        <Reveal class="flex flex-col gap-4">
          {props.paragraphs.map((p) => (
            <p class="max-w-[760px] text-[15.5px] leading-[1.85] text-ink-soft">{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
