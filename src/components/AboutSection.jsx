import React from "react";
import { Tooth } from "./Icons.jsx";
export default function AboutSection({ onBook }) {
  return (
    <section className="about reveal" id="about">
      <div>
        <label>با آرامش لبخند بزنید</label>
        <h2>مراقب لبخند شما هستیم</h2>
        <p>
          در کلینیک لبخند نو، تجربه‌ای آرام از دندانپزشکی را با توجه به نیازهای
          شما فراهم می‌کنیم. از اولین مشاوره تا پایان درمان در کنارتان هستیم.
        </p>
        <button onClick={() => onBook()}>دریافت مشاوره ←</button>
      </div>
      <div className="stats">
        <Tooth />
        <strong>
          ۱۰+<small>سال تجربه و همراهی</small>
        </strong>
      </div>
    </section>
  );
}
