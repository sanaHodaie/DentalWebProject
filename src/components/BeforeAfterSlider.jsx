import React, { useState } from "react";
export default function BeforeAfterSlider({
  id,
  title,
  before,
  after,
  description,
}) {
  const [position, setPosition] = useState(50);
  return (
    <article className="comparison-card">
      <div
        className="comparison-stage"
        style={{ "--comparison-position": `${position}%` }}
      >
        <img
          className="comparison-photo"
          src={before}
          width="900"
          height="506"
          alt={`قبل از ${title} — نمونه نمایشی`}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <img
          className="comparison-photo comparison-after"
          src={after}
          width="900"
          height="506"
          alt={`بعد از ${title} — نمونه نمایشی`}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <span
          className="comparison-tag comparison-tag-before"
          aria-hidden="true"
        >
          قبل
        </span>
        <span
          className="comparison-tag comparison-tag-after"
          aria-hidden="true"
        >
          بعد
        </span>
        <div className="comparison-divider" aria-hidden="true">
          <span>
            ‹<i />›
          </span>
        </div>
        <input
          className="comparison-range"
          id={id}
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`مقایسه قبل و بعد ${title}`}
          aria-valuetext={`${100 - position} درصد نتیجه بعد از درمان`}
        />
      </div>
      <div className="comparison-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <span>خط وسط را به چپ و راست بکشید</span>
      </div>
    </article>
  );
}
