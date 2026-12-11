import React from "react";
import { Tooth } from "./Icons.jsx";

const benefits = [
  {
    label: "کیفیت و دقت بالا",
    detail: "در درمان",
    icon: "M3 9 7 4h10l4 5-9 12L3 9Zm0 0h18M7 4l5 17 5-17",
  },
  {
    label: "مواد و تجهیزات",
    detail: "مدرن و استاندارد",
  },
  {
    label: "تیم حرفه‌ای",
    detail: "و دلسوز",
    icon: "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 12v-2a6 6 0 0 1 12 0v2H6ZM6 7a2.5 2.5 0 0 0 0 5m12-5a2.5 2.5 0 0 1 0 5M5 14a4 4 0 0 0-3 4v1h2m15-5a4 4 0 0 1 3 4v1h-2",
  },
  {
    label: "محیط آرام، تمیز",
    detail: "و ایمن",
    icon: "M5 20c1.5-5 5.5-9 11-12M6.5 16.5C2.5 12 6 5 13 5c3.5 0 6-.8 8-2-.5 7-3.5 14-10.5 14-1.6 0-2.9-.2-4-.5Z",
  },
];

export default function WhyClinicSection() {
  return (
    <section
      className="reveal group mx-auto my-6 w-[92%] max-w-[1320px] rounded-[26px] bg-[radial-gradient(ellipse_at_50%_0%,#fbfdff,#eaf3fa)] px-3 py-5 min-[821px]:my-8 min-[821px]:px-6"
      aria-labelledby="why-clinic-title"
    >
      <div className="mb-4 flex items-center justify-center gap-3 text-[#102b40]">
        <span
          aria-hidden="true"
          className="h-px w-[clamp(18px,5vw,58px)] bg-[linear-gradient(to_left,#389caf,transparent)]"
        />
        <h2
          id="why-clinic-title"
          className="text-center text-[clamp(18px,2.1vw,28px)] font-extrabold"
        >
          چرا کلینیک لبخند نو؟
        </h2>
        <span
          aria-hidden="true"
          className="h-px w-[clamp(18px,5vw,58px)] bg-[linear-gradient(to_right,#389caf,transparent)]"
        />
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 min-[821px]:grid-cols-4 min-[821px]:gap-4">
        {benefits.map(({ label, detail, icon }, index) => (
          <li
            key={label}
            style={{ "--benefit-delay": `${index * 2.5}s` }}
            className="flex min-w-0 items-center gap-2 rounded-[18px] border border-white/80 bg-[linear-gradient(145deg,#ffffffb3,#c6deec80)] px-2 py-2.5 text-[#102b40] shadow-[inset_0_1px_0_#fff,0_5px_16px_#164b6c15] backdrop-blur-md group-[.visible]:motion-safe:animate-clinic-benefit min-[981px]:gap-3 min-[981px]:px-3"
          >
            <span
              aria-hidden="true"
              className="grid size-[clamp(30px,5vw,54px)] shrink-0 place-items-center rounded-[32%] bg-[#dbeef6d4] text-[#13788a] [&>svg]:size-[62%]!"
            >
              {icon ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={icon} />
                </svg>
              ) : (
                <Tooth />
              )}
            </span>
            <p className="text-[clamp(11px,1.3vw,16px)] leading-[1.65] font-semibold">
              {label}
              <br />
              {detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
