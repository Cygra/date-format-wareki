import { toDate, toWareki } from ".";

describe("date-format-wareki", () => {
  describe("toWareki", () => {
    it("date check", () => {
      expect(() => toWareki(new Date(660, 10, 27))).toThrow("Invalid date.");
    });
    it("format", () => {
      expect(toWareki(new Date(1996, 10, 27))).toBe("平成8/11/27");
      expect(toWareki(new Date(1996, 10, 27), { era: "long" })).toBe(
        "平成8/11/27"
      );
      expect(toWareki(new Date(1996, 10, 27), { era: "narrow" })).toBe(
        "H8/11/27"
      );

      expect(toWareki(new Date(1338, 10, 27), { nanboku: "south" })).toBe(
        "延元3/11/27"
      );
      expect(toWareki(new Date(1338, 10, 27), { nanboku: "north" })).toBe(
        "暦応1/11/27"
      );
    });
  });
  describe("toDate", () => {
    it("format check", () => {
      expect(() => toDate("平成8/11")).toThrow("Invalid Wareki format.");
      expect(() => toDate("era1/11/27")).toThrow("Invalid era.");
    });
    it("format", () => {
      expect(toDate("平成8/11/27")).toStrictEqual(new Date(1996, 10, 27));
      expect(toDate("H8/11/27")).toStrictEqual(new Date(1996, 10, 27));

      expect(toDate("延元3/11/27", { nanboku: "south" })).toStrictEqual(
        new Date(1338, 10, 27)
      );
      expect(toDate("暦応1/11/27", { nanboku: "north" })).toStrictEqual(
        new Date(1338, 10, 27)
      );
    });
  });
});

describe.each(["north", "south"] as const)("%s calendar", (nanboku) => {
  it.each([
    [1868, 9, 7, "慶応4/9/7"],
    [1868, 9, 8, "明治1/9/8"],
    [1912, 7, 29, "明治45/7/29"],
    [1912, 7, 30, "大正1/7/30"],
    [1926, 12, 24, "大正15/12/24"],
    [1926, 12, 25, "昭和1/12/25"],
    [1989, 1, 7, "昭和64/1/7"],
    [1989, 1, 8, "平成1/1/8"],
    [2019, 4, 30, "平成31/4/30"],
    [2019, 5, 1, "令和1/5/1"],
    [2019, 5, 30, "令和1/5/30"],
    [9999, 12, 31, "令和7981/12/31"],
  ] as const)("%i-%i-%i", (year, month, day, expected) => {
    const date = new Date(year, month - 1, day);
    expect(toDate(expected, { nanboku })).toEqual(date);
    date.setHours(23, 59, 59, 999);
    expect(toWareki(date, { nanboku })).toBe(expected);
    const narrow = toWareki(date, { nanboku, era: "narrow" });
    expect(toDate(narrow, { nanboku })).toEqual(new Date(year, month - 1, day));
  });
});

it.each([
  "令和5/02/30", "令和5/2/29", "平成12/0/1", "令和2/13/1", "令和2/1/0",
  "平成31/5/1", "H31/5/30", "令和元/4/30", "R0/12/31", "昭和65/1/1",
  "平成1/1/7", "T1/7/29", "明治46/1/1", "令和1/5/1abc", "constructor1/1/1",
])("rejects %s", (input) => {
  expect(() => toDate(input)).toThrow();
});

it("accepts first years and leap days", () => {
  expect(toDate("令和元/05/01")).toEqual(new Date(2019, 4, 1));
  expect(toDate("R2/02/29")).toEqual(new Date(2020, 1, 29));
  expect(toDate("平成12/2/29")).toEqual(new Date(2000, 1, 29));
  expect(() => toWareki(new Date(NaN))).toThrow("Invalid date.");
});

it("distinguishes 元 in an era name from the first year", () => {
  expect(toDate("延元元/4/11")).toEqual(new Date(1336, 3, 11));
  expect(toWareki(new Date(1336, 3, 11))).toBe("延元1/4/11");
});
