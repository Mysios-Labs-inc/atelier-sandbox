import { test } from "node:test";
import assert from "node:assert/strict";
import { unslug } from "../src/unslug.js";

test("replaces dashes with spaces and capitalises the first letter", () => {
  assert.equal(unslug("hello-world"), "Hello world");
});

test("capitalises a single word", () => {
  assert.equal(unslug("hello"), "Hello");
});

test("returns an empty string for an empty slug", () => {
  assert.equal(unslug(""), "");
});

test("keeps digits and treats a leading number as the first character", () => {
  assert.equal(unslug("2024-recap"), "2024 recap");
});
