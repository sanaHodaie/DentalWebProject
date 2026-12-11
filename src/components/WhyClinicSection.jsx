import React from "react";
import { Tooth } from "./Icons.jsx";

const benefits = [
  {
    label: "کیفیت و دقت بالا",
    detail: "در درمان",
    icon: "M3 9 7 4h10l4 5-9 12L3 9Zm0 0h18M7 4l5 17 5-17",
  },
  {
    label: "مواد و تجهیزات",
    detail: "مدرن و استاندارد",
  },
  {
    label: "تیم حرفه‌ای",
    detail: "و دلسوز",
    icon: "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 12v-2a6 6 0 0 1 12 0v2H6ZM6 7a2.5 2.5 0 0 0 0 5m12-5a2.5 2.5 0 0 1 0 5M5 14a4 4 0 0 0-3 4v1h2m15-5a4 4 0 0 1 3 4v1h-2",
  },
  {
    label: "محیط آرام، تمیز",
    detail: "و ایمن",
    icon: "M5 20c1.5-5 5.5-9 11-12M6.5 16.5C2.5 12 6 5 13 5c3.5 0 6-.8 8-2-.5 7-3.5 14-10.5 14-1.6 0-2.9-.2-4-.5Z",
  },
];

export default function WhyClinicSection() {
  return (
    <section className="why-clinic reveal" aria-labelledby="why-clinic-title">
      <div className="why-clinic-heading">
        <span aria-hidden="true" className="why-heading-line" />
        <h2 id="why-clinic-title" className="why-clinic-title">
          چرا کلینیک لبخند نو؟
        </h2>
        <span aria-hidden="true" className="why-heading-line" />
      </div>
      <ul className="why-benefits">
        {benefits.map(({ label, detail, icon }, index) => (
          <li
            key={label}
            style={{
              "--benefit-delay": `${index * 2.5}s`,
              "--entry-delay": `${index * 130}ms`,
            }}
            className="why-benefit"
          >
            <span aria-hidden="true" className="why-benefit-icon">
              {icon ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={icon} />
                </svg>
              ) : (
                <Tooth />
              )}
            </span>
            <p className="why-benefit-label">
              {label}
              <br />
              {detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
