import { test } from "node:test";
import assert from "node:assert/strict";
import { slug } from "../src/slug.js";

test("joins words with a dash", () => {
  assert.equal(slug("Hello World"), "hello-world");
});

test("collapses a run of punctuation and spaces into one dash", () => {
  assert.equal(slug("Hello,  World!"), "hello-world");
});

test("trims leading and trailing separators", () => {
  assert.equal(slug("  --Hi there!!  "), "hi-there");
});

test("returns an empty slug for all-punctuation input", () => {
  assert.equal(slug("!!!"), "");
});

test("turns accented letters into their plain letter", () => {
  assert.equal(slug("Café Olé"), "cafe-ole");
  assert.equal(slug("Ñandú Über"), "nandu-uber");
});
