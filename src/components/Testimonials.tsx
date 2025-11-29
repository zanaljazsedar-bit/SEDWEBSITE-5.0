import { AnimatedTestimonials } from './ui/animated-testimonials';

function Testimonials() {
  const testimonials = [
    {
      quote: "Naš AI klepetalni robot je avtomatiziral 70% povpraševanj strank—takoj smo razširili podporo strankam brez najemanja dodatnega osebja.",
      name: "Sara Novak",
      designation: "Izvršna direktorica, TechFlow Solutions",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    },
    {
      quote: "Spletna stran, ki so jo zgradili, je konvertirala 3x bolje kot naša stara. V 60 dneh smo opazili ogromno povečanje kvalificiranih potencialnih strank.",
      name: "Janez Horvat",
      designation: "Ustanovitelj, GrowthLabs",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    },
    {
      quote: "Njihov avtomatizacijski sistem nam je prihranil 20+ ur na teden. Naloge, ki so prej trajale dneve, se zdaj zgodijo samodejno—neverjetno je.",
      name: "Ana Kovač",
      designation: "Direktorica operacij, CloudSync",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
            Zgodbe o Uspehu Strank
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Pravi Rezultati, Pravi Ljudje
          </p>
        </div>

        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </div>
    </section>
  );
}

export default Testimonials;
