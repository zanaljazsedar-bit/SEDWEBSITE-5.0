import { Zap, Target, ShoppingCart, Mail, Users, Puzzle } from 'lucide-react';

function Services() {
  const services = [
    { icon: Zap, title: 'Avtomatizirani Lijaki' },
    { icon: Target, title: 'Sistemi za Generiranje Potencialnih Strank' },
    { icon: ShoppingCart, title: 'Avtomatizacija E-trgovine' },
    { icon: Mail, title: 'Avtonomni Agenti za E-pošto in SMS' },
    { icon: Users, title: 'Personalizacija Spletnih Strani' },
    { icon: Puzzle, title: 'Integracija v Obstoječo Programsko Opremo' },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="services-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(96, 165, 250, 0.2)" strokeWidth="1"/>
            </pattern>
            <linearGradient id="services-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(96, 165, 250, 0.2)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.1)" />
              <stop offset="100%" stopColor="rgba(96, 165, 250, 0.2)" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-grid)" />
        </svg>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-8 z-10">
        <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-12 font-semibold">
          Services Breakdown
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-item group relative border border-gray-800 p-8 hover:border-blue-500/30 transition-all duration-300 bg-[#0f0f0f]/80 backdrop-blur-sm hover:shadow-xl hover:shadow-blue-500/10 rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
              <div className="flex items-center gap-4 relative z-10">
                <service.icon className="w-6 h-6 text-white/60 group-hover:text-blue-400 transition-colors duration-300" strokeWidth={1.5} />
                <h3 className="text-base font-medium text-white tracking-tight group-hover:text-blue-50 transition-colors duration-300">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-40px) translateX(30px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-50px) translateX(-40px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
          50% { transform: translateY(-35px) translateX(35px) scale(1.15); }
        }
        @keyframes spin-slow {
          from { transform: rotate(45deg); }
          to { transform: rotate(405deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(12deg); }
          to { transform: rotate(-348deg); }
        }
        @keyframes ping-slow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.8); opacity: 0.1; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 18s linear infinite;
        }
        .animate-ping-slow {
          animation: ping-slow 4s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default Services;
