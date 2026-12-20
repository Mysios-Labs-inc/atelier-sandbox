const TRANSLITERATIONS = { ß: "ss", æ: "ae", ø: "o", ł: "l", đ: "d" };

/**
 * Turns a title into a URL slug: lowercase [a-z0-9] words joined by single dashes, with no leading or trailing dash.
 * With `maxLength`, a slug longer than that is cut to at most `maxLength` characters at the last word boundary that
 * fits; a first word longer than `maxLength` is cut at `maxLength` instead. A `maxLength` that is not a positive
 * integer throws a RangeError.
 */
export function slug(title, { maxLength } = {}) {
  if (maxLength !== undefined && (!Number.isInteger(maxLength) || maxLength < 1)) {
    throw new RangeError(`slug(): maxLength must be a positive integer, got ${String(maxLength)}`);
  }
  const full = title
    .normalize("NFKD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    .replace(/[ßæøłđ]/g, (letter) => TRANSLITERATIONS[letter])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (maxLength === undefined || full.length <= maxLength) return full;
  const lastDash = full.lastIndexOf("-", maxLength);
  return full.slice(0, lastDash === -1 ? maxLength : lastDash);
}

/**
 * Slugs each part with slug(), drops parts that slug to '' and joins the rest with a dash. No parts, or only empty
 * parts, gives ''.
 */
export function slugJoin(...parts) {
  return parts.map((part) => slug(part)).filter(Boolean).join("-");
}
