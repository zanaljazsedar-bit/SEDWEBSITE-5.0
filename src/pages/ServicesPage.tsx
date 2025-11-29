import { useEffect, useRef, useState } from 'react';
import { Code, Palette, Zap, Clock, TrendingUp, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function ServicesPage() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.keys(sectionRefs.current).forEach((key) => {
      const element = sectionRefs.current[key];
      if (element) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible((prev) => ({ ...prev, [key]: true }));
            }
          },
          { threshold: 0.1 }
        );

        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const setRef = (key: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[key] = el;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <main className="pt-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-fade-in">
              Naše Storitve
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-light max-w-[800px] mx-auto leading-relaxed">
              Profesionalne spletne strani, ki dvigujejo vašo blagovno znamko in prinašajo rezultate.
            </p>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#60A5FA]/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
      </section>

      {/* Service 1: Izdelava in Oblikovanje Spletnih Strani */}
      <section
        ref={setRef('service1')}
        className={`py-24 border-t border-gray-800/40 transition-all duration-1000 ${
          isVisible.service1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="service-icon-box group relative border border-gray-800/60 bg-[#1a1a1a]/60 backdrop-blur-sm overflow-hidden aspect-square">
                <img
                  src="https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Web Development"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-80"
                  style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#60A5FA]/20 to-purple-500/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Code className="relative w-32 h-32 text-white/80 drop-shadow-lg transition-all duration-500 group-hover:scale-110" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 border border-blue-500/30 bg-[#60A5FA]/10 text-blue-600 text-xs font-medium tracking-wider uppercase mb-6">
                Storitev 01
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Izdelava in Oblikovanje Spletnih Strani
              </h2>
              <p className="text-lg text-white/60 leading-relaxed mb-8 font-light">
                Preoblikujte svojo digitalno prisotnost z osupljivimi, zmogljivimi spletnimi stranmi, ki obiskovalce spreminjajo v stranke. Naša strokovna ekipa ustvarja odzivne, uporabniku prijazne zasnove, ki dvignejo vašo blagovno znamko in prinašajo rezultate.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Odličnost Odzivnega Oblikovanja</h4>
                    <p className="text-sm text-white/60">Popolne postavitve, ki se brezhibno prilagajajo vsem napravam in velikostim zaslonov.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Optimizacija Uporabniške Izkušnje</h4>
                    <p className="text-sm text-white/60">Intuitivni vmesniki, zasnovani za maksimalno vključenost in konverzije.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Sodobni Tehnološki Stack</h4>
                    <p className="text-sm text-white/60">Zgrajeno z React, TypeScript, Next.js in najsodobnejšimi frameworki za izjemno hitro delovanje.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-white/50">
                <Palette className="w-5 h-5" />
                <span>HTML5 • CSS3 • React • TypeScript • Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section
        ref={setRef('stats')}
        className={`py-24 bg-[#1a1a1a]/40 border-y border-gray-800/40 transition-all duration-1000 ${
          isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-800/60 bg-[#1a1a1a] mb-6">
                <TrendingUp className="w-8 h-8 text-white/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-white mb-3 counter" data-target="87">
                87%
              </div>
              <p className="text-white/60">Povprečna rast konverzij</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-800/60 bg-[#1a1a1a] mb-6">
                <Zap className="w-8 h-8 text-white/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-white mb-3 counter" data-target="3">
                3x
              </div>
              <p className="text-white/60">Hitrejši nakladalni časi</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-800/60 bg-[#1a1a1a] mb-6">
                <Clock className="w-8 h-8 text-white/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-white mb-3 counter" data-target="48">
                48h
              </div>
              <p className="text-white/60">Povprečni čas dostave</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section
        ref={setRef('pricing')}
        className={`py-24 bg-[#1a1a1a]/20 border-y border-gray-800/40 transition-all duration-1000 ${
          isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
              Storitveni Paketi
            </h2>
            <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Izberite Vašo Pot do Rasti
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Package 1: Začetniška Spletna Stran */}
            <div className="pricing-card border border-gray-800/60 bg-[#0f0f0f] p-8 hover:border-[#60A5FA]/40 hover:shadow-xl transition-all duration-500">
              <div className="mb-8">
                <Code className="w-10 h-10 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  Začetniška Spletna Stran
                </h3>
                <p className="text-sm font-medium text-white/70 mb-3">
                  Basic Website (1–3 strani)
                </p>
                <p className="text-xl font-bold text-white mb-2">
                  €500 – €1.000
                </p>
                <p className="text-xs text-white/60 leading-relaxed">
                  Za osnovne predstavitvene strani, nove projekte in manjša podjetja.
                </p>
              </div>

              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Sodobna, odzivna zasnova</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Optimizirana za mobilne naprave</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Osnovna SEO optimizacija</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Kontaktni obrazec</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Hitro nalaganje</span>
                </li>
              </ul>

              <a
                href="/contact.html"
                className="block w-full py-4 px-6 border-2 border-[#60A5FA] bg-transparent text-white font-medium tracking-wide transition-all duration-300 text-center hover:bg-[#60A5FA] hover:text-black"
              >
                Kontaktiraj
              </a>
            </div>

            {/* Package 2: Profesionalna Spletna Stran */}
            <div className="pricing-card relative border-2 border-[#60A5FA] bg-[#1a1a1a] shadow-2xl shadow-black/30 p-8 hover:shadow-2xl transition-all duration-500">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#60A5FA] text-black text-xs tracking-wider font-medium">
                Najbolj Priljubljeno
              </div>
              <div className="mb-8">
                <Sparkles className="w-10 h-10 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  Profesionalna Spletna Stran
                </h3>
                <p className="text-sm font-medium text-white/70 mb-3">
                  Professional Website (4–7 strani)
                </p>
                <p className="text-xl font-bold text-white mb-2">
                  €1.000 – €2.000
                </p>
                <p className="text-xs text-white/60 leading-relaxed">
                  Za podjetja, ki potrebujejo celovito spletno prisotnost.
                </p>
              </div>

              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Vse iz Začetniškega Paketa</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Prilagojene animacije in interakcije</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Napredna SEO optimizacija</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">CMS integracija</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Analitika in sledenje konverzij</span>
                </li>
              </ul>

              <a
                href="/contact.html"
                className="block w-full py-4 px-6 border-2 border-[#60A5FA] bg-[#60A5FA] text-black font-medium tracking-wide transition-all duration-300 text-center hover:bg-transparent hover:text-white"
              >
                Kontaktiraj
              </a>
            </div>

            {/* Package 3: Napredna Spletna Aplikacija */}
            <div className="pricing-card border border-gray-800/60 bg-[#0f0f0f] p-8 hover:border-[#60A5FA]/40 hover:shadow-xl transition-all duration-500">
              <div className="mb-8">
                <Zap className="w-10 h-10 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  Napredna Spletna Aplikacija
                </h3>
                <p className="text-sm font-medium text-white/70 mb-3">
                  Custom Web Application
                </p>
                <p className="text-xl font-bold text-white mb-2">
                  €2.000+
                </p>
                <p className="text-xs text-white/60 leading-relaxed">
                  Za kompleksne projekte z naprednimi funkcionalnostmi.
                </p>
              </div>

              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Vse iz Profesionalnega Paketa</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Prilagojena funkcionalnost</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Uporabniška avtentikacija</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Integracija API-jev</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-white/70 leading-relaxed">Namenska podpora</span>
                </li>
              </ul>

              <a
                href="/contact.html"
                className="block w-full py-4 px-6 border-2 border-[#60A5FA] bg-transparent text-white font-medium tracking-wide transition-all duration-300 text-center hover:bg-[#60A5FA] hover:text-black"
              >
                Kontaktiraj
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 border-t border-gray-800/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

        <div className="relative max-w-[1000px] mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Pripravljeni Preoblikovati Vaše Podjetje?
          </h2>
          <p className="text-xl text-white/60 font-light mb-12 max-w-[700px] mx-auto">
            Pogovorimo se o tem, kako vam lahko naše storitve pomagajo doseči vaše digitalne cilje. Pridobite brezplačno svetovanje še danes.
          </p>

          <div className="flex justify-center items-center mb-16">
            <a
              href="/contact.html"
              className="group px-10 py-5 border-2 border-[#60A5FA] bg-[#60A5FA] text-black font-medium tracking-wide hover:bg-transparent hover:text-white transition-all duration-300 flex items-center gap-3"
            >
              Kontaktirajte Nas
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Brezplačno svetovanje</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Ni potrebe po zavezi</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Hitra izvedba</span>
            </div>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}

export default ServicesPage;
