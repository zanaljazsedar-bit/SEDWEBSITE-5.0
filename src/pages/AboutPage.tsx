import Header from '../components/Header';
import Footer from '../components/Footer';
import { Users, Target, Award, TrendingUp, Code } from 'lucide-react';

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />

      <main className="pt-24">
        <section className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900/20 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />

          <div className="relative max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                O Nas
              </h1>
              <p className="text-xl text-white/70 font-light max-w-[800px] mx-auto">
                Smo ekipa strokovnjakov, ki ustvarja spletne strani, ki ne le izgledajo profesionalno, ampak tudi dejansko delujejo za vaše podjetje.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#0a0a0a] border-t border-gray-800">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Kdo Smo
                </h2>
                <p className="text-lg text-white/70 leading-relaxed mb-6">
                  SEDAUTOMATION je agencija, specializirana za razvoj profesionalnih spletnih strani, ki pomagajo podjetjem rasti in uspevati v digitalnem svetu.
                </p>
                <p className="text-lg text-white/70 leading-relaxed mb-6">
                  Naša ekipa sestavljajo izkušeni razvijalci, oblikovalci in digitalni strategi, ki razumejo, kaj moderne podjetje potrebujejo za uspeh na spletu.
                </p>
                <p className="text-lg text-white/70 leading-relaxed">
                  Ne ustvarjamo samo spletnih strani - gradimo digitalne izkušnje, ki pretvarjajo obiskovalce v stranke in pomagajo vašemu podjetju doseči zastavljene cilje.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Team collaboration"
                  className="rounded-lg shadow-2xl border border-gray-800"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-500/10 rounded-lg blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-gray-900/20">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Kaj Počnemo
              </h2>
              <p className="text-xl text-white/70 font-light max-w-[700px] mx-auto">
                Naša strast je ustvarjanje spletnih rešitev, ki pomagajo podjetjem rasti
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-[900px] mx-auto">
              <div className="bg-gray-900/40 p-10 rounded-lg border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
                  <Code className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Predstavitvene Spletne Strani</h3>
                <p className="text-white/70 leading-relaxed text-lg">
                  Razvijamo elegantne predstavitvene strani, ki učinkovito predstavljajo vaše podjetje, storitve in vrednosti. Vsaka stran je zasnovana za maksimalen učinek in profesionalen vtis.
                </p>
              </div>

              <div className="bg-gray-900/40 p-10 rounded-lg border border-gray-800 hover:border-blue-500/50 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Strani za Spletne Trgovine</h3>
                <p className="text-white/70 leading-relaxed text-lg">
                  Ustvarjamo privlačne predstavitvene strani za vaše spletne trgovine z jasno predstavitvijo izdelkov, galerijo in kontaktnimi možnostmi za povečanje zaupanja in dosega strank.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#0a0a0a] border-t border-gray-800">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 md:order-1">
                <img
                  src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Web development"
                  className="rounded-lg shadow-2xl border border-gray-800"
                />
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-500/10 rounded-lg blur-3xl" />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Kaj Ponujamo
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Profesionalno Oblikovanje</h3>
                      <p className="text-white/70">
                        Vsaka spletna stran je unikatno oblikovana, da odraža vašo blagovno znamko in izstopa med konkurenco.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Optimizacija za Pretvorbe</h3>
                      <p className="text-white/70">
                        Vsak element je premišljeno zasnovan, da vodi obiskovalce k želenim dejanjem in povečuje konverzije.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Podpora in Vzdrževanje</h3>
                      <p className="text-white/70">
                        Ne pustimo vas samih po zaključku projekta. Nudimo kontinuirano podporo in vzdrževanje vaše spletne strani.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-b from-gray-900/20 to-[#0a0a0a]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Kakšna Dela Izdelujemo
              </h2>
              <p className="text-xl text-white/70 font-light max-w-[700px] mx-auto">
                Specializirani smo za predstavitvene spletne strani in strani za spletne trgovine
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-[1000px] mx-auto">
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Landing pages"
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-3">Predstavitvene Strani</h3>
                    <p className="text-white/80 text-lg leading-relaxed">
                      Elegantne in učinkovite spletne strani, ki predstavijo vaše podjetje v najboljši luči. Popolno za podjetja, ki želijo močno digitalno prisotnost.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="E-commerce"
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-3">Strani za Spletne Trgovine</h3>
                    <p className="text-white/80 text-lg leading-relaxed">
                      Profesionalne predstavitvene strani za vaše spletne trgovine z atraktivnim prikazom izdelkov, galerijo in kontaktnimi informacijami.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#0a0a0a] border-t border-gray-800">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Kaj Lahko Dosežete
              </h2>
              <p className="text-xl text-white/70 font-light max-w-[700px] mx-auto">
                Z našimi spletnimi stranmi vaše podjetje doseže nove višine
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-4">10x</div>
                <h3 className="text-xl font-bold text-white mb-2">Več Obiskovalcev</h3>
                <p className="text-white/70">
                  Optimizirane strani privabijo več potencialnih strank
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-4">5x</div>
                <h3 className="text-xl font-bold text-white mb-2">Višje Konverzije</h3>
                <p className="text-white/70">
                  Premišljen dizajn pretvarja obiskovalce v stranke
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-4">24/7</div>
                <h3 className="text-xl font-bold text-white mb-2">Dosegljivost</h3>
                <p className="text-white/70">
                  Vaša spletna stran dela za vas ob vsakem času
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-4">100%</div>
                <h3 className="text-xl font-bold text-white mb-2">Profesionalnost</h3>
                <p className="text-white/70">
                  Močna spletna prisotnost gradi zaupanje strank
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-b from-[#0a0a0a] via-blue-500/5 to-[#0a0a0a]">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Kako Profesionalno Naredimo
                </h2>
                <div className="space-y-8">
                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-white mb-3">1. Poslušamo</h3>
                    <p className="text-white/70 leading-relaxed">
                      Vsak projekt se začne z globokim razumevanjem vaših ciljev, potreb in vizije. Vzamemo si čas, da vas resnično spoznamo.
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-white mb-3">2. Načrtujemo</h3>
                    <p className="text-white/70 leading-relaxed">
                      Ustvarimo podrobno strategijo in načrt, ki zagotavlja, da vsak element vaše spletne strani služi specifičnemu namenu.
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-white mb-3">3. Razvijamo</h3>
                    <p className="text-white/70 leading-relaxed">
                      Z najnovejšimi tehnologijami in najboljšimi praksami gradimo hitro, varno in skalabilno spletno stran.
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-white mb-3">4. Testiramo</h3>
                    <p className="text-white/70 leading-relaxed">
                      Temeljito testiranje zagotavlja, da vse deluje brezhibno na vseh napravah in brskalnikih.
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-white mb-3">5. Podpiramo</h3>
                    <p className="text-white/70 leading-relaxed">
                      Po lansiranju ostajamo z vami, nudimo podporo, posodobitve in optimizacije za dolgoročni uspeh.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Professional process"
                  className="rounded-lg shadow-2xl border border-gray-800"
                />
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-500/10 rounded-lg blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 border-t border-gray-800 relative overflow-hidden bg-[#1a1a1a]">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

          <div className="relative max-w-[1000px] mx-auto px-8 text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Pripravljeni Začeti Vaš Projekt?
            </h2>

            <p className="text-xl text-white/70 font-light mb-12">
              Kontaktirajte nas danes in skupaj ustvarimo nekaj izjemnega.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="/services.html" className="hero-cta-primary px-10 py-5 border-2 border-[#60A5FA] bg-transparent text-[#60A5FA] font-medium tracking-wide hover:bg-[#60A5FA] hover:text-black transition-all duration-300 w-full sm:w-auto text-center">
                Naše Storitve
              </a>

              <a href="/contact.html" className="hero-cta-secondary px-10 py-5 border border-gray-700 bg-transparent text-gray-300 font-light tracking-wide hover:border-[#60A5FA] hover:text-[#60A5FA] transition-all duration-300 w-full sm:w-auto text-center">
                Kontaktirajte Nas
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;
