import React, { useState } from "react";
import {
  addDays,
  dateKey,
  faNumber,
  jalaliParts,
  monthDays,
  monthStart,
  monthTitle,
  shiftMonth,
  prettyDate,
} from "./calendar.js";
export default function PersianCalendar({ today, value, onChange }) {
  const [month, setMonth] = useState(() => monthStart(value || today));
  const offset = (month.getUTCDay() + 1) % 7,
    days = monthDays(month),
    end = addDays(today, 90);
  return (
    <div className="booking-calendar">
      <div className="booking-calendar-nav">
        <button
          type="button"
          aria-label="ماه قبل"
          disabled={month <= monthStart(today)}
          onClick={() => setMonth(shiftMonth(month, -1))}
        >
          ‹
        </button>
        <strong aria-live="polite">{monthTitle(month)}</strong>
        <button
          type="button"
          aria-label="ماه بعد"
          disabled={shiftMonth(month, 1) > end}
          onClick={() => setMonth(shiftMonth(month, 1))}
        >
          ›
        </button>
      </div>
      <div className="booking-calendar-grid">
        {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((day, i) => (
          <span className="booking-weekday" key={i}>
            {day}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={"blank" + i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = addDays(month, i),
            key = dateKey(date),
            past = date < today || date > end,
            selected = value && dateKey(value) === key;
          return (
            <button
              type="button"
              key={key}
              disabled={past}
              aria-label={
                prettyDate(date) + (date.getUTCDay() === 5 ? "، تعطیل" : "")
              }
              aria-pressed={Boolean(selected)}
              aria-current={key === dateKey(today) ? "date" : undefined}
              className={`${selected ? "selected " : ""}${date.getUTCDay() === 5 ? "closed-day" : ""}`}
              onClick={() => onChange(date)}
            >
              {faNumber(jalaliParts(date).day)}
            </button>
          );
        })}
      </div>
      <p className="booking-calendar-help">
        تقویم شمسی · روزهای گذشته قابل انتخاب نیستند
        <br />
        جمعه‌ها تعطیل · امکان انتخاب تا ۹۰ روز آینده
      </p>
    </div>
  );
}
