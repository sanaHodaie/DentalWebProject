import { readSession } from "../account/storage.js";
import React, { useEffect, useState } from "react";
import { Tooth } from "../components/Icons.jsx";
import { services } from "../data/services.js";
import PersianCalendar from "./PersianCalendar.jsx";
import StyledSelect from "./StyledSelect.jsx";
import BookingResult from "./BookingResult.jsx";
import BookingHeader from "./BookingHeader.jsx";
import {
  BOOKING_KEY,
  dateKey,
  normalizeDigits,
  prettyDate,
  readBookings,
  slotsFor,
  tehranClock,
  faNumber,
} from "./calendar.js";
export default function BookingPage() {
  const [clock, setClock] = useState(() => tehranClock()),
    [bookings, setBookings] = useState([]),
    [storageError, setStorageError] = useState(false),
    [date, setDate] = useState(null),
    [time, setTime] = useState(""),
    [service, setService] = useState(""),
    [visit, setVisit] = useState("first"),
    [name, setName] = useState(() => readSession()?.name || ""),
    [phone, setPhone] = useState(() => readSession()?.phone || ""),
    [notes, setNotes] = useState(""),
    [errors, setErrors] = useState({}),
    [result, setResult] = useState(null);
  useEffect(() => {
    const original = document.title;
    document.title = "رزرو نوبت | کلینیک لبخند نو";
    window.scrollTo(0, 0);
    const refresh = () => {
      try {
        setBookings(readBookings());
        setStorageError(false);
      } catch {
        setStorageError(true);
      }
    };
    refresh();
    window.addEventListener("storage", refresh);
    const timer = setInterval(() => setClock(tehranClock()), 30000);
    return () => {
      document.title = original;
      clearInterval(timer);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  const slots = date ? slotsFor(date, bookings) : [],
    available = slots.filter((s) => s.available);
  const home = () => {
    window.location.hash = "home";
  };
  function chooseDate(next) {
    setDate(next);
    setTime("");
    setErrors({});
    if (!slotsFor(next, bookings).some((s) => s.available))
      setResult({
        type: "error",
        title:
          next.getUTCDay() === 5
            ? "این روز کلینیک تعطیل است"
            : "ظرفیت این روز تکمیل شده است",
        message: `برای ${prettyDate(next)} ساعت قابل رزروی در برنامه نمایشی وجود ندارد.`,
      });
  }
  function submit(e) {
    e.preventDefault();
    const issues = {};
    const normalized = normalizeDigits(phone).replace(/[\s-]/g, "");
    if (name.trim().length < 3)
      issues.name = "نام و نام خانوادگی را کامل وارد کنید.";
    if (!/^09\d{9}$/.test(normalized))
      issues.phone = "شماره موبایل معتبر ۱۱ رقمی وارد کنید (۰۹…).";
    if (!service) issues.service = "خدمت مورد نظر را انتخاب کنید.";
    if (!date) issues.date = "تاریخ مراجعه را انتخاب کنید.";
    if (!time) issues.time = "یک ساعت آزاد را انتخاب کنید.";
    setErrors(issues);
    if (Object.keys(issues).length) {
      requestAnimationFrame(() =>
        document.querySelector(".booking-validation")?.focus(),
      );
      return;
    }
    try {
      const latest = readBookings();
      const slot = slotsFor(date, latest).find((s) => s.time === time);
      if (!slot?.available) {
        setBookings(latest);
        setTime("");
        setResult({
          type: "error",
          title: "این زمان دیگر قابل رزرو نیست",
          message:
            "زمان انتخاب‌شده گذشته است یا ظرفیت آن تکمیل شده؛ لطفاً زمان دیگری انتخاب کنید.",
        });
        return;
      }
      const reference = "LN-" + crypto.randomUUID().slice(0, 8).toUpperCase();
      const record = {
        date: dateKey(date),
        time,
        reference,
        ...(readSession()
          ? {
              owner: readSession().id,
              service: services.find((s) => s.image === service).title,
            }
          : {}),
      };
      localStorage.setItem(BOOKING_KEY, JSON.stringify([...latest, record]));
      setBookings([...latest, record]);
      setResult({
        type: "success",
        ...record,
        name: name.trim(),
        service: services.find((s) => s.image === service).title,
      });
    } catch {
      setResult({
        type: "error",
        title: "درخواست ذخیره نشد",
        message:
          "مرورگر اجازه ذخیره‌سازی محلی را نداد. تنظیمات مرورگر را بررسی کنید و دوباره تلاش کنید.",
      });
    }
  }
  if (result)
    return (
      <BookingResult
        result={result}
        onHome={home}
        onBack={() => setResult(null)}
      />
    );
  return (
    <main className="booking-page">
      <BookingHeader
        step={
          name.trim().length >= 3 &&
          /^09\d{9}$/.test(normalizeDigits(phone).replace(/[\s-]/g, "")) &&
          service
            ? date &&
              time &&
              slots.some((slot) => slot.time === time && slot.available)
              ? 3
              : 2
            : 1
        }
      />
      <p className="booking-demo-note">
        نسخه نمایشی · برنامه و ظرفیت این صفحه نمونه است. ثبت درخواست فقط در همین
        مرورگر انجام می‌شود و نوبت قطعی کلینیک نیست.
      </p>
      <form className="booking-form" onSubmit={submit} noValidate>
        {Object.keys(errors).length > 0 && (
          <div className="booking-validation" role="alert" tabIndex="-1">
            {Object.values(errors).map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
        )}
        <div className="booking-form-main">
          <section className="booking-panel" aria-labelledby="patient-title">
            <h2 id="patient-title">
              <span>۱</span> اطلاعات مراجعه‌کننده
            </h2>
            <div className="booking-fields">
              <label className="booking-field">
                نام و نام خانوادگی <span aria-hidden="true">*</span>
                <input
                  autoComplete="name"
                  required
                  maxLength="80"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="مثلاً سارا حسینی"
                />
              </label>
              <label className="booking-field">
                شماره موبایل <span aria-hidden="true">*</span>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength="16"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  dir="ltr"
                />
              </label>
              <StyledSelect
                label="خدمت مورد نظر *"
                value={service}
                onChange={setService}
                options={services.map((s) => ({
                  value: s.image,
                  label: s.title,
                }))}
              />
              <StyledSelect
                label="نوع مراجعه"
                value={visit}
                onChange={setVisit}
                options={[
                  { value: "first", label: "اولین مراجعه" },
                  { value: "followup", label: "پیگیری درمان" },
                ]}
              />
            </div>
            <label className="booking-field booking-notes">
              توضیحات تکمیلی <small>اختیاری</small>
              <textarea
                rows="3"
                maxLength="500"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اگر نکته‌ای درباره درخواست نوبت دارید، بنویسید."
              />
            </label>
          </section>
          <section className="booking-panel" aria-labelledby="date-title">
            <h2 id="date-title">
              <span>۲</span> انتخاب روز و ساعت
            </h2>
            <div className="booking-date-layout">
              <PersianCalendar
                today={clock.today}
                value={date}
                onChange={chooseDate}
              />
              <div className="booking-hours">
                <h3>{date ? prettyDate(date) : "ابتدا یک روز انتخاب کنید"}</h3>
                {date ? (
                  <>
                    <p>
                      {faNumber(available.length)} ساعت قابل انتخاب · به وقت
                      تهران
                    </p>
                    <div className="booking-slot-grid">
                      {slots.map((slot) => (
                        <button
                          type="button"
                          disabled={!slot.available}
                          aria-pressed={time === slot.time}
                          className={time === slot.time ? "selected" : ""}
                          key={slot.time}
                          onClick={() => setTime(slot.time)}
                        >
                          {slot.time.replace(/\d/g, (d) => faNumber(Number(d)))}
                          {!slot.available && <small>غیرقابل رزرو</small>}
                        </button>
                      ))}
                    </div>
                    {available.length === 0 && (
                      <p className="booking-empty">
                        برای این روز ظرفیت آزاد وجود ندارد.
                      </p>
                    )}
                  </>
                ) : (
                  <div className="booking-date-placeholder">
                    روز مناسب را از تقویم شمسی انتخاب کنید تا ساعت‌های آن نمایش
                    داده شوند.
                  </div>
                )}
                <span className="booking-hours-note">
                  ساعت‌ها برای درخواست معاینه اولیه‌اند؛ مدت درمان پس از بررسی
                  مشخص می‌شود.
                </span>
              </div>
            </div>
          </section>
        </div>
        <aside className="booking-panel booking-summary">
          <h2>خلاصه درخواست</h2>
          <div className="booking-doctor">
            <Tooth />
            <div>
              <strong>دکتر سارا حسینی</strong>
              <span>کلینیک دندانپزشکی لبخند نو</span>
            </div>
          </div>
          <dl>
            <div>
              <dt>خدمت</dt>
              <dd>
                {services.find((s) => s.image === service)?.title ||
                  "انتخاب نشده"}
              </dd>
            </div>
            <div>
              <dt>مراجعه</dt>
              <dd>{visit === "first" ? "اولین مراجعه" : "پیگیری درمان"}</dd>
            </div>
            <div>
              <dt>تاریخ</dt>
              <dd>{date ? prettyDate(date) : "انتخاب نشده"}</dd>
            </div>
            <div>
              <dt>ساعت</dt>
              <dd>
                {time
                  ? time.replace(/\d/g, (d) => faNumber(Number(d)))
                  : "انتخاب نشده"}
              </dd>
            </div>
          </dl>
          {storageError && (
            <p className="booking-storage-warning">
              ذخیره‌سازی مرورگر در دسترس نیست؛ ثبت درخواست ممکن است انجام نشود.
            </p>
          )}
          <button type="submit" className="booking-primary">
            ثبت درخواست نوبت ←
          </button>
          <p className="booking-summary-note">
            شماره تماس و توضیحات فقط در حافظه همین صفحه‌اند؛ با خروج از آن پاک
            می‌شوند. ساعت انتخابی به‌صورت محلی ذخیره می‌شود.
          </p>
        </aside>
      </form>
    </main>
  );
}
