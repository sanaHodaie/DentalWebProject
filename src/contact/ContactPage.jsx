import React, { useEffect } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ClinicPoster from "../components/ClinicPoster.jsx";
export default function ContactPage({ onBook }) {
  useEffect(() => {
    const old = document.title;
    document.title = "تماس با ما | کلینیک لبخند نو";
    return () => {
      document.title = old;
    };
  }, []);
  return (
    <>
      <div className="hero contact-site-header">
        <Header onBook={onBook} />
      </div>
      <main className="contact-page">
        <ClinicPoster
          id="contact-page-title"
          primary
          imageRight
          image="clinic-angle-right.webp"
          eyebrow="تماس با ما"
          title={
            <>
              شروع یک گفت‌وگو،
              <br />
              شروع یک لبخند تازه.
            </>
          }
          description="برای انتخاب زمان مراجعه، آشنایی با خدمات و پیگیری درخواستتان، از مسیر مناسب با ما همراه شوید."
          onBook={onBook}
        />
        <section className="contact-methods reveal" aria-label="راه‌های ارتباط">
          <article>
            <span>۰۱</span>
            <h2>انتخاب وقت مراجعه</h2>
            <p>روز، ساعت و خدمت مورد نظر خود را در صفحه رزرو انتخاب کنید.</p>
            <button className="account-primary" onClick={onBook}>
              رزرو نوبت آنلاین ←
            </button>
          </article>
          <article>
            <span>۰۲</span>
            <h2>پیگیری درخواست‌ها</h2>
            <p>نوبت‌های ثبت‌شده در حساب نمایشی خود را ببینید و مدیریت کنید.</p>
            <a href="#/account">ورود به حساب کاربری ←</a>
          </article>
          <article>
            <span>۰۳</span>
            <h2>پاسخ به پرسش‌ها</h2>
            <p>
              برای آشنایی با نحوه مراجعه و امکانات سایت، پاسخ‌های متداول را
              بخوانید.
            </p>
            <a href="#faq">سوالات متداول ←</a>
          </article>
        </section>
        <p className="contact-data-note">
          تلفن، نشانی دقیق، مسیر نقشه و ساعت کاری واقعی پس از دریافت اطلاعات
          تأییدشده کلینیک در این بخش قرار می‌گیرند. رزرو فعلی نمایشی است.
        </p>
        <ClinicPoster
          id="contact-environment-title"
          image="clinic-angle-lounge.webp"
          eyebrow="از نزدیک آشنا شویم"
          title={
            <>
              فضایی برای آرامش،
              <br />
              فرصتی برای لبخند.
            </>
          }
          description="پیش از مراجعه، با محیط و خدمات لبخند نو آشنا شوید. تصاویر فعلی نمونه‌های نمایشی‌اند و گالری واقعی کلینیک بعداً تکمیل می‌شود."
          onBook={onBook}
        >
          <a className="account-primary" href="#/about">
            آشنایی با کلینیک ←
          </a>
        </ClinicPoster>
      </main>
      <Footer />
    </>
  );
}
