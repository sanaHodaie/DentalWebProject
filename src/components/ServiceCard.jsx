import React from "react";
import { CardArrow } from "./Icons.jsx";
export default function ServiceCard({ service, index }) {
  return (
    <a
      className={`card card-${service.image} reveal`}
      style={{ transitionDelay: index * 60 + "ms" }}
      href="#contact"
    >
      <img
        width="480"
        height="520"
        loading="lazy"
        decoding="async"
        src={`${import.meta.env.BASE_URL}images/${service.image}.webp`}
        alt={service.title}
      />
      <div>
        <h3>
          {service.lines.map((line) => (
            <span className="service-label-line" key={line}>
              {line}
            </span>
          ))}
        </h3>
        <span className="service-arrow" aria-hidden="true">
          <CardArrow />
        </span>
      </div>
    </a>
  );
}
