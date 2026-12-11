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
import useScrollReveal from "./hooks/useScrollReveal.js";
export default function App() {
  const [isBooking, setIsBooking] = useState(
    () => typeof window !== "undefined" && window.location.hash === "#/booking",
  );
  useEffect(() => {
    const onHashChange = () =>
      setIsBooking(window.location.hash === "#/booking");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isBooking]);
  useScrollReveal(!isBooking);
  const openBooking = () => {
    window.location.hash = "/booking";
  };
  if (isBooking) return <BookingPage />;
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
