import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
  className,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  className?: string;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay, testimonials.length]);

  return (
    <div className={`max-w-sm md:max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-20 ${className || ''}`}>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <div className="relative h-80 w-full">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.src}
                className={`absolute inset-0 transition-all duration-500 ease-in-out origin-bottom ${
                  index === active
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-95 z-0"
                }`}
                style={{
                  transform: index === active
                    ? "translateY(0) rotate(0deg)"
                    : `translateY(20px) rotate(${Math.random() * 10 - 5}deg)`,
                }}
              >
                <img
                  src={testimonial.src}
                  alt={testimonial.name}
                  draggable={false}
                  className="h-full w-full rounded-3xl object-cover object-center shadow-2xl"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between flex-col py-4">
          <div
            key={active}
            className="transition-all duration-300 ease-in-out"
          >
            <h3 className="text-2xl font-bold text-white animate-fade-in">
              {testimonials[active].name}
            </h3>
            <p className="text-sm text-white/60 mt-2 animate-fade-in-delay">
              {testimonials[active].designation}
            </p>
            <p className="text-lg text-white/80 mt-8 leading-relaxed animate-fade-in-delay-2">
              {testimonials[active].quote}
            </p>
          </div>

          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700/50 flex items-center justify-center group transition-all duration-300 hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="h-5 w-5 text-white/80 group-hover:text-white transition-all duration-300 group-hover:-translate-x-1" />
            </button>
            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700/50 flex items-center justify-center group transition-all duration-300 hover:scale-110"
              aria-label="Next testimonial"
            >
              <ArrowRight className="h-5 w-5 text-white/80 group-hover:text-white transition-all duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
