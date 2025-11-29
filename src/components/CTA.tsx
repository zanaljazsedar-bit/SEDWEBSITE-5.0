import { useEffect, useRef, useState } from 'react';

function CTA() {
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const [loadSpline, setLoadSpline] = useState(false);

  useEffect(() => {
    const currentRef = splineContainerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loadSpline) {
            setLoadSpline(true);
          }
        });
      },
      { threshold: 0.1, rootMargin: '400px' }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [loadSpline]);

  return (
    <section className="py-24 border-t border-gray-800 relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-black">
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(96, 165, 250, 0.08)" strokeWidth="0.5"/>
            </pattern>
            <radialGradient id="cta-glow" cx="50%" cy="50%">
              <stop offset="0%" stopColor="rgba(96, 165, 250, 0.15)" />
              <stop offset="100%" stopColor="rgba(96, 165, 250, 0)" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
          <circle cx="50%" cy="50%" r="40%" fill="url(#cta-glow)" />
        </svg>
      </div>

      <div
        ref={splineContainerRef}
        className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none"
      >
        {!loadSpline && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        )}
        {loadSpline && (
          <div className="relative w-full h-full flex items-center justify-center scale-125">
            <spline-viewer
              url="https://prod.spline.design/ggLD0KE5jl4fEYRe/scene.splinecode"
              style={{ width: '100%', height: '100%', display: 'block' }}
            ></spline-viewer>
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/50" />

      <div className="relative max-w-[1000px] mx-auto px-8 text-center z-10">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Pripravljeni za Novo Spletno Stran?
        </h2>

        <p className="text-lg sm:text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto">
          Zgradimo nekaj močnega skupaj.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="/services.html"
            className="group relative px-12 py-5 bg-gradient-to-r from-[#60A5FA] to-[#3b82f6] text-black font-semibold tracking-wide overflow-hidden transition-all duration-300 w-full sm:w-auto text-center shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105"
          >
            <span className="relative z-10">Naše Storitve</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="/contact.html"
            className="group relative px-12 py-5 bg-transparent border-2 border-gray-700 text-gray-300 font-medium tracking-wide overflow-hidden transition-all duration-300 w-full sm:w-auto text-center hover:border-[#60A5FA] hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span className="relative z-10">Kontaktirajte Nas</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#60A5FA]/10 to-[#3b82f6]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </section>
  );
}

export default CTA;
