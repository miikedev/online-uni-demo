import { For } from "solid-js";
import { programs } from "~/data/admission";
import ProgramCard from "./ProgramCard";

export default function ProgramGrid(props: { class?: string }) {
  return (
    <div class={`grid grid-cols-2 gap-5 max-sm:grid-cols-1 ${props.class ?? ""}`}>
      <For each={programs}>{(program) => <ProgramCard program={program} />}</For>
    </div>
  );
}
