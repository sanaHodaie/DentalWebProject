import React from "react";
import { Tooth } from "./Icons.jsx";
import { footerNavigation } from "../data/navigation.js";
function SocialIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
        </>
      ) : name === "telegram" ? (
        <>
          <path d="m21 3-4 18-6-5-4 3 1-7L21 3ZM8 12l-6-2 19-7M11 16l7-10" />
        </>
      ) : (
        <>
          <path
            fill="currentColor"
            stroke="none"
            d="M4.6 3.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM2.8 9h3.6v12H2.8V9Zm6 0h3.5v1.6h.1c.5-1 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.6v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H8.8V9Z"
          />
        </>
      )}
    </svg>
  );
}
export default function Footer() {
  const year = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    year: "numeric",
  }).format(new Date());
  return (
    <footer className="site-footer" id="contact">
      <svg
        className="footer-wave"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 39C180 4 288 48 510 42S880 54 1100 31 1300 15 1440 35V70H0Z" />
      </svg>
      <div className="footer-inner">
        <div className="footer-introduction">
          <a
            className="footer-brand"
            href="#home"
            aria-label="کلینیک لبخند نو — بازگشت به خانه"
          >
            <Tooth />
            <span>
              <small>کلینیک دندانپزشکی</small>
              <strong>لبخند نو</strong>
            </span>
          </a>
          <p className="footer-description">
            مراقبت از لبخند شما، با توجه و آرامش. از آشنایی با درمان‌ها تا
            انتخاب مسیر مراقبت از دندان، همراه شما هستیم.
          </p>
          <a className="footer-consult" href="#booking-banner">
            برای لبخندتان وقت بگذارید ←
          </a>
        </div>
        <nav className="footer-nav" aria-label="لینک‌های فوتر">
          <h3>دسترسی سریع</h3>
          {footerNavigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <nav
          className="footer-column footer-services"
          aria-label="خدمات دندانپزشکی"
        >
          <h3>خدمات ما</h3>
          {[
            "چکاپ و مراقبت دوره‌ای",
            "ایمپلنت دندان",
            "ارتودنسی دندان",
            "بلیچینگ و زیبایی",
            "ترمیم و روکش دندان",
          ].map((label) => (
            <a href="#services" key={label}>
              {label}
            </a>
          ))}
        </nav>
        <div className="footer-column footer-journal">
          <h3>
            مجله لبخند نو <small>به‌زودی</small>
          </h3>
          <p>دانستنی‌های کوچک برای لبخندی سالم‌تر</p>
          <ul>
            {[
              "راهنمای مراقبت از دندان",
              "آشنایی با روش‌های درمان",
              "نکات بهداشت دهان و دندان",
            ].map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
          <span className="footer-journal-note">
            مقالات و مطالب آموزشی در راه‌اند.
          </span>
        </div>
        <div className="footer-socials" aria-label="شبکه‌های اجتماعی">
          <span className="footer-social-hint">همراه لبخند نو باشید</span>
          <div>
            {[
              ["telegram", "تلگرام"],
              ["instagram", "اینستاگرام"],
              ["linkedin", "لینکدین"],
            ].map(([name, label]) => (
              <button
                type="button"
                className={`footer-social footer-social-${name}`}
                key={name}
                disabled
                aria-label={`${label} — آدرس به‌زودی اضافه می‌شود`}
                title={`${label} — به‌زودی`}
              >
                <SocialIcon name={name} />
              </button>
            ))}
          </div>
        </div>
        <p className="footer-copyright">
          © {year} تمامی حقوق برای کلینیک لبخند نو محفوظ است.
        </p>
      </div>
      <svg
        className="footer-bottom-wave"
        viewBox="0 0 1440 55"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 55C300 30 380 70 650 49S1000 0 1150 25 1330 30 1440 15V55Z" />
      </svg>
    </footer>
  );
}
