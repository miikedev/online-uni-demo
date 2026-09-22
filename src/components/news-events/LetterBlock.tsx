import { Show } from "solid-js";

interface LetterBlockProps {
  paragraphs: string[];
  my?: string;
}

/** Mirrors the prototype's .letter-block (accented, bordered quote box) with
 * optional .my-body Myanmar text. */
export default function LetterBlock(props: LetterBlockProps) {
  return (
    <div class="my-6 rounded-[8px] border-[1.5px] border-border border-l-4 border-l-blue-mid bg-white px-[26px] py-[22px]">
      {props.paragraphs.map((p) => (
        <p class="mb-[14px] text-[14px] leading-[1.9] text-ink last:mb-0">{p}</p>
      ))}
      <Show when={props.my}>
        <p class="mt-[14px] text-[14px] leading-[1.9] text-ink-soft">{props.my}</p>
      </Show>
    </div>
  );
}