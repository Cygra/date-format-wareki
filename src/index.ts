import { ERA_NORTH, ERA_SOUTH, NARROW_ERA } from "./dict";

const eraRegex = /^([^0-9/]+?)(元|[0-9]+)\/([0-9]{1,2})\/([0-9]{1,2})$/;
const aliases = new Map(
  Object.entries(NARROW_ERA).map(([name, code]) => [code, name])
);

function buildTable(dict: typeof ERA_SOUTH) {
  // Compare local calendar days, independent of the time of day and UTC offset.
  const entries = Object.entries(dict).reverse();
  return new Map(
    entries.map(([name, [sy, sm, sd, ey, em, ed]]) => {
      const start = sy * 10000 + (sm + 1) * 100 + sd;
      const end = ey * 10000 + em * 100 + ed;
      return [name, { startYear: sy, start, end }] as const;
    })
  );
}

const tables = { south: buildTable(ERA_SOUTH), north: buildTable(ERA_NORTH) };

function dayKey(date: Date) {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

/**
 * @param date new Date()
 * @param options
 * @param options.era "long" 平成 | "narrow" H
 * @param options.nanboku "south" | "north"
 * @returns "平成8/11/27"
 * @example
 * toWareki(date); // => "平成8/11/27"
 * toWareki(date, { era: "narrow" }); // => "H8/11/27"
 */
export const toWareki = (
  date: Date,
  options: {
    era?: "long" | "narrow";
    nanboku?: "south" | "north";
  } = {
    era: "long",
    nanboku: "south",
  }
): string => {
  const key = dayKey(date);
  for (const [name, range] of tables[options.nanboku ?? "south"]) {
    if (key >= range.start && key < range.end) {
      const era = options.era === "narrow" ? NARROW_ERA[name] ?? name : name;
      const year = date.getFullYear() - range.startYear + 1;
      return `${era}${year}/${date.getMonth() + 1}/${date.getDate()}`;
    }
  }
  throw new Error("Invalid date.");
};

/**
 * @param wareki "平成8/11/27"
 * @param options
 * @param options.nanboku "south" | "north"
 * @returns Date
 * @example
 * toDate("平成8/11/27"); // => new Date(1996, 10, 27)
 */
export const toDate = (
  wareki: string,
  options: {
    nanboku?: "south" | "north";
  } = {
    nanboku: "south",
  }
): Date => {
  const match = wareki.match(eraRegex);

  if (!match || !match[1] || !match[2] || !match[3] || !match[4]) {
    throw new Error("Invalid Wareki format.");
  }

  const era = aliases.get(match[1]) ?? match[1];
  const range = tables[options.nanboku ?? "south"].get(era);
  if (!range) {
    throw new Error("Invalid era.");
  }

  const eraYear = match[2] === "元" ? 1 : Number(match[2]);
  const year = range.startYear + eraYear - 1;
  const month = Number(match[3]) - 1;
  const day = Number(match[4]);
  const date = new Date(year, month, day);
  const key = dayKey(date);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day ||
    key < range.start ||
    key >= range.end
  ) {
    throw new Error("Invalid date.");
  }
  return date;
};
