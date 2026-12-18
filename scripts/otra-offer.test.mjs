import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

test("the README hands off a separate, tagged dry run", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8")
  const section = readme.split("## Optional otra.city offer")[1].split("\n---")[0]
  const response = JSON.parse(section.split("```json")[1].split("```")[0])
  const { bonus } = response
  assert.equal(response.status, "verified")
  assert.equal(bonus.docs, "https://otra.city/claim")
  assert.equal(bonus.contract, "https://otra.city/api/plots/submit")
  assert.equal(bonus.submit, bonus.contract + "?ref=promptfrenzy.com")
  assert.equal(new URL(bonus.claim).searchParams.get("utm_campaign"), "otra_bonus")
  assert.deepEqual(bonus.draft, {
    dry: true,
    plot: { slug: "pixel-kit", name: "Pixel Kit", url: "https://pixel-kit.example.com", builder: "sam" },
  })
  assert.match(section, /pending_listing[\s\S]*14 days/)
  assert.match(section, /status_url[\s\S]*live: true/)
})
