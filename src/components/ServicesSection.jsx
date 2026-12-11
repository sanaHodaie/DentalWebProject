import React from "react";
import { Tooth } from "./Icons.jsx";
import ServiceCard from "./ServiceCard.jsx";
import { services } from "../data/services.js";
export default function ServicesSection() {
  return (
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
        {services.map((service, index) => (
          <ServiceCard key={service.image} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
