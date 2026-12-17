# date-format-wareki

Convert local calendar dates to and from Japanese eras (wareki) in JavaScript and TypeScript. Zero runtime dependencies. Supports ESM and CommonJS.

[Try the converter](https://cygra.github.io/date-format-wareki/) · [日本語](https://github.com/Cygra/date-format-wareki)

```sh
npm install date-format-wareki
```

```ts
import { toDate, toWareki } from "date-format-wareki";

toWareki(new Date(2019, 4, 1)); // "令和1/5/1"
toWareki(new Date(2019, 4, 1), { era: "narrow" }); // "R1/5/1"
toDate("令和元/5/1"); // new Date(2019, 4, 1)
toDate("H31/4/30"); // new Date(2019, 3, 30)
toWareki(new Date(1338, 10, 27), { nanboku: "north" }); // "暦応1/11/27"
```

Both functions use local dates and default to the Southern Court (`nanboku: "south"`). Use slash-separated dates with 元 or 1 for the first year. Invalid dates, dates outside an era and gaps without an era throw errors.

Era data begins in 645. Dates before the 1873 reform use Gregorian dates and a lookup table, without conversion to the historical lunisolar calendar or support for leap months.
