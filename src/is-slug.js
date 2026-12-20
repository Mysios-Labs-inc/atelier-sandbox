/**
 * Tells whether `text` is already a slug: a non-empty string of lowercase [a-z0-9] words joined by single dashes,
 * with no leading or trailing dash. These are the strings `slug()` returns unchanged. Anything else, including
 * non-strings, returns false.
 */
export function isSlug(text) {
  return typeof text === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(text);
}
