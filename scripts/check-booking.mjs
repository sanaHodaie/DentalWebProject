import assert from "node:assert/strict";
import {
  dateKey,
  addDays,
  jalaliParts,
  monthStart,
  monthDays,
  shiftMonth,
  tehranClock,
  slotsFor,
  normalizeDigits,
} from "../src/booking/calendar.js";
const fixed = new Date("2026-12-12T08:00:00Z");
const { today, minutes } = tehranClock(fixed);
assert.equal(dateKey(today), "2026-12-12");
assert.equal(minutes, 690);
assert.equal(slotsFor(addDays(today, -1), [], fixed).length, 0);
assert.equal(slotsFor(addDays(today, 91), [], fixed).length, 0);
assert.equal(slotsFor(new Date("2026-12-18T00:00:00Z"), [], fixed).length, 0);
assert.equal(
  slotsFor(today, [], fixed).find((s) => s.time === "11:00").available,
  false,
);
assert.equal(
  slotsFor(today, [], fixed).find((s) => s.time === "12:00").available,
  false,
); // 30-minute lead time
assert.equal(
  slotsFor(today, [], fixed).find((s) => s.time === "14:00").available,
  true,
);
const tomorrow = addDays(today, 1),
  records = [{ date: dateKey(tomorrow), time: "09:00" }];
assert.equal(
  slotsFor(tomorrow, records, fixed).find((s) => s.time === "09:00").available,
  false,
);
assert.equal(
  slotsFor(tomorrow, records, fixed).find((s) => s.time === "10:00").available,
  true,
);
assert.equal(normalizeDigits("۰۹۱۲٣٤٥۶۷۸۹"), "09123456789");
// Verify every Persian month boundary, including leap Esfand and Nowruz.
let start = monthStart(new Date("2020-01-15T00:00:00Z"));
for (let i = 0; i < 180; i++) {
  const p = jalaliParts(start),
    length = monthDays(start),
    next = shiftMonth(start, 1);
  assert.equal(p.day, 1);
  assert.ok(length >= 29 && length <= 31);
  assert.equal(jalaliParts(addDays(start, length - 1)).month, p.month);
  assert.equal(jalaliParts(next).day, 1);
  assert.notEqual(jalaliParts(next).month, p.month);
  assert.equal(dateKey(shiftMonth(next, -1)), dateKey(start));
  start = next;
}
assert.equal(
  dateKey(tehranClock(new Date("2026-12-11T21:00:00Z")).today),
  "2026-12-12",
);
console.log(
  "PASS: Tehran midnight, Persian month/year boundaries, leap months, past dates, lead time, holidays and occupied slots.",
);
