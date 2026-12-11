import React from "react";
import { Tooth } from "./Icons.jsx";
export default function BookingBanner({ onBook }) {
  return (
    <section
      id="booking-banner"
      className="booking-banner reveal"
      aria-labelledby="booking-banner-title"
    >
      <div className="booking-banner-copy">
        <span className="booking-banner-eyebrow">
          <Tooth /> یک قرار برای لبخند شما
        </span>
        <h2 id="booking-banner-title">
          وقتِ یک <span>لبخند تازه</span> است.
        </h2>
        <p>
          با یک معاینه شروع کنید؛
          <br />
          برای لبخندی سالم‌تر، همراه شما هستیم.
        </p>
        <button
          className="booking-banner-button"
          type="button"
          onClick={onBook}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="4" />
            <path d="M7 3v4m10-4v4M3 11h18m-13 4h3m3 0h2" />
          </svg>
          رزرو نوبت آنلاین<span aria-hidden="true">←</span>
        </button>
        <span className="booking-banner-note">مراقبت دقیق، تجربه‌ای آرام</span>
      </div>
      <div className="booking-banner-art" aria-hidden="true">
        <div className="booking-banner-orbit" />
        <img
          src={`${import.meta.env.BASE_URL}images/booking-tooth.webp`}
          width="650"
          height="650"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="booking-banner-spark">✦</span>
      </div>
    </section>
  );
}
