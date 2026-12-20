/**
 * Turns a slug back into readable text: each dash becomes a space and the first character is uppercased.
 * Casing and punctuation lost by `slug()` are not restored. An empty slug returns an empty string.
 */
export function unslug(slug) {
  if (slug === "") return "";
  const spaced = slug.replace(/-/g, " ");
  return spaced[0].toUpperCase() + spaced.slice(1);
}
