import React, { useEffect, useRef } from "react";
import { prettyDate, faNumber } from "./calendar.js";
export default function BookingResult({ result, onBack, onHome }) {
  const title = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus();
  }, []);
  const success = result.type === "success";
  return (
    <main className="booking-result">
      <section
        className={`booking-result-card ${success ? "success" : "error"}`}
        role={success ? "status" : "alert"}
      >
        <div className="booking-result-icon" aria-hidden="true">
          {success ? "✓" : "!"}
        </div>
        <span className="booking-eyebrow">کلینیک لبخند نو</span>
        <h1 ref={title} tabIndex="-1">
          {success
            ? "درخواست نمایشی شما ثبت شد"
            : result.title || "این زمان در دسترس نیست"}
        </h1>
        <p>
          {success
            ? `${result.name} عزیز، زمان انتخابی شما در این مرورگر نگه‌داری شد.`
            : result.message}
        </p>
        {success && (
          <dl className="booking-receipt">
            <div>
              <dt>خدمت</dt>
              <dd>{result.service}</dd>
            </div>
            <div>
              <dt>تاریخ</dt>
              <dd>{prettyDate(new Date(result.date + "T00:00:00Z"))}</dd>
            </div>
            <div>
              <dt>ساعت</dt>
              <dd>{result.time.replace(/\d/g, (d) => faNumber(Number(d)))}</dd>
            </div>
            <div>
              <dt>کد درخواست محلی</dt>
              <dd dir="ltr">{result.reference}</dd>
            </div>
          </dl>
        )}
        <p className="booking-result-note">
          {success
            ? "این نسخه به سامانه کلینیک متصل نیست؛ نوبت قطعی یا پیامک تأیید ایجاد نشده است."
            : "می‌توانید تاریخ یا ساعت دیگری را انتخاب کنید. هیچ نوبتی ثبت نشده است."}
        </p>
        <div className="booking-result-actions">
          <button
            type="button"
            className="booking-primary"
            onClick={success ? onHome : onBack}
          >
            {success ? "بازگشت به صفحه اصلی" : "انتخاب زمان دیگر"}
          </button>
          {!success && (
            <button
              type="button"
              className="booking-secondary"
              onClick={onHome}
            >
              صفحه اصلی
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
