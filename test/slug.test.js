import { test } from "node:test";
import assert from "node:assert/strict";
import { slug, slugJoin } from "../src/slug.js";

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

test("spells ß as ss", () => {
  assert.equal(slug("Straße"), "strasse");
});

test("spells æ as ae", () => {
  assert.equal(slug("Æsir"), "aesir");
});

test("spells ø as o", () => {
  assert.equal(slug("Øl"), "ol");
  assert.equal(slug("Æsir Øl"), "aesir-ol");
});

test("spells ł as l", () => {
  assert.equal(slug("Łódź"), "lodz");
});

test("spells đ as d", () => {
  assert.equal(slug("Đuro"), "duro");
});

test("spells capitals ẞ, Æ, Ø, Ł and Đ as their plain letters", () => {
  assert.equal(slug("STRASSE ẞ"), "strasse-ss");
  assert.equal(slug("ÆØŁĐ"), "aeold");
});

test("counts transliterated letters toward maxLength", () => {
  assert.equal(slug("Straße Weg", { maxLength: 7 }), "strasse");
});

test("cuts a long slug at the last word that fits maxLength", () => {
  assert.equal(slug("The quick brown fox jumps", { maxLength: 15 }), "the-quick-brown");
});

test("hard-cuts a single word longer than maxLength", () => {
  assert.equal(slug("Supercalifragilistic", { maxLength: 5 }), "super");
});

test("never ends with a dash when the cut falls after a word", () => {
  assert.equal(slug("ab cd", { maxLength: 3 }), "ab");
});

test("returns the slug unchanged when it fits maxLength exactly or is shorter", () => {
  assert.equal(slug("Hello World", { maxLength: 11 }), "hello-world");
  assert.equal(slug("Hello World", { maxLength: 50 }), "hello-world");
});

test("throws a RangeError for a maxLength that is not a positive integer", () => {
  for (const maxLength of [0, -1, 2.5, NaN, Infinity, "5", null]) {
    assert.throws(() => slug("Hello World", { maxLength }), RangeError);
  }
});

test("slugJoin drops parts that slug to an empty string", () => {
  assert.equal(slugJoin("Hello", "", "!!!", "World"), "hello-world");
});

test("slugJoin transliterates unicode parts", () => {
  assert.equal(slugJoin("Café", "Straße"), "cafe-strasse");
});

test("slugJoin gives an empty string when every part is empty", () => {
  assert.equal(slugJoin("", "!!!"), "");
  assert.equal(slugJoin(), "");
});
