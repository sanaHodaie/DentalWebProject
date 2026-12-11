import React from "react";
import { useState } from "react";
import { Tooth } from "./Icons.jsx";
import { navigation } from "../data/navigation.js";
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
        {navigation.map((item, i) => (
          <a
            style={{ "--nav-delay": `${i * 65}ms` }}
            href={item.href}
            onClick={() => setMenu(false)}
            key={item.href}
          >
            <span className="nav-label relative inline-block">
              {item.label}
            </span>
          </a>
        ))}
      </nav>
      <button className="header-booking" onClick={() => onBook()}>
        ▦ رزرو نوبت آنلاین
      </button>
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
