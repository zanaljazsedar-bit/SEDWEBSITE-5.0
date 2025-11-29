import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import ProblemAgitation from './components/ProblemAgitation';
import Solution from './components/Solution';
import Results from './components/Results';
import Packages from './components/Packages';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updatePosition = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        currentX += dx * 0.1;
        currentY += dy * 0.1;
        setMousePosition({ x: currentX, y: currentY });
      }

      rafId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden">
      {/* Vertical grid lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="h-full w-full grid grid-cols-12 gap-0">
          {[...Array(13)].map((_, i) => (
            <div key={i} className="border-r border-gray-800/40" />
          ))}
        </div>
      </div>

      {/* Scanline effect */}
      <div className="scanline" />

      {/* Main content */}
      <div className="relative z-10">
        <Header />
        <Hero mousePosition={mousePosition} />
        <Partners />
        <ProblemAgitation />
        <Solution />
        <Results />
        <Packages />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;
