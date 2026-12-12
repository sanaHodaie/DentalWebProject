import React, { useRef } from "react";
import TestimonialCard from "./TestimonialCard.jsx";
import { testimonials } from "../data/testimonials.js";
function Arrow({ right = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={right ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export default function TestimonialsSection() {
  const track = useRef(null),
    viewport = useRef(null);
  function move(right) {
    const animation = track.current?.getAnimations()[0];
    if (animation) {
      animation.currentTime =
        Number(animation.currentTime ?? 0) +
        ((right ? 1 : -1) * 48000) / testimonials.length;
    } else {
      viewport.current?.scrollBy({
        left: right ? 300 : -300,
        behavior: "smooth",
      });
    }
  }
  return (
    <section
      id="testimonials"
      className="testimonials reveal"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-intro">
        <span className="testimonials-quote" aria-hidden="true">
          ❞
        </span>
        <h2 id="testimonials-title">نظر بیماران ما</h2>
        <p>تجربه افرادی که به ما اعتماد کرده‌اند</p>
        <span className="testimonials-demo">نظرات نمونه برای نمایش طراحی</span>
        <a className="review-account-link" href="#/account">
          ثبت نظر و مشاهده نوبت‌ها ←
        </a>
        <div className="testimonials-controls">
          <button
            type="button"
            aria-label="حرکت نظرات به راست"
            onClick={() => move(true)}
          >
            <Arrow right />
          </button>
          <button
            type="button"
            aria-label="حرکت نظرات به چپ"
            onClick={() => move(false)}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <div
        className="testimonials-viewport"
        ref={viewport}
        role="region"
        aria-label="نظرات نمونه بیماران"
        tabIndex="0"
      >
        <div className="testimonials-track" ref={track}>
          <div className="testimonials-group">
            {testimonials.map((review) => (
              <TestimonialCard review={review} key={review.id} />
            ))}
          </div>
          <div
            className="testimonials-group testimonials-duplicate"
            aria-hidden="true"
          >
            {testimonials.map((review) => (
              <TestimonialCard review={review} key={review.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
