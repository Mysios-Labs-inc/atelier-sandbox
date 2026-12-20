# atelier-sandbox

A small repository for trying [Atelier](https://github.com/Mysios-Labs-inc/atelier) commissions end to
end: an issue, a hand's branch, a PR and its CI.

## Usage

```js
import { slug } from "./src/slug.js";

slug("Hello, World!");                                  // "hello-world"
slug("The quick brown fox jumps", { maxLength: 15 });   // "the-quick-brown"
```

`maxLength` is optional. A slug longer than it is cut at the last word that fits; a single word longer than it
is cut at `maxLength` characters. A `maxLength` that is not a positive integer throws a `RangeError`.

## Round trip: slug, isSlug and unslug

`isSlug(text)` is true for a non-empty string that `slug()` returns unchanged, and false for everything else.
`unslug(slug)` turns a slug back into readable text; it does not restore the casing or punctuation `slug()` dropped.

```js
import { slug } from "./src/slug.js";
import { isSlug } from "./src/is-slug.js";
import { unslug } from "./src/unslug.js";

const s = slug("Hello, World!");   // "hello-world"
isSlug(s);                         // true
unslug(s);                         // "Hello world"

slug("Crème brûlée");              // "creme-brulee"
unslug(slug("Crème brûlée"));      // "Creme brulee"

isSlug("Hello");                   // false
isSlug("hello world");             // false
isSlug(42);                        // false
unslug("2024-recap");              // "2024 recap"
```
