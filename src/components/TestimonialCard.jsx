import React from "react";
export default function TestimonialCard({ review }) {
  return (
    <article className="testimonial-card" dir="rtl">
      <header className="testimonial-person">
        <span
          className={`testimonial-avatar avatar-${review.tone}`}
          aria-hidden="true"
        >
          {review.initials}
        </span>
        <div>
          <h3>{review.name}</h3>
          <span className="testimonial-stars" aria-label="۵ از ۵ ستاره">
            ★★★★★
          </span>
        </div>
      </header>
      <p>{review.text}</p>
    </article>
  );
}
