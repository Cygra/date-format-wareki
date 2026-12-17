import { toDate, toWareki, ERA_NORTH, ERA_SOUTH } from "./wareki.mjs";

const byId = id => document.getElementById(id);
const year = byId("year"), month = byId("month"), day = byId("day");
const era = byId("era"), court = byId("court"), copy = byId("copy");
const western = byId("western"), japanese = byId("japanese");
const answer = byId("answer"), caption = byId("caption");
let reverse = false, current, result;
const options = () => ({ nanboku: court.value });
const digits = value => value.normalize("NFKC").trim();
const today = () => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());

for (const [field, max] of [[month, 12], [day, 31]]) {
  for (let i = 1; i <= max; i++) field.add(new Option(i, i));
}

function fillEras() {
  const names = Object.keys(court.value === "north" ? ERA_NORTH : ERA_SOUTH);
  era.replaceChildren(...names.reverse().map(name => new Option(name, name)));
}

function warekiParts(date) {
  const [, name, number] = toWareki(date, options()).match(/^(.+?)(\d+)\//);
  return [name, number === "1" ? "元" : number];
}

function display(date) {
  month.value = date.getMonth() + 1;
  day.value = date.getDate();
  if (reverse) [era.value, year.value] = warekiParts(date);
  else year.value = date.getFullYear();
  update();
}

function update() {
  const input = digits(year.value);
  const m = Number(month.value), d = Number(day.value);
  copy.querySelector("span").textContent = "コピー";
  try {
    if (!/^\d{1,4}$/.test(input) && !(reverse && input === "元")) throw Error();
    const date = reverse ? toDate(era.value + input + "/" + m + "/" + d, options())
                         : new Date(Number(input), m - 1, d);
    if (!reverse && (date.getFullYear() !== Number(input) || date.getDate() !== d)) throw Error();
    const [name, number] = warekiParts(date);
    current = date;
    const prefix = reverse ? date.getFullYear() : name + number;
    result = prefix + "年" + m + "月" + d + "日";
    caption.textContent = reverse ? "西暦" : "和暦";
    const weekday = document.createElement("span");
    weekday.textContent = "（" + "日月火水木金土"[date.getDay()] + "）";
    answer.replaceChildren(result, weekday);
    copy.disabled = false;
  } catch {
    copy.disabled = true;
    caption.textContent = "日付をご確認ください";
    answer.textContent = reverse ? "元号の期間内にある正しい日付を入力してください。"
      : "645年以降の元号がある有効な日付を入力してください。";
  }
  answer.classList.toggle("error", copy.disabled);
}

function setMode(value, date = current) {
  reverse = value;
  western.setAttribute("aria-pressed", !reverse);
  japanese.setAttribute("aria-pressed", reverse);
  era.hidden = !reverse;
  year.inputMode = reverse ? "text" : "numeric";
  display(date);
}

function fromISO(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

fillEras();
const now = fromISO(today());
byId("now").textContent = now.getFullYear() + "年は" + warekiParts(now).join("") + "年です。";
const selected = new URLSearchParams(location.search).get("date");
display(/^\d{4}-\d{2}-\d{2}$/.test(selected) ? fromISO(selected) : now);
if (!current) display(now);

western.onclick = () => setMode(false);
japanese.onclick = () => setMode(true);
byId("today").onclick = () => display(fromISO(today()));
for (const field of [year, month, day, era]) field.oninput = update;
court.onchange = () => {
  fillEras();
  if (reverse) display(current);
  else update();
};
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(result);
    copy.querySelector("span").textContent = "コピー済み";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(answer.firstChild);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copy.querySelector("span").textContent = "選択済み";
  }
};
