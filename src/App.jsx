import React, { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import BookingBanner from "./components/BookingBanner.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import WhyClinicSection from "./components/WhyClinicSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import Footer from "./components/Footer.jsx";
import BookingPage from "./booking/BookingPage.jsx";
import LoginPage from "./account/LoginPage.jsx";
import Dashboard from "./account/Dashboard.jsx";
import { readSession, SESSION_KEY } from "./account/storage.js";
import ContactPage from "./contact/ContactPage.jsx";
import AboutPage from "./about/AboutPage.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";
export default function App() {
  const [route, setRoute] = useState(() =>
    typeof window !== "undefined" ? window.location.hash : "",
  );
  const [profile, setProfile] = useState(readSession);
  useEffect(() => {
    const update = () => {
      setRoute(window.location.hash);
      setProfile(readSession());
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const isBooking = route === "#/booking",
    isAccount = route === "#/account" || route === "#/login",
    isAbout = route === "#/about",
    isContact = route === "#/contact";
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = /^#[a-z-]+$/.test(window.location.hash)
        ? document.getElementById(window.location.hash.slice(1))
        : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [isBooking, isAccount, isAbout, isContact]);
  useScrollReveal(
    !isBooking && !isAccount
      ? isAbout
        ? "about"
        : isContact
          ? "contact"
          : "home"
      : false,
  );
  const openBooking = () => {
    window.location.hash = "/booking";
  };
  if (isBooking) return <BookingPage />;
  if (isAbout) return <AboutPage onBook={openBooking} />;
  if (isContact) return <ContactPage onBook={openBooking} />;
  if (isAccount)
    return profile ? (
      <Dashboard
        profile={profile}
        onProfile={setProfile}
        onLogout={() => {
          sessionStorage.removeItem(SESSION_KEY);
          setProfile(null);
        }}
      />
    ) : (
      <LoginPage
        onLogin={(p) => {
          setProfile(p);
          window.location.hash = "/account";
        }}
      />
    );
  return (
    <>
      <HeroSection onBook={openBooking} />
      <main>
        <ServicesSection />
        <AboutSection onBook={openBooking} />
        <WhyClinicSection />
        <PortfolioSection />
        <TestimonialsSection />
        <FaqSection />
        <BookingBanner onBook={openBooking} />
      </main>
      <Footer />
    </>
  );
}
