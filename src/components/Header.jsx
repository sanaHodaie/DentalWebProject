import React from "react";
import { useState } from "react";
import { Tooth } from "./Icons.jsx";
export default function Header({ onBook }) {
  const [menu, setMenu] = useState(false);
  return (
    <header>
      <a className="brand" href="#home">
        <Tooth />
        <span>
          <small>کلینیک دندانپزشکی</small>
          <b>لبخند نو</b>
        </span>
      </a>
      <nav aria-label="ناوبری اصلی" className={menu ? "open" : ""}>
        {[
          "خانه",
          "خدمات",
          "درباره ما",
          "مقالات",
          "سوالات متداول",
          "تماس با ما",
        ].map((x, i) => (
          <a
            style={{ "--nav-delay": `${i * 65}ms` }}
            href={
              "#" +
              ["home", "services", "about", "articles", "faq", "contact"][i]
            }
            onClick={() => setMenu(false)}
            key={x}
          >
            <span className="nav-label relative inline-block">{x}</span>
          </a>
        ))}
      </nav>
      <button onClick={() => onBook()}>▦ رزرو نوبت آنلاین</button>
      <button
        className="menu"
        aria-expanded={menu}
        onClick={() => setMenu(!menu)}
        aria-label="فهرست"
      >
        ☰
      </button>
    </header>
  );
}
