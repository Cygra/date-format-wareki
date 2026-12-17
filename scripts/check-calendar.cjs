const assert = require("node:assert/strict");
const { toDate, toWareki } = require("date-format-wareki");

const formatter = new Intl.DateTimeFormat("ja-JP-u-ca-japanese", {
  era: "long", year: "numeric", month: "numeric", day: "numeric",
});
let count = 0;
for (
  let date = new Date(1868, 8, 8);
  date.getFullYear() <= 2026;
  date = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)
) {
  const expected = formatter.format(date).replace("元/", "1/");
  assert.equal(toWareki(date), expected, date.toString());
  assert.equal(toDate(expected).getTime(), date.getTime(), expected);
  count++;
}
console.log(process.env.TZ, count, "days verified");
