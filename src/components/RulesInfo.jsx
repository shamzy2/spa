import React from 'react';

const RulesInfo = () => {
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      const startPosition = window.pageYOffset;
      const distance = offsetPosition - startPosition;
      const duration = 1200; // Slower duration in milliseconds
      let start = null;

      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const animation = (currentTime) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = easeInOutCubic(progress);
        
        window.scrollTo(0, startPosition + distance * ease);
        
        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  };
  return (
    <section className="w-full bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-12">
            {/* Trivselregler Section */}
            <div>
              <h2 className="text-white font-serif text-4xl md:text-5xl mb-8 font-normal">
                Trivselregler
              </h2>
              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Ikke hopp, stup eller lek i bassengene
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Mobil og kamera er ikke tillatt i spaet
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Vis hensyn, unngå sjenerende eller seksuell atferd
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Røyking er forbudt innendørs og på hotellrommene
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Åpen flamme og dykkeutstyr er ikke tillatt
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Vi ber om nattero 23.00-06.00
                  </span>
                </li>
              </ul>
              <p className="text-white text-sm font-sans italic text-opacity-60 leading-relaxed">
                Ved brudd på reglene kan gebyr ilegges (fra 2500,-). Alvorlige overtredelser kan
                føre til utestengelse i opptil to år.
              </p>
            </div>

            {/* Hygieneregler Section */}
            <div>
              <h2 className="text-white font-serif text-4xl md:text-5xl mb-8 font-normal">
                Hygieneregler
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Dusj før besøk i spaet, enten på rommet eller i garderoben
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    Badetøy er påbudt
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-2">•</span>
                  <span className="text-white text-base font-sans leading-relaxed text-opacity-80">
                    I saunaen må du alltid sitte eller ligge på håndkle, unngå direkte kontakt med
                    treverket
                  </span>
                </li>
              </ul>
            </div>

            {/* Contact CTA */}
            <div>
              <h3 className="text-white text-lg font-sans uppercase tracking-wide mb-4">
                LURER PÅ DU NOE?
              </h3>
              <p className="text-white text-base font-sans leading-relaxed mb-6 text-opacity-80">
                Ta gjerne kontakt før eller under oppholdet dersom det er noe du lurer på. Vi er
                her for deg.
              </p>
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, '#contact')}
                className="inline-flex items-center gap-3 bg-gold text-black px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold/90 transition-all duration-300 font-medium shadow-xl hover:scale-105 rounded-sm group cursor-pointer"
              >
                KONTAKT OSS
                <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 group-hover:translate-x-0.5 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h2 className="text-white font-serif text-4xl md:text-5xl mb-8 font-normal">
              Sommertid 27. juni-10. august
            </h2>
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Frokost:</span> 08.00-11.00
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Klassikere:</span> 12.00-20.30
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans mb-2 text-opacity-80">
                  <span className="font-semibold text-gold">Middag:</span>
                </p>
                <p className="text-white text-base font-sans ml-4 text-opacity-80">
                  Søndag til torsdag 17.00-21.00
                </p>
                <p className="text-white text-base font-sans ml-4 text-opacity-80">
                  Fredag og lørdag 17.00-21.30
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Bar:</span> 12.00-01.00
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Roomservice:</span> 12.00-21.00
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Spa:</span> samme som ordinære tider
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Spa Shop:</span> 10.00-19.00
                </p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Treningssenter:</span> 06:00-22:00
                </p>
              </div>
              <div>
                <p className="text-white text-base font-sans text-opacity-80">
                  <span className="font-semibold text-gold">Innsjekk:</span> 15.00 /{' '}
                  <span className="font-semibold text-gold">Utsjekk:</span> 11.00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RulesInfo;

