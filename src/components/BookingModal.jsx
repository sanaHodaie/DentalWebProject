import React, { useState } from "react";
import { Tooth } from "./Icons.jsx";
export default function BookingModal({ onClose }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="رزرو نوبت"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close" onClick={onClose} aria-label="بستن">
          ×
        </button>
        <Tooth />
        <h2>{sent ? "درخواست نمایشی ثبت شد" : "یک قدم تا لبخند تازه"}</h2>
        <p>این فرم نمایشی است و به سامانه نوبت‌دهی متصل نیست.</p>
        {!sent && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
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
  );
}
