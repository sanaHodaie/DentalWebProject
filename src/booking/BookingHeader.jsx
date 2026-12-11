import React from "react";
import { Tooth } from "../components/Icons.jsx";
import { faNumber } from "./calendar.js";
const steps = ["اطلاعات شما", "انتخاب زمان", "تأیید نهایی"];
export default function BookingHeader({ step }) {
  return (
    <>
      <div className="booking-page-top booking-glass-header">
        <a className="booking-page-brand" href="#home">
          <Tooth />
          <span>
            کلینیک دندانپزشکی<strong>لبخند نو</strong>
          </span>
        </a>
        <ol className="booking-progress" aria-label="مراحل رزرو نوبت">
          {steps.map((label, index) => {
            const number = index + 1,
              done = number < step;
            return (
              <li
                key={label}
                className={`${done ? "complete" : ""} ${number === step ? "current" : ""}`}
                aria-current={number === step ? "step" : undefined}
              >
                <span className="booking-step-number" aria-hidden="true">
                  {done ? "✓" : faNumber(number)}
                </span>
                <span className="booking-step-label">{label}</span>
              </li>
            );
          })}
        </ol>
        <a className="booking-home-link" href="#home">
          <span>بازگشت به سایت</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12h14m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
      <div className="booking-page-heading booking-welcome">
        <span className="booking-eyebrow">رزرو نوبت دندانپزشکی</span>
        <h1>
          یک قدم تا <span>لبخند تازه</span>
        </h1>
        <p>روز و ساعت مناسب خود را انتخاب کنید.</p>
        <div className="booking-welcome-line" aria-hidden="true">
          <i />
          <Tooth />
          <i />
        </div>
      </div>
    </>
  );
}
