import { A, createAsync, query } from "@solidjs/router";
import Counter from "~/components/Counter";
const getPosts = query(async () => {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts");
  return await posts.json();
}, "products");
export default function Home() {
  // const posts = createAsync(() => getPosts());
  // console.log('posts', posts())
  return (
    <div class="mx-auto w-full max-w-[1180px] px-8 max-sm:px-5">
      <div class="text-center text-ink p-4">
      <p class="my-4">
        <span>Home</span>
        {" - "}
        <A href="/about" class="text-blue-mid hover:underline">
          About Page
        </A>{" "}
      </p>
      {/* <For each={posts()}>{(post) => <div class="list-none border-1 my-2 rounded-md py-4">
          <h1 class="font-medium">{post.title}</h1>
          <p class="text-sm">{post.body}</p>
        </div>}</For> */}
      </div>
    </div>
  );
}
