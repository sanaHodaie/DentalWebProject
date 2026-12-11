import { useState, useEffect } from "react";
const services = [
  "چکاپ و معاینه دوره‌ای",
  "ایمپلنت دندان",
  "ارتودنسی دندان",
  "بلیچینگ و سفید کردن دندان",
  "روکش و ترمیم دندان",
  "جراحی دندان و دندان عقل",
];
const photos = [
  "checkup",
  "implant",
  "braces",
  "whitening",
  "crown",
  "surgery",
];
function Tooth() {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M24 7C15-1 3 4 5 17c1 9 5 12 6 22 1 11 6 15 9 3l2-12c1-5 4-5 5 0l2 12c3 12 8 8 9-3 1-10 5-13 6-22C46 4 33-1 24 7Z" />
      <path d="m24 7 7 4" />
    </svg>
  );
}
function FeatureIcon({ type }) {
  if (type === 0) return <Tooth />;
  return (
    <svg
      viewBox="0 0 32 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {type === 1 ? (
        <>
          <path d="M16 3 28 8v9c0 8-7 13-12 16C11 30 4 25 4 17V8Z" />
          <path d="m10 17 4 4 8-9" />
        </>
      ) : (
        <path d="M16 30S3 22 3 13C3 4 13 3 16 11 19 3 29 4 29 13c0 9-13 17-13 17Z" />
      )}
    </svg>
  );
}
function CardArrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m12 5-5 5 5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default function App() {
  let [open, S] = useState(false),
    [sent, T] = useState(false),
    [menu, M] = useState(false);
  useEffect(() => {
    let o = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    );
    document.querySelectorAll(".reveal").forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, []);
  return (
    <>
      <section className="hero" id="home">
        <header>
          <a className="brand" href="#home">
            <Tooth />
            <span>
              <small>کلینیک دندانپزشکی</small>
              <b>لبخند نو</b>
            </span>
          </a>
          <nav aria-label="ناوبری اصلی" className={menu ? "open" : ""}>
            {[
              "خانه",
              "خدمات",
              "درباره ما",
              "مقالات",
              "سوالات متداول",
              "تماس با ما",
            ].map((x, i) => (
              <a
                style={{ "--nav-delay": `${i * 65}ms` }}
                href={
                  "#" +
                  ["home", "services", "about", "articles", "faq", "contact"][i]
                }
                onClick={() => M(false)}
                key={x}
              >
                {x}
              </a>
            ))}
          </nav>
          <button onClick={() => S(true)}>▦ رزرو نوبت آنلاین</button>
          <button
            className="menu"
            aria-expanded={menu}
            onClick={() => M(!menu)}
            aria-label="فهرست"
          >
            ☰
          </button>
        </header>
        <div className="hero-body">
          <article>
            <p>کلینیک تخصصی دندانپزشکی لبخند نو</p>
            <h1>
              لبخندی سالم
              <br />و زیبا برای شما
            </h1>
            <p>
              ارائه دهنده‌ی خدمات تخصصی و مدرن
              <br />
              دندانپزشکی با تجهیزات پیشرفته
            </p>
            <div className="actions">
              <button onClick={() => S(true)}>▦ رزرو نوبت آنلاین</button>
              <a href="#services">
                مشاهده خدمات{" "}
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="m8 5 5 5-5 5"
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
              src="/images/doctor.webp"
              alt="پزشک کلینیک دندانپزشکی"
            />
          </div>
          <aside>
            {[
              [0, "تیم متخصص", "و با تجربه"],
              [1, "تجهیزات", "پیشرفته"],
              [2, "محیط آرام", "و بهداشتی"],
            ].map(([a, b, c]) => (
              <div className={`feature feature-${a}`} key={b}>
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
      <main>
        <section className="services" id="services">
          <svg
            className="ridge"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 56 720 4 1440 56" />
          </svg>
          <div className="heading reveal">
            <div className="divider">
              <i />
              <Tooth />
              <i />
            </div>
            <h2>خدمات دندانپزشکی ما</h2>
            <p>ارائه طیف کامل خدمات درمانی، زیبایی و مراقبتی</p>
          </div>
          <div className="grid">
            {services.map((s, i) => (
              <a
                className={`card card-${photos[i]} reveal`}
                style={{ transitionDelay: i * 60 + "ms" }}
                href="#contact"
                key={s}
              >
                <img
                  width="480"
                  height="520"
                  loading="lazy"
                  decoding="async"
                  src={`/images/${photos[i]}.webp`}
                  alt={s}
                />
                <div>
                  <h3>{s}</h3>
                  <span>
                    <CardArrow />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="about reveal" id="about">
          <div>
            <label>با آرامش لبخند بزنید</label>
            <h2>مراقب لبخند شما هستیم</h2>
            <p>
              در کلینیک لبخند نو، تجربه‌ای آرام از دندانپزشکی را با توجه به
              نیازهای شما فراهم می‌کنیم. از اولین مشاوره تا پایان درمان در
              کنارتان هستیم.
            </p>
            <button onClick={() => S(true)}>دریافت مشاوره ←</button>
          </div>
          <div className="stats">
            <Tooth />
            <strong>
              ۱۰+<small>سال تجربه و همراهی</small>
            </strong>
          </div>
        </section>
        <section className="placeholder reveal" id="articles">
          <label>مجله لبخند نو</label>
          <h2>قدم‌های کوچک برای لبخندی سالم</h2>
          <p>
            به‌زودی راهنمای مراقبت از دندان و آشنایی با درمان‌ها را اینجا خواهید
            خواند.
          </p>
        </section>
        <section className="faq reveal" id="faq">
          <h2>سوالات متداول</h2>
          <details>
            <summary>چگونه نوبت رزرو کنم؟</summary>
            <p>از دکمه رزرو نوبت استفاده کنید. فرم فعلی نمایشی است.</p>
          </details>
          <details>
            <summary>آیا پیش از درمان مشاوره انجام می‌شود؟</summary>
            <p>برنامه درمان پس از معاینه و بررسی شرایط شما مشخص می‌شود.</p>
          </details>
        </section>
        <footer id="contact">
          <Tooth />
          <h2>لبخند تازه شما از اینجا شروع می‌شود</h2>
          <button onClick={() => S(true)}>رزرو نوبت آنلاین</button>
          <p>کلینیک دندانپزشکی لبخند نو · نسخه اولیه طراحی</p>
        </footer>
      </main>
      {open && (
        <div className="overlay" onClick={() => S(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="رزرو نوبت"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => S(false)}
              aria-label="بستن"
            >
              ×
            </button>
            <Tooth />
            <h2>{sent ? "درخواست نمایشی ثبت شد" : "یک قدم تا لبخند تازه"}</h2>
            <p>این فرم نمایشی است و به سامانه نوبت‌دهی متصل نیست.</p>
            {!sent && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  T(true);
                }}
              >
                <label>
                  نام و نام خانوادگی
                  <input required />
                </label>
                <label>
                  شماره تماس
                  <input type="tel" required pattern="[0-9۰-۹+ -]{10,15}" />
                </label>
                <button>ثبت درخواست</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
