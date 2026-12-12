import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

import "./styles/testimonials.css";

import "./styles/portfolio.css";

import "./styles/booking-banner.css";

import "./styles/footer.css";

import "./styles/faq.css";
import "./styles/about-clinic.css";

import "./booking/booking.css";

import "./booking/booking-header.css";

import "./account/account.css";
import "./styles/why-clinic.css";
import "./about/about.css";
import "./styles/accents.css";
import "./styles/clinic-posters.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
