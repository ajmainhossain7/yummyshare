import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/features/home/HeroSection';
import { FeaturedRecipesSection } from '@/features/home/FeaturedRecipesSection';
import { CategoriesSection } from '@/features/home/CategoriesSection';
import { WhyChooseSection } from '@/features/home/WhyChooseSection';
import { StatisticsSection } from '@/features/home/StatisticsSection';
import { TestimonialsSection } from '@/features/home/TestimonialsSection';
import { FAQSection } from '@/features/home/FAQSection';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Featured Recipes */}
        <FeaturedRecipesSection />

        {/* 4. Categories Section */}
        <CategoriesSection />

        {/* 5. Why Choose Section */}
        <WhyChooseSection />

        {/* 6. Live Statistics Chart Section */}
        <StatisticsSection />

        {/* 7. Testimonials Section */}
        <TestimonialsSection />

        {/* 8. FAQ Section */}
        <FAQSection />
      </main>

      {/* 9. Footer (Includes 9. Newsletter & 10. Footer info) */}
      <Footer />
    </div>
  );
}
