import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("homepage renders hero heading and primary CTA button", () => {
  const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /<h1>.*Ship visual updates/i);
  assert.match(html, /id="primary-cta"[^>]*>[^<]+<\/a>/);
});
