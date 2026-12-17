# date-format-wareki

和暦 <=> 西暦変換

西暦 645 年（大化元年）以降の元号を収録。元号のない期間は変換できません。

南北朝時代：`{ nanboku: "south" | "north" }`

# インストール

```sh
npm install date-format-wareki
```

# 使い方

## 西暦 => 和暦

```ts
import { toWareki, toDate } from "date-format-wareki";

const date = new Date(1996, 10, 27);
toWareki(date); // => "平成8/11/27"
toWareki(date, { era: "narrow" }); // => "H8/11/27"

const historicalDate = new Date(1338, 10, 27);
toWareki(historicalDate, { nanboku: "south" }); // => "延元3/11/27"
toWareki(historicalDate, { nanboku: "north" }); // => "暦応1/11/27"
```

## 和暦 => 西暦

```ts
toDate("令和元/5/1"); // => new Date(2019, 4, 1)
toDate("平成8/11/27"); // => new Date(1996, 10, 27)
toDate("延元3/11/27", { nanboku: "south" }); // => new Date(1338, 10, 27)
```

## 日付の扱い

- 実行環境のローカル日付を使います。時刻は元号の判定に影響しません。
- `toWareki` は元年を `1` と表示します。`toDate` は `令和元/5/1`、`令和1/5/1`、`R1/5/1` を受け付けます。
- 存在しない日付（`令和5/2/30`）や元号の期間外の日付（`平成31/5/1`）は例外になります。
- 明治の開始日は JavaScript の `Intl` に合わせて 1868 年 9 月 8 日としています。1873 年の改暦より前もグレゴリオ暦の日付と元号表を使うため、当時の旧暦とは一致しない場合があります。旧暦の閏月には対応していません。
