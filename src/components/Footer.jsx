import React from "react";
import { Tooth } from "./Icons.jsx";
export default function Footer({ onBook }) {
  return (
    <footer id="contact">
      <Tooth />
      <h2>لبخند تازه شما از اینجا شروع می‌شود</h2>
      <button onClick={() => onBook()}>رزرو نوبت آنلاین</button>
      <p>کلینیک دندانپزشکی لبخند نو · نسخه اولیه طراحی</p>
    </footer>
  );
}
