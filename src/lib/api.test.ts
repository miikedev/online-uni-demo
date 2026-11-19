import { describe, expect, test } from "bun:test";
import { z } from "zod";
import { ApiError, fetchApi, fetchApiOrNull } from "./api";

const envelope = z.object({ data: z.array(z.object({ slug: z.string() })) });
const baseUrl = "https://api.example.test/";

function fakeFetch(body: unknown, status = 200): typeof fetch {
  return (async (input: RequestInfo | URL) => {
    return new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json", requested: String(input) },
    });
  }) as typeof fetch;
}

describe("fetchApi", () => {
  test("builds the URL, parses JSON, and validates the response", async () => {
    let requested = "";
    const fetcher = (async (input: RequestInfo | URL) => {
      requested = String(input);
      return new Response(JSON.stringify({ data: [{ slug: "a" }] }), { status: 200 });
    }) as typeof fetch;

    const result = await fetchApi("/api/posts", envelope, { tags: "news", page: 1 }, { baseUrl, fetcher });

    expect(requested).toBe("https://api.example.test/api/posts?tags=news&page=1");
    expect(result.data[0].slug).toBe("a");
  });

  test("throws with the status for non-OK responses", async () => {
    const promise = fetchApi(
      "/api/posts",
      envelope,
      undefined,
      { baseUrl, fetcher: fakeFetch({ message: "nope" }, 500) },
    );
    await expect(promise).rejects.toBeInstanceOf(ApiError);
    await expect(promise).rejects.toMatchObject({ status: 500 });
  });

  test("returns null only for 404 responses", async () => {
    const missing = await fetchApiOrNull(
      "/api/posts/missing",
      envelope,
      undefined,
      { baseUrl, fetcher: fakeFetch({ message: "missing" }, 404) },
    );
    const failed = fetchApiOrNull(
      "/api/posts/down",
      envelope,
      undefined,
      { baseUrl, fetcher: fakeFetch({ message: "down" }, 503) },
    );
    expect(missing).toBeNull();
    await expect(failed).rejects.toBeInstanceOf(ApiError);
  });
});
