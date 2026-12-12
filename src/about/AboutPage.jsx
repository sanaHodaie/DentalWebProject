import ClinicPoster from "../components/ClinicPoster.jsx";
import React, { useEffect } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import AboutDoctor from "./AboutDoctor.jsx";
import { values, journey } from "./content.js";
import { services } from "../data/services.js";
import { faNumber } from "../booking/calendar.js";
export default function AboutPage({ onBook }) {
  useEffect(() => {
    const old = document.title;
    document.title = "درباره کلینیک لبخند نو | آشنایی با ما";
    return () => {
      document.title = old;
    };
  }, []);
  return (
    <>
      <div className="hero about-site-header">
        <Header onBook={onBook} />
      </div>
      <main className="about-page">
        <ClinicPoster
          id="about-intro-title"
          primary
          imageRight
          image="clinic-angle-right.webp"
          eyebrow="درباره ما"
          title={
            <>
              برای آرامش شما،
              <br />
              برای لبخند شما.
            </>
          }
          description="ما به تجربه‌ای فکر می‌کنیم که از اولین گفت‌وگو شروع می‌شود؛ با شنیدن نیازهای شما و انتخاب آگاهانه مسیر مراقبت از دندان."
          onBook={onBook}
        />
        <section className="about-page-intro reveal">
          <span className="about-page-kicker">نگاه ما به مراقبت</span>
          <h2>
            یک لبخند سالم،
            <br />
            از احساس اطمینان شروع می‌شود.
          </h2>
          <p>
            لبخند نو با هدف ایجاد تجربه‌ای آرام و قابل‌فهم از خدمات دندانپزشکی
            معرفی شده است. می‌خواهیم مراجعه‌کننده پیش از تصمیم‌گیری، فرصت شناخت
            خدمات، طرح پرسش و آشنایی با مسیر درمان را داشته باشد.
          </p>
          <div className="about-page-values">
            {values.map((v, i) => (
              <article key={v.title}>
                <span>{faNumber(i + 1)}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </section>
        <AboutDoctor onBook={onBook} />
        <section className="about-page-services reveal">
          <div>
            <span className="about-page-kicker">از مراقبت تا زیبایی</span>
            <h2>خدماتی برای نیازهای متفاوت شما</h2>
            <p>تشخیص نیاز به هر خدمت، پس از معاینه انجام می‌شود.</p>
          </div>
          <div className="about-page-services-grid">
            {services.map((s) => (
              <button type="button" onClick={onBook} key={s.image}>
                <span>{s.title}</span>
                <span aria-hidden="true">←</span>
              </button>
            ))}
          </div>
        </section>
        <section className="about-page-journey reveal">
          <span className="about-page-kicker">مسیر مراجعه شما</span>
          <h2>از اولین قرار تا مراقبت‌های بعدی</h2>
          <ol>
            {journey.map((j, i) => (
              <li key={j.title}>
                <span>{faNumber(i + 1)}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <ClinicPoster
          id="about-environment-title"
          image="clinic-angle-lounge.webp"
          eyebrow="محیط کلینیک"
          title={
            <>
              فضایی روشن،
              <br />
              برای تجربه‌ای آرام‌تر
            </>
          }
          description="زاویه‌ای دیگر از محیط نمایشی کلینیک؛ گالری واقعی محیط و تجهیزات پس از آماده‌شدن تصاویر تأییدشده جایگزین می‌شود."
          onBook={onBook}
        >
          <a className="account-primary" href="#faq">
            پرسشی دارید؟ سوالات متداول ←
          </a>
        </ClinicPoster>
        <section className="about-page-cta reveal">
          <div>
            <span className="about-page-kicker">قدم بعدی شما</span>
            <h2>برای لبخندتان وقت بگذارید.</h2>
            <p>خدمات را بشناسید و یک زمان مناسب برای مراجعه انتخاب کنید.</p>
          </div>
          <button className="account-primary" type="button" onClick={onBook}>
            رزرو نوبت آنلاین ←
          </button>
        </section>
      </main>
      <Footer />
    </>
  );
}
