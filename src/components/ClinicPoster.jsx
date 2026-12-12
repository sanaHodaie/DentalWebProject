import React from "react";
export default function ClinicPoster({
  id,
  title,
  eyebrow,
  description,
  image,
  imageRight = false,
  primary = false,
  onBook,
  children,
}) {
  const Heading = primary ? "h1" : "h2";
  return (
    <section
      className={`clinic-poster${imageRight ? " image-right" : ""}${primary ? " primary-poster" : " reveal"}`}
      aria-labelledby={id}
    >
      <img
        className="clinic-poster-photo"
        src={`${import.meta.env.BASE_URL}images/${image}`}
        width="1600"
        height="900"
        alt="زاویه دیگری از محیط نمایشی کلینیک دندانپزشکی"
        loading={primary ? "eager" : "lazy"}
        fetchPriority={primary ? "high" : "auto"}
        decoding="async"
      />
      <div className="clinic-poster-copy">
        {primary && (
          <a href="#home" className="clinic-poster-breadcrumb">
            خانه / {eyebrow}
          </a>
        )}
        <span className="about-page-kicker">{eyebrow}</span>
        <Heading id={id}>{title}</Heading>
        <p>{description}</p>
        {children || (
          <button className="account-primary" type="button" onClick={onBook}>
            انتخاب وقت مناسب ←
          </button>
        )}
      </div>
    </section>
  );
}
