// pages/HomePage.jsx
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import TeamSection from '../components/sections/TeamSection';
import StorySection from '../components/sections/StorySection';
import ServicesSection from '../components/sections/ServicesSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import PricingSection from '../components/sections/PricingSection';
import VideoSection from '../components/sections/VideoSection';
import FAQSection from '../components/sections/FAQSection';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <TeamSection />
      <StorySection />
      <ServicesSection />
      <TestimonialsSection />
      <PricingSection />
      <VideoSection />
      <FAQSection />
      <Footer />
    </>
  );
};

export default HomePage;