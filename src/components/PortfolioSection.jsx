import React from "react";
import BeforeAfterSlider from "./BeforeAfterSlider.jsx";
export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="portfolio reveal"
      aria-labelledby="portfolio-title"
    >
      <div className="portfolio-heading">
        <span />
        <h2 id="portfolio-title">تغییر یک لبخند، شروع یک حس خوب</h2>
        <span />
      </div>
      <p className="portfolio-subtitle">مقایسه قبل و بعد از درمان</p>
      <div className="portfolio-grid">
        <BeforeAfterSlider
          id="orthodontics-comparison"
          title="ارتودنسی دندان"
          before={`${import.meta.env.BASE_URL}images/ortho-before.webp`}
          after={`${import.meta.env.BASE_URL}images/ortho-after.webp`}
          description="مرتب‌شدن دندان‌ها و هماهنگی لبخند"
        />
        <BeforeAfterSlider
          id="whitening-comparison"
          title="بلیچینگ و سفید کردن دندان"
          before={`${import.meta.env.BASE_URL}images/whitening-before.webp`}
          after={`${import.meta.env.BASE_URL}images/whitening-after.webp`}
          description="لبخندی روشن‌تر با رنگ طبیعی دندان"
        />
      </div>
      <p className="portfolio-disclaimer">
        تصاویر نمایشی هستند و نتیجه واقعی درمان بیماران را نشان نمی‌دهند.
      </p>
    </section>
  );
}
