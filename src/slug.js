/**
 * Turns a title into a URL slug: lowercase [a-z0-9] words joined by single dashes, with no leading or trailing dash.
 * With `maxLength`, a slug longer than that is cut to at most `maxLength` characters at the last word boundary that
 * fits; a first word longer than `maxLength` is cut at `maxLength` instead.
 */
export function slug(title, { maxLength } = {}) {
  const full = title.normalize("NFKD").replace(/\p{M}+/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (maxLength === undefined || full.length <= maxLength) return full;
  const lastDash = full.lastIndexOf("-", maxLength);
  return full.slice(0, lastDash === -1 ? maxLength : lastDash);
}
