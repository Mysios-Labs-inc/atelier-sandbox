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
