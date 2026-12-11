import React from "react";
import { Tooth } from "./Icons.jsx";

export default function AboutSection({ onBook }) {
  return (
    <section className="about reveal" id="about" aria-labelledby="about-title">
      <article className="about-clinic">
        <img
          className="about-clinic-photo"
          src={`${import.meta.env.BASE_URL}images/about-clinic.webp`}
          width="900"
          height="600"
          alt="اتاق درمان کلینیک با صندلی دندانپزشکی آبی"
          loading="lazy"
          decoding="async"
        />
        <div className="about-clinic-copy">
          <p className="about-eyebrow">
            <span aria-hidden="true">→</span> درباره ما
          </p>
          <h2 id="about-title">کلینیک دندانپزشکی لبخند نو</h2>
          <p>
            کلینیک لبخند نو با مدیریت دکتر سارا حسینی، با بهره‌گیری از تجربه
            تخصصی، تکنولوژی روز و محیطی آرام، خدمات جامع دندانپزشکی را با
            بالاترین استانداردهای درمانی ارائه می‌دهد.
          </p>
          <details className="about-more">
            <summary>
              <span dir="ltr" aria-hidden="true">
                ›
              </span>{" "}
              بیشتر درباره ما
            </summary>
            <p>
              از اولین مشاوره تا پایان درمان در کنار شما هستیم و برای انتخاب
              مسیر درمان متناسب با نیازتان به شما کمک می‌کنیم.
            </p>
            <button type="button" onClick={onBook}>
              دریافت مشاوره
            </button>
          </details>
        </div>
      </article>
      <aside className="about-profile" aria-labelledby="about-doctor">
        <div className="about-portrait">
          <img
            src={`${import.meta.env.BASE_URL}images/doctor.webp`}
            width="700"
            height="900"
            alt="دکتر سارا حسینی"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-profile-copy">
          <span className="about-tooth" aria-hidden="true">
            <Tooth />
          </span>
          <h3 id="about-doctor">دکتر سارا حسینی</h3>
          <p>دندانپزشک و متخصص زیبایی و ترمیمی</p>
        </div>
        <p className="about-experience">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2" />
          </svg>
          <span>
            <bdi>۱۰+</bdi> سال سابقه فعالیت
          </span>
        </p>
      </aside>
    </section>
  );
}
