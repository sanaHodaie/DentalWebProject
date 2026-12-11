import React, { useEffect, useRef, useState, useId } from "react";
export default function StyledSelect({ label, value, onChange, options }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState(0);
  const root = useRef(null),
    trigger = useRef(null),
    id = useId();
  useEffect(() => {
    const close = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  useEffect(() => {
    if (open)
      root.current
        ?.querySelectorAll("[role=option]")
        [active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);
  function choose(index) {
    onChange(options[index].value);
    setOpen(false);
    trigger.current.focus();
  }
  function keyDown(e) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      setOpen(true);
      setActive((n) =>
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? options.length - 1
            : (n + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
              options.length,
      );
    } else if (open && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      choose(active);
    }
  }
  return (
    <div className="booking-select" ref={root}>
      <span id={id + "-label"} className="booking-field-label">
        {label}
      </span>
      <button
        ref={trigger}
        type="button"
        role="combobox"
        aria-autocomplete="none"
        aria-activedescendant={open ? id + "-" + active : undefined}
        className="booking-select-trigger"
        aria-labelledby={id + "-label " + id + "-value"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen(!open);
          setActive(
            Math.max(
              0,
              options.findIndex((o) => o.value === value),
            ),
          );
        }}
        onKeyDown={keyDown}
      >
        <span id={id + "-value"}>
          {options.find((o) => o.value === value)?.label || "انتخاب کنید"}
        </span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <ul
          id={id}
          role="listbox"
          aria-labelledby={id + "-label"}
          className="booking-select-options"
        >
          {options.map((option, i) => (
            <li
              id={id + "-" + i}
              key={option.value}
              role="option"
              aria-selected={value === option.value}
              className={active === i ? "active" : ""}
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {option.label}
              {value === option.value && <span aria-hidden="true">✓</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
