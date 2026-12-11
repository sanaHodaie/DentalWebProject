import React, { useState } from "react";
import { faqItems } from "../data/faq.js";
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section
      className="faq-section reveal"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="faq-intro">
        <span className="faq-eyebrow">پاسخ‌های روشن، انتخابی آگاهانه</span>
        <h2 id="faq-title">سوالات متداول</h2>
        <p>
          پیش از شروع، بیشتر بدانید.
          <br />
          پاسخ چند پرسش رایج را اینجا بخوانید.
        </p>
        <a href="#booking-banner">
          آماده رزرو هستید؟ <span aria-hidden="true">←</span>
        </a>
      </div>
      <div className="faq-list">
        {faqItems.map((item, index) => (
          <article
            className={`faq-item${openIndex === index ? " is-open" : ""}`}
            key={item.question}
          >
            <h3 className="faq-question">
              <button
                className="faq-trigger"
                type="button"
                id={`faq-question-${index}`}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              >
                <span className="faq-number" aria-hidden="true">
                  {new Intl.NumberFormat("fa-IR", {
                    minimumIntegerDigits: 2,
                  }).format(index + 1)}
                </span>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq-panel"
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              inert={openIndex !== index}
            >
              <div className="faq-panel-inner">
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
