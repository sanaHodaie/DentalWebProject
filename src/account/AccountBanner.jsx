import React from "react";
export default function AccountBanner({ name }) {
  return (
    <section className="account-banner" aria-labelledby="account-banner-title">
      <div className="account-banner-copy">
        <span className="account-banner-kicker">فضای شخصی لبخند شما</span>
        <p className="account-banner-welcome">{name} عزیز، خوش آمدید</p>
        <h1 id="account-banner-title">
          لبخندتان را
          <br />
          <span>به فردا نسپارید.</span>
        </h1>
        <p className="account-banner-description">
          یک قرار کوچک برای حال خوب شما.
          <br />
          نوبت بعدی و مسیر مراقبت از لبخندتان را همین‌جا مدیریت کنید.
        </p>
        <a className="account-primary" href="#/booking">
          وقتِ لبخند تازه است <span aria-hidden="true">←</span>
        </a>
        <span className="account-banner-caption">
          مراقبت با دقت، همراهی با آرامش
        </span>
      </div>
      <img
        className="account-banner-photo"
        src={`${import.meta.env.BASE_URL}images/account-smile.webp`}
        width="1600"
        height="900"
        alt="لبخند زیبا در محیط آرام کلینیک دندانپزشکی"
        decoding="async"
        fetchPriority="high"
      />
    </section>
  );
}
