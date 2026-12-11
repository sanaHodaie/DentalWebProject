import React, { useState } from "react";
import HeroSection from "./components/HeroSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import WhyClinicSection from "./components/WhyClinicSection.jsx";
import ArticlesSection from "./components/ArticlesSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import Footer from "./components/Footer.jsx";
import BookingModal from "./components/BookingModal.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";
export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  useScrollReveal();
  const openBooking = () => setBookingOpen(true);
  return (
    <>
      <HeroSection onBook={openBooking} />
      <main>
        <ServicesSection />
        <AboutSection onBook={openBooking} />
        <WhyClinicSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ArticlesSection />
        <FaqSection />
        <Footer onBook={openBooking} />
      </main>
      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </>
  );
}
