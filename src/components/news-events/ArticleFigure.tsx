interface ArticleFigureProps {
  src: string;
  caption: string;
  alt: string;
}

/** Mirrors the prototype's .article-fig: full-width image + caption bar. */
export default function ArticleFigure(props: ArticleFigureProps) {
  return (
    <figure class="bg-blue-tint-2">
      <img src={props.src} alt={props.alt} class="block h-auto max-h-[420px] w-full object-cover" />
      <figcaption class="border-b-[1.5px] border-border bg-white px-8 py-[10px] text-caption text-ink-soft">
        {props.caption}
      </figcaption>
    </figure>
  );
}