import { Rocket, Sparkles, Zap } from 'lucide-react';

function Packages() {
  const packages = [
    {
      icon: Rocket,
      name: "Začetniška Spletna Stran",
      subtitle: "Osnovna Predstavitvena Stran (1–3 strani)",
      price: "€500 – €1.000",
      description: "Profesionalna digitalna prisotnost za predstavitev vašega podjetja.",
      features: [
        "Moderna in elegantna zasnova",
        "Popolna prilagodljivost vsem napravam",
        "Optimizacija za mobilne telefone in tablice",
        "Vidnost na iskalnikih (Google)",
        "Hitra odzivnost in nalaganje strani",
        "Profesionalna grafična podoba",
      ],
      cta: "Kontaktiraj",
      popular: false,
    },
    {
      icon: Sparkles,
      name: "Profesionalna Spletna Stran",
      subtitle: "Večstranska Stran z Interakcijo (4–7 strani)",
      price: "€1.000 – €2.000",
      description: "Celovita spletna rešitev za resno poslovno prisotnost na spletu.",
      badge: "Najbolj Priljubljeno",
      features: [
        "Vse funkcionalnosti začetniškega paketa",
        "Sistem za shranjevanje povpraševanj",
        "Kontaktni obrazci z avtomatskim obveščanjem",
        "Interaktivne 3D animacije in vizualni efekti",
        "Premišljena uporabniška izkušnja",
        "Napredna optimizacija za iskalnike",
        "Več podstrani (O nas, Storitve, Kontakt)",
      ],
      cta: "Kontaktiraj",
      popular: true,
    },
    {
      icon: Zap,
      name: "Napredna Spletna Aplikacija",
      subtitle: "Po Meri Izdelana Aplikacija",
      price: "€2.000+",
      description: "Kompleksne digitalne rešitve s popolnoma prilagojeno funkcionalnostjo.",
      features: [
        "Vse funkcionalnosti profesionalnega paketa",
        "Sistem uporabniških računov in prijav",
        "Zasebne cone za uporabnike",
        "Avtomatizirane poslovne funkcije",
        "Povezava z zunanjimi sistemi in storitvami",
        "Varnostni sistem za zaščito podatkov",
        "Prilagojena avtomatizacija procesov",
      ],
      cta: "Kontaktiraj",
      popular: false,
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
            Storitveni Paketi
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Izberite Vašo Pot do Rasti
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`package-card relative border ${
                pkg.popular
                  ? 'border-[#60A5FA] bg-[#1a1a1a] shadow-2xl shadow-black/30'
                  : 'border-gray-800 bg-[#0f0f0f]'
              } p-8 transition-all duration-500 hover:border-gray-400 hover:shadow-2xl rounded-lg`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#60A5FA] text-black text-xs tracking-wider font-medium rounded">
                  {pkg.badge}
                </div>
              )}

              <div className="mb-8">
                <pkg.icon className="w-10 h-10 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  {pkg.name}
                </h3>
                {'subtitle' in pkg && (
                  <p className="text-sm font-medium text-white/70 mb-3">
                    {pkg.subtitle}
                  </p>
                )}
                {'price' in pkg && (
                  <p className="text-xl font-bold text-white mb-2">
                    {pkg.price}
                  </p>
                )}
                {'description' in pkg && (
                  <p className="text-xs text-white/60 leading-relaxed">
                    {pkg.description}
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-white/70 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/contact.html"
                className={`block w-full py-4 px-6 border-2 font-medium tracking-wide transition-all duration-300 text-center rounded ${
                  pkg.popular
                    ? 'border-[#60A5FA] bg-[#60A5FA] text-black hover:bg-transparent hover:text-white'
                    : 'border-[#60A5FA] bg-transparent text-white hover:bg-[#60A5FA] hover:text-black'
                }`}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;
