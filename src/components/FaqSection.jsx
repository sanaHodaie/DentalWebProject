import React from "react";

export default function FaqSection() {
  return (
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
  );
}
