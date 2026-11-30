import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8")

test("single and bulk clients show API 403/429 messages without retrying them", () => {
  assert.equal((page.match(/\[400, 403, 404, 429, 503\]\.includes\(response\.status\)/g) ?? []).length, 1)
  assert.equal((page.match(/\[400, 403, 429, 503\]\.includes\(response\.status\)/g) ?? []).length, 1)
  const retryBranches = [...page.matchAll(/const isServerError = ([^\n]+)/g)].map((match) => match[1])
  assert.equal(retryBranches.length, 2)
  for (const branch of retryBranches) {
    assert.doesNotMatch(branch, /403|429/)
    assert.match(branch, /500/)
    assert.match(branch, /503/)
  }
  assert.match(page, /This subreddit is private or restricted and cannot be read\./)
  assert.match(page, /Reddit is limiting requests\. Please try again in a few minutes\./)
})
