import React from 'react';
import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import Footer from './Footer';

const HomePage = () => {
  return (
    <div className="bg-gray-900 min-h-screen pt-28">
      <HeroSection />
      <ServicesSection />
      <Footer />
    </div>
  );
};

export default HomePage;



