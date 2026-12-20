/** Turns a title into a URL slug: lowercase [a-z0-9] words joined by single dashes, with no leading or trailing dash. */
export function slug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
