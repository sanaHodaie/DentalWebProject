import React from "react";
import { useState } from "react";
import { Tooth } from "./Icons.jsx";
import useActiveNavigation from "../hooks/useActiveNavigation.js";
import { navigation } from "../data/navigation.js";
export default function Header({ onBook }) {
  const [menu, setMenu] = useState(false);
  const active = useActiveNavigation();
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
            aria-current={active === item.href ? "page" : undefined}
            className={active === item.href ? "nav-active" : undefined}
            onClick={() => setMenu(false)}
            key={item.href}
          >
            <span className="nav-label relative inline-block">
              {item.label}
            </span>
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a className="header-account" href="#/account">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
          </svg>
          <span>حساب کاربری</span>
        </a>
        <button className="header-booking" onClick={() => onBook()}>
          ▦ رزرو نوبت آنلاین
        </button>
      </div>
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
