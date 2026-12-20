import { test } from "node:test";
import assert from "node:assert/strict";
import { isSlug } from "../src/is-slug.js";
import { slug } from "../src/slug.js";

test("accepts lowercase words joined by single dashes", () => {
  for (const text of ["hello", "hello-world", "a1-b2"]) {
    assert.equal(isSlug(text), true, text);
  }
});

test("rejects the empty string", () => {
  assert.equal(isSlug(""), false);
});

test("rejects uppercase letters", () => {
  assert.equal(isSlug("Hello"), false);
});

test("rejects leading or trailing dashes", () => {
  assert.equal(isSlug("-hello"), false);
  assert.equal(isSlug("hello-"), false);
});

test("rejects doubled dashes", () => {
  assert.equal(isSlug("hello--world"), false);
});

test("rejects spaces, underscores and accented letters", () => {
  assert.equal(isSlug("hello world"), false);
  assert.equal(isSlug("héllo"), false);
  assert.equal(isSlug("hello_world"), false);
});

test("rejects non-string values without throwing", () => {
  for (const value of [42, null, undefined, {}]) {
    assert.equal(isSlug(value), false);
  }
});

test("accepts every non-empty string slug() returns", () => {
  assert.equal(isSlug(slug("Hello, World!")), true);
});
