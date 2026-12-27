import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const src = join(__dirname, "..", "src");
const read = (f: string) => readFileSync(join(src, f), "utf8");

describe("Report a Bug", () => {
  it("is on every page", () => {
    const pages = readdirSync(join(src, "app"), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith("page.tsx"));
    expect(pages.filter((f) => !read(join("app", f)).includes("<BugButton"))).toEqual([]);
  });

  it("sends to publik as freeharmony", () => {
    const kit = read("lib/publik-report.js");
    for (const mark of ['APP_SLUG = "freeharmony"', "/api/report", "Report a Bug"]) expect(kit).toContain(mark);
  });
});
