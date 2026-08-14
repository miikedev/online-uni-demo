import { createSignal } from "solid-js";

export default function Counter() {
  const [count, setCount] = createSignal(0);
  return (
    <button
      class="w-[200px] rounded-full bg-blue-tint border-2 border-blue-tint-2 text-blue focus:border-blue-mid focus:ring-blue-mid active:border-blue-mid px-[2rem] py-[1rem]" 
      onClick={() => setCount(count() + 1)}
    >
      Clicks: {count()}
    </button>
  );
}
