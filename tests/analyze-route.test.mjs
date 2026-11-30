import assert from "node:assert/strict"
import { registerHooks } from "node:module"
import test from "node:test"

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      return nextResolve(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context)
    }
    return nextResolve(specifier === "next/server" ? "next/server.js" : specifier, context)
  },
})

const { GET } = await import("../app/api/analyze/route.ts").finally(() => hooks.deregister())

for (const [status, expected] of [
  [403, "This subreddit is private or restricted and cannot be read."],
  [429, "Reddit is limiting requests. Please try again in a few minutes."],
]) {
  test(`single analysis returns a clear ${status} message`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => new Response(null, { status }))
    const request = new Request(`http://localhost/api/analyze?subreddit=access${status}&days=7`)
    request.nextUrl = new URL(request.url)
    const response = await GET(request)
    assert.equal(response.status, status)
    assert.equal((await response.json()).error, expected)
  })
}
