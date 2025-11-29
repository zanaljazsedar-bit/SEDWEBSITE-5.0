import { useEffect, useRef, useState } from 'react';

interface HeroProps {
  mousePosition: { x: number; y: number };
}

function Hero({ mousePosition }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const [loadSpline, setLoadSpline] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const binaryChars = '01';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    let animationFrame: number;

    const drawBinaryRain = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "Courier New", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = binaryChars[Math.floor(Math.random() * binaryChars.length)];

        const opacity = Math.random() * 0.15 + 0.05;
        ctx.fillStyle = `rgba(96, 165, 250, ${opacity})`;

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrame = requestAnimationFrame(drawBinaryRain);
    };

    drawBinaryRain();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadSpline(true);
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 bg-[#0a0a0a]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      <div
        ref={splineContainerRef}
        className="absolute inset-0 w-full h-full flex items-center justify-center opacity-20 pointer-events-none"
      >
        {!loadSpline && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        )}
        {loadSpline && (
          <spline-viewer
            url="https://prod.spline.design/ggLD0KE5jl4fEYRe/scene.splinecode"
            style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
          ></spline-viewer>
        )}
      </div>

      <div className="relative z-10 w-full max-w-[1200px] px-6 sm:px-8">
        <div className="text-center space-y-8">
          <h1 className="text-base sm:text-lg md:text-xl lg:text-3xl xl:text-4xl font-bold tracking-tight leading-tight text-white max-w-xl mx-auto px-2">
            Profesionalne Spletne Strani za Vaše Podjetje
          </h1>

          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-400 font-light leading-relaxed max-w-[700px] mx-auto px-6">
            Gradimo sodobne, zmogljive spletne strani, ki privabljajo stranke in dvigujejo vašo blagovno znamko. Od osnovnih predstavitvenih strani do kompleksnih spletnih aplikacij.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <a href="/services.html" className="hero-cta-primary group px-10 py-5 border-2 border-[#60A5FA] bg-transparent text-[#60A5FA] font-medium tracking-wide hover:bg-[#60A5FA] hover:text-black transition-all duration-300 w-full sm:w-auto text-center">
              Naše Storitve
            </a>

            <a href="/contact.html" className="hero-cta-secondary px-10 py-5 border border-gray-700 bg-transparent text-gray-300 font-light tracking-wide hover:border-[#60A5FA] hover:text-[#60A5FA] transition-all duration-300 w-full sm:w-auto text-center">
              Kontaktirajte Nas
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-[#60A5FA]/10 rounded-full blur-3xl top-0 left-0"
          style={{
            transform: `translate(${mousePosition.x - 192}px, ${mousePosition.y - 192}px)`,
            willChange: 'transform',
          }}
        />
      </div>
    </section>
  );
}

export default Hero;
