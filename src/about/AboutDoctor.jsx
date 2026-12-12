import React from "react";
import { Tooth } from "../components/Icons.jsx";
export default function AboutDoctor({ onBook }) {
  return (
    <section
      className="about-page-doctor reveal"
      aria-labelledby="about-page-doctor-title"
    >
      <div className="about-page-portrait">
        <img
          src={`${import.meta.env.BASE_URL}images/doctor.webp`}
          width="800"
          height="900"
          alt="تصویر نمایشی پزشک کلینیک"
          loading="lazy"
        />
      </div>
      <div>
        <span className="about-page-kicker">
          <Tooth /> آشنایی با پزشک
        </span>
        <h2 id="about-page-doctor-title">
          پشت هر لبخند،
          <br />
          یک همراهی دقیق است.
        </h2>
        <h3>دکتر سارا حسینی</h3>
        <p>
          گفت‌وگوی روشن و توجه به نگرانی‌های مراجعه‌کننده، نقطه شروع تجربه‌ای
          آرام از دندانپزشکی است. پیش از انتخاب روش درمان، فرصت دارید
          سوال‌هایتان را مطرح کنید و درباره مسیر پیشنهادی بیشتر بدانید.
        </p>
        <p className="about-page-data-note">
          نام و تصویر پزشک در این نسخه نمایشی‌اند. سوابق حرفه‌ای، مدارک و شماره
          نظام پزشکی پس از دریافت اطلاعات تأییدشده تکمیل می‌شوند.
        </p>
        <button className="account-primary" type="button" onClick={onBook}>
          انتخاب وقت معاینه ←
        </button>
      </div>
    </section>
  );
}
