import { A } from "@solidjs/router";
import Counter from "~/components/Counter";

export default function About() {
  return (
    <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
      <div class="text-center text-ink p-4">
      <h1 class="max-6-xs text-6xl text-blue font-thin uppercase my-16">About Page</h1>
      <Counter />
      <p class="mt-8">
        Visit{" "}
        <a href="https://solidjs.com" target="_blank" class="text-blue-mid hover:underline">
          solidjs.com
        </a>{" "}
        to learn how to build Solid apps.
      </p>
      <p class="my-4">
        <A href="/" class="text-blue-mid hover:underline">
          Home
        </A>
        {" - "}
        <span>About Page</span>
      </p>
      </div>
    </div>
  );
}
