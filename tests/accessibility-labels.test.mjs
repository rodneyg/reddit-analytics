import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8')
const auto = readFileSync(new URL('../components/subreddit-autocomplete.tsx', import.meta.url), 'utf8')

test('subreddit inputs have accessible names', () => {
  assert.match(auto, /<Input[^>]*aria-label="Subreddit name"/s)
  assert.match(page, /<Textarea\s+aria-label="Subreddit names"/)
})

test('icon-only help and shortcut buttons have a 44px touch target', () => {
  assert.match(page, /aria-label="Keyboard shortcuts" className="-m-3 p-3"/)
  assert.match(page, /aria-label="Bulk analysis input formats" className="-m-3.5 p-3.5"/)
  assert.match(page, /aria-label="How comparison mode works" className="-m-3.5 p-3.5"/)
})

test('mobile analysis controls stack and fit narrow screens', () => {
  assert.match(page, /className="flex flex-col gap-4 sm:flex-row"/)
  assert.match(page, /className="min-w-0 flex-1"/)
  assert.match(page, /className="min-h-11 w-full sm:w-auto"/)
})
