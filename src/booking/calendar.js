const DAY = 86400000;
export const faNumber = (value) =>
  new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(value);
const persianParts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});
export function jalaliParts(date) {
  const parts = persianParts.formatToParts(date);
  return Object.fromEntries(
    parts
      .filter((p) => ["year", "month", "day"].includes(p.type))
      .map((p) => [p.type, Number(p.value)]),
  );
}
export function dateKey(date) {
  return date.toISOString().slice(0, 10);
}
export function addDays(date, n) {
  return new Date(date.getTime() + n * DAY);
}
export function tehranClock(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const p = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    today: new Date(`${p.year}-${p.month}-${p.day}T00:00:00Z`),
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}
export function monthStart(date) {
  return addDays(date, 1 - jalaliParts(date).day);
}
export function monthDays(start) {
  const month = jalaliParts(start).month;
  let n = 1;
  while (jalaliParts(addDays(start, n)).month === month) n++;
  return n;
}
export function shiftMonth(start, step) {
  return step > 0
    ? addDays(start, monthDays(start))
    : monthStart(addDays(start, -1));
}
export function prettyDate(date) {
  return new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
export function monthTitle(date) {
  return new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    timeZone: "UTC",
    year: "numeric",
    month: "long",
  }).format(date);
}
export function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));
}
export const HOURS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];
export const BOOKING_KEY = "labkhande-no-demo-bookings-v1";
export function slotsFor(date, bookings = [], now = new Date()) {
  const clock = tehranClock(now),
    key = dateKey(date);
  if (
    date < clock.today ||
    date > addDays(clock.today, 90) ||
    date.getUTCDay() === 5
  )
    return [];
  const hours = date.getUTCDay() === 4 ? HOURS.slice(0, 4) : HOURS;
  return hours.map((time) => ({
    time,
    available:
      !(
        key === dateKey(clock.today) &&
        Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) <=
          clock.minutes + 30
      ) &&
      !bookings.some(
        (b) => b.status !== "cancelled" && b.date === key && b.time === time,
      ),
  }));
}
export function readBookings() {
  const parsed = JSON.parse(localStorage.getItem(BOOKING_KEY) || "[]");
  if (!Array.isArray(parsed)) throw Error("storage");
  return parsed.filter(
    (b) => b && typeof b.date === "string" && typeof b.time === "string",
  );
}
