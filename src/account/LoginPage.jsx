import React, { useState } from "react";
import { Tooth } from "../components/Icons.jsx";
import { normalizeDigits } from "../booking/calendar.js";
import { SESSION_KEY, demoIdentity } from "./storage.js";
export default function LoginPage({ onLogin }) {
  const [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const p = normalizeDigits(phone).replace(/[\s-]/g, "");
    if (name.trim().length < 3 || !/^09\d{9}$/.test(p)) {
      setError("نام کامل و شماره موبایل معتبر ۱۱ رقمی وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      const profile = {
        id: await demoIdentity(p),
        name: name.trim(),
        phone: p,
      };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(profile));
      onLogin(profile);
    } catch {
      setError("ذخیره‌سازی مرورگر در دسترس نیست؛ دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="account-login">
      <a className="account-back" href="#home">
        بازگشت به سایت ←
      </a>
      <div className="account-login-shell">
        <section className="account-login-story">
          <a href="#home" className="account-logo">
            <Tooth />
            لبخند نو
          </a>
          <span className="account-kicker">فضای شخصی لبخند شما</span>
          <h1>
            همراه شما،
            <br />
            در مسیر <em>لبخندی سالم‌تر</em>
          </h1>
          <p>
            نوبت‌ها، تجربه‌ها و اطلاعاتتان؛
            <br />
            همه در یک جای آرام و مرتب.
          </p>
          <ul>
            <li>مشاهده و مدیریت نوبت‌های خود</li>
            <li>ثبت و ویرایش تجربه مراجعه</li>
            <li>دسترسی آسان به اطلاعات پروفایل</li>
          </ul>
          <div className="account-story-art">
            <Tooth />
            <span>هر لبخند، یک داستان تازه</span>
          </div>
        </section>
        <section className="account-login-form">
          <span className="account-kicker">خوش آمدید</span>
          <h2>ورود به حساب کاربری</h2>
          <p>برای مشاهده نسخه نمایشی پنل، اطلاعات خود را وارد کنید.</p>
          <form onSubmit={submit} noValidate>
            <label>
              نام و نام خانوادگی
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength="80"
                placeholder="نام کامل شما"
                required
              />
            </label>
            <label>
              شماره موبایل
              <input
                type="tel"
                dir="ltr"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength="16"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                required
              />
            </label>
            {error && (
              <p className="account-error" role="alert">
                {error}
              </p>
            )}
            <button className="account-primary" disabled={busy}>
              {busy ? "در حال ورود…" : "ورود به پنل نمایشی ←"}
            </button>
          </form>
          <div className="account-demo">
            ورود نمایشی است؛ کد پیامکی ارسال نمی‌شود و مالکیت شماره بررسی
            نمی‌شود. اطلاعات را روی دستگاه مشترک وارد نکنید. برای ورود واقعی،
            اتصال به احراز هویت امن لازم است.
          </div>
        </section>
      </div>
    </main>
  );
}
