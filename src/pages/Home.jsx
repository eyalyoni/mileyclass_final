import React from 'react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import LandingHero from '@/components/landing/LandingHero';
import LandingAbout from '@/components/landing/LandingAbout';
import LandingFeaturedCars from '@/components/landing/LandingFeaturedCars';
import LandingHowItWorks from '@/components/landing/LandingHowItWorks';
import LandingWhyUs from '@/components/landing/LandingWhyUs';
import LandingLocation from '@/components/landing/LandingLocation';
import LandingContact from '@/components/landing/LandingContact';
import LandingFooter from '@/components/landing/LandingFooter';

export default function Home() {
  return (
    <div className="bg-[#0B0B0B]">
      <LandingNavbar />
      <main id="main-content">
        <LandingHero />
        <LandingAbout />
        <LandingFeaturedCars />
        <LandingHowItWorks />
        <LandingWhyUs />
        <LandingLocation />
        <LandingContact />
      </main>
      <LandingFooter />
    </div>
  );
}