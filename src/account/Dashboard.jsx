import AccountBanner from "./AccountBanner.jsx";
import React, { useEffect, useState } from "react";
import { Tooth } from "../components/Icons.jsx";
import {
  BOOKING_KEY,
  prettyDate,
  readBookings,
  tehranClock,
  dateKey,
} from "../booking/calendar.js";
import { SESSION_KEY, REVIEWS_KEY, readReviews } from "./storage.js";
export default function Dashboard({ profile, onProfile, onLogout }) {
  const [tab, setTab] = useState("appointments"),
    [bookings, setBookings] = useState([]),
    [reviews, setReviews] = useState(() => readReviews()),
    [name, setName] = useState(profile.name),
    [rating, setRating] = useState(5),
    [text, setText] = useState(""),
    [message, setMessage] = useState(""),
    [cancel, setCancel] = useState(null);
  useEffect(() => {
    try {
      setBookings(readBookings());
    } catch {
      setMessage("خواندن نوبت‌ها ممکن نشد.");
    }
  }, []);
  const own = bookings
      .filter((b) => b.owner === profile.id)
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)),
    mine = reviews.find((r) => r.owner === profile.id);
  const clock = tehranClock();
  const future = (b) =>
    b.status !== "cancelled" &&
    (b.date > dateKey(clock.today) ||
      (b.date === dateKey(clock.today) &&
        Number(b.time.slice(0, 2)) * 60 + Number(b.time.slice(3)) >
          clock.minutes));
  function cancelBooking(ref) {
    try {
      const latest = readBookings().map((b) =>
        b.reference === ref && b.owner === profile.id
          ? { ...b, status: "cancelled" }
          : b,
      );
      localStorage.setItem(BOOKING_KEY, JSON.stringify(latest));
      setBookings(latest);
      setCancel(null);
      setMessage("نوبت نمایشی لغو شد و ساعت آن آزاد شد.");
    } catch {
      setMessage("لغو نوبت انجام نشد.");
    }
  }
  function saveReview(e) {
    e.preventDefault();
    if (text.trim().length < 10) {
      setMessage("لطفاً حداقل ۱۰ کاراکتر درباره تجربه خود بنویسید.");
      return;
    }
    try {
      const next = [
        ...readReviews().filter((r) => r.owner !== profile.id),
        {
          id: "review-" + profile.id,
          owner: profile.id,
          name: profile.name,
          text: text.trim(),
          rating,
          initials: profile.name
            .split(" ")
            .map((s) => s[0])
            .slice(0, 2)
            .join(" "),
          tone: "teal",
        },
      ];
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
      setReviews(next);
      setMessage(
        "نظر در همین مرورگر ذخیره شد؛ برای سایر کاربران منتشر نشده است.",
      );
    } catch {
      setMessage("ذخیره نظر ممکن نشد.");
    }
  }
  function removeReview() {
    try {
      const next = readReviews().filter((r) => r.owner !== profile.id);
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
      setReviews(next);
      setText("");
      setMessage("نظر نمایشی حذف شد.");
    } catch {
      setMessage("حذف نظر انجام نشد.");
    }
  }
  return (
    <main className="account-dashboard">
      <div className="account-top">
        <a className="account-logo" href="#home">
          <Tooth />
          لبخند نو
        </a>
        <a href="#home">بازگشت به سایت ←</a>
      </div>
      <AccountBanner name={profile.name} />
      <p className="account-demo">
        پنل نمایشی · اطلاعات فقط در همین مرورگر نگه‌داری می‌شوند. ورود امن، نوبت
        قطعی کلینیک و انتشار عمومی نظرات هنوز فعال نیستند.
      </p>
      <div className="account-layout">
        <aside className="account-sidebar">
          <div className="account-avatar">{profile.name.trim()[0]}</div>
          <strong>{profile.name}</strong>
          <span dir="ltr">{profile.phone}</span>
          <div role="tablist" aria-label="بخش‌های حساب">
            {[
              ["appointments", "نوبت‌های من"],
              ["reviews", "نظر من"],
              ["profile", "اطلاعات پروفایل"],
            ].map(([id, label]) => (
              <button
                type="button"
                role="tab"
                id={"tab-" + id}
                aria-controls={"panel-" + id}
                aria-selected={tab === id}
                key={id}
                onClick={() => {
                  setTab(id);
                  setMessage("");
                  if (id === "reviews") {
                    setText(mine?.text || "");
                    setRating(mine?.rating || 5);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="account-logout" onClick={onLogout}>
            خروج از حساب
          </button>
        </aside>
        <section
          className="account-content"
          role="tabpanel"
          id={"panel-" + tab}
          aria-labelledby={"tab-" + tab}
        >
          {message && (
            <p className="account-message" role="status">
              {message}
            </p>
          )}
          {tab === "appointments" && (
            <>
              <div className="account-stats">
                <div>
                  <strong>{own.length}</strong>
                  <span>کل نوبت‌ها</span>
                </div>
                <div>
                  <strong>{own.filter(future).length}</strong>
                  <span>نوبت پیش رو</span>
                </div>
                <div>
                  <strong>
                    {own.filter((b) => b.status === "cancelled").length}
                  </strong>
                  <span>لغوشده</span>
                </div>
              </div>
              <h2>تاریخچه نوبت‌های شما</h2>
              {own.length ? (
                own.map((b) => (
                  <article className="account-appointment" key={b.reference}>
                    <div>
                      <span
                        className={
                          "account-status " + (future(b) ? "upcoming" : "")
                        }
                      >
                        {b.status === "cancelled"
                          ? "لغوشده"
                          : future(b)
                            ? "پیش رو"
                            : "گذشته"}
                      </span>
                      <h3>{b.service || "معاینه دندانپزشکی"}</h3>
                      <p>
                        {prettyDate(new Date(b.date + "T00:00:00Z"))} · ساعت{" "}
                        <bdi>{b.time}</bdi>
                      </p>
                      <small dir="ltr">{b.reference}</small>
                    </div>
                    {future(b) &&
                      (cancel === b.reference ? (
                        <div className="account-cancel-confirm">
                          <p>این نوبت لغو شود؟</p>
                          <button onClick={() => cancelBooking(b.reference)}>
                            بله، لغو شود
                          </button>
                          <button onClick={() => setCancel(null)}>
                            انصراف
                          </button>
                        </div>
                      ) : (
                        <button
                          className="account-text-button"
                          onClick={() => setCancel(b.reference)}
                        >
                          لغو نوبت
                        </button>
                      ))}
                  </article>
                ))
              ) : (
                <div className="account-empty">
                  <Tooth />
                  <h3>هنوز نوبتی به این حساب وصل نشده</h3>
                  <p>
                    نوبت‌هایی که پس از ورود ثبت می‌کنید، اینجا نمایش داده
                    می‌شوند. نوبت‌های مهمان قبلی به حساب شما نسبت داده نمی‌شوند.
                  </p>
                  <a className="account-primary" href="#/booking">
                    انتخاب یک وقت مناسب ←
                  </a>
                </div>
              )}
            </>
          )}
          {tab === "reviews" && (
            <>
              <h2>
                {mine ? "ویرایش نظر شما" : "تجربه شما برای ما ارزشمند است"}
              </h2>
              <p className="account-muted">
                نظر فعلاً فقط در مرورگر خودتان قابل مشاهده است.
              </p>
              <form onSubmit={saveReview}>
                <fieldset className="account-rating">
                  <legend>امتیاز شما</legend>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n}>
                      <input
                        type="radio"
                        name="rating"
                        value={n}
                        checked={rating === n}
                        onChange={() => setRating(n)}
                      />
                      <span
                        className={n <= rating ? "filled" : ""}
                        aria-hidden="true"
                      >
                        ★
                      </span>
                      <span className="account-sr">{n} از ۵</span>
                    </label>
                  ))}
                </fieldset>
                <label>
                  متن نظر
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows="5"
                    maxLength="1000"
                    required
                    placeholder="از تجربه مراجعه خود برایمان بنویسید…"
                  />
                </label>
                <div className="account-form-actions">
                  <button className="account-primary">
                    {mine ? "ذخیره تغییرات" : "ثبت نظر نمایشی"}
                  </button>
                  {mine && (
                    <button
                      type="button"
                      className="account-text-button"
                      onClick={removeReview}
                    >
                      حذف نظر
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
          {tab === "profile" && (
            <>
              <h2>اطلاعات پروفایل</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (name.trim().length < 3) {
                    setMessage("نام کامل وارد کنید.");
                    return;
                  }
                  try {
                    const next = { ...profile, name: name.trim() };
                    sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
                    onProfile(next);
                    setMessage("پروفایل به‌روزرسانی شد.");
                  } catch {
                    setMessage("ذخیره پروفایل ممکن نشد.");
                  }
                }}
              >
                <label>
                  نام و نام خانوادگی
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength="80"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  شماره موبایل
                  <input value={profile.phone} disabled dir="ltr" />
                </label>
                <p className="account-muted">
                  برای استفاده از شماره دیگر، خارج شوید و دوباره وارد پنل نمایشی
                  شوید.
                </p>
                <button className="account-primary">ذخیره اطلاعات</button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
