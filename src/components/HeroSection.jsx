import React from "react";
import Header from "./Header.jsx";
import { FeatureIcon } from "./Icons.jsx";
export default function HeroSection({ onBook }) {
  return (
    <section className="hero" id="home">
      <Header onBook={onBook} />
      <div className="hero-body">
        <article>
          <p>کلینیک تخصصی دندانپزشکی لبخند نو</p>
          <h1>
            <span>لبخندی</span> سالم
            <br />و <span>زیبا</span> برای شما
          </h1>
          <p>
            ارائه دهنده‌ی خدمات تخصصی و مدرن
            <br />
            دندانپزشکی با تجهیزات پیشرفته
          </p>
          <div className="actions">
            <button onClick={() => onBook()}>▦ رزرو نوبت آنلاین</button>
            <a href="#services">
              مشاهده خدمات
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M7 5 L12 10 L7 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </article>
        <div className="doctor">
          <img
            width="700"
            height="900"
            fetchPriority="high"
            decoding="async"
            src={`${import.meta.env.BASE_URL}images/doctor.webp`}
            alt="پزشک کلینیک دندانپزشکی"
          />
        </div>
        <aside>
          {[
            [0, "تیم متخصص", "و با تجربه"],
            [1, "تجهیزات", "پیشرفته"],
            [2, "محیط آرام", "و بهداشتی"],
          ].map(([a, b, c]) => (
            <div
              className={`feature feature-${a}`}
              style={{ "--feature-index": a }}
              key={b}
            >
              <span className="feature-icon">
                <FeatureIcon type={a} />
              </span>
              <p>
                {b}
                <br />
                {c}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
