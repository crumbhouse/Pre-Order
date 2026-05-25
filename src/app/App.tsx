import { useState, useRef, useCallback } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { BrandStats } from './components/sections/BrandStats';
import { ProductShowcase } from './components/sections/ProductShowcase';
import { WhyCrumbHouse } from './components/sections/WhyCrumbHouse';
import { IngredientStory } from './components/sections/IngredientStory';
import { MacroNutrition } from './components/sections/MacroNutrition';
import { FlavorShowcase } from './components/sections/FlavorShowcase';
import { SocialProof } from './components/sections/SocialProof';
import { PreOrder } from './components/sections/PreOrder';
import { EmailWaitlist } from './components/sections/EmailWaitlist';
import { Footer } from './components/sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const preorderRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const scrollToPreorder = useCallback(() => {
    preorderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div
      style={{
        backgroundColor: 'var(--crumb-bg)',
        minHeight: '100vh',
        fontFamily: 'Inter, sans-serif',
        overflowX: 'hidden',
      }}
    >
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
          background-color: var(--crumb-bg);
        }

        body {
          background-color: var(--crumb-bg) !important;
          color: var(--crumb-text);
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        ::selection {
          background: rgba(200, 169, 126, 0.25);
          color: var(--crumb-text);
        }

        ::-webkit-scrollbar {
          width: 6px;
          background: var(--crumb-bg);
        }

        ::-webkit-scrollbar-track {
          background: var(--crumb-bg);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(200, 169, 126, 0.2);
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(200, 169, 126, 0.4);
        }

        /* Input placeholder */
        input::placeholder {
          color: var(--crumb-text-muted) !important;
        }

        /* Section transition overlays */
        .section-transition {
          position: relative;
        }
        
        .section-transition::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: linear-gradient(to bottom, transparent, var(--crumb-bg));
          pointer-events: none;
          z-index: 1;
        }

        /* Smooth scroll for anchor links */
        a[href^="#"] {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Loading screen */}
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Main content */}
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.6s ease',
        }}
      >
        {/* Navigation */}
        <Navbar onPreOrderClick={scrollToPreorder} />

        {/* Hero */}
        <HeroSection onPreOrderClick={scrollToPreorder} />

        {/* Brand Stats */}
        <BrandStats />

        {/* Product Showcase */}
        <ProductShowcase />

        {/* Why Crumb House */}
        <WhyCrumbHouse />
        
        {/* Flavor Showcase */}
        <FlavorShowcase />

        {/* Ingredient Story */}
        <IngredientStory />

        {/* Macro Nutrition */}
        <MacroNutrition />


        {/* Social Proof */}
        <SocialProof />

        {/* Pre-Order Section */}
        <div ref={preorderRef}>
          <PreOrder />
        </div>

        {/* Email Waitlist */}
        <EmailWaitlist />

        {/* Footer */}
        <Footer onPreOrderClick={scrollToPreorder} />
      </div>
    </div>
  );
}