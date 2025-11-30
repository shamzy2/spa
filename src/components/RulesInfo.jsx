import React from 'react';

const RulesInfo = () => {
  return (
    <section className="w-full bg-cream py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-12">
            {/* Trivselregler Section */}
            <div>
              <h2 className="text-dark-gray font-serif text-4xl md:text-5xl mb-8 font-normal">
                Trivselregler
              </h2>
              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Ikke hopp, stup eller lek i bassengene
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Mobil og kamera er ikke tillatt i spaet
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Vis hensyn, unngå sjenerende eller seksuell atferd
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Røyking er forbudt innendørs og på hotellrommene
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Åpen flamme og dykkeutstyr er ikke tillatt
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Vi ber om nattero 23.00-06.00
                  </span>
                </li>
              </ul>
              <p className="text-dark-gray text-sm font-sans italic text-opacity-80 leading-relaxed">
                Ved brudd på reglene kan gebyr ilegges (fra 2500,-). Alvorlige overtredelser kan
                føre til utestengelse i opptil to år.
              </p>
            </div>

            {/* Hygieneregler Section */}
            <div>
              <h2 className="text-dark-gray font-serif text-4xl md:text-5xl mb-8 font-normal">
                Hygieneregler
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Dusj før besøk i spaet, enten på rommet eller i garderoben
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    Badetøy er påbudt
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-dark-gray mt-2">•</span>
                  <span className="text-dark-gray text-base font-sans leading-relaxed">
                    I saunaen må du alltid sitte eller ligge på håndkle, unngå direkte kontakt med
                    treverket
                  </span>
                </li>
              </ul>
            </div>

            {/* Contact CTA */}
            <div>
              <h3 className="text-dark-gray text-lg font-sans uppercase tracking-wide mb-4">
                LURER PÅ DU NOE?
              </h3>
              <p className="text-dark-gray text-base font-sans leading-relaxed mb-6 text-opacity-80">
                Ta gjerne kontakt før eller under oppholdet dersom det er noe du lurer på. Vi er
                her for deg.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-gold text-dark-gray px-8 py-4 text-sm font-sans uppercase tracking-wide hover:opacity-90 transition-opacity font-medium shadow-md rounded-sm"
              >
                KONTAKT OSS
                <span className="w-6 h-6 rounded-full border-2 border-dark-gray flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3"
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
            <h2 className="text-dark-gray font-serif text-4xl md:text-5xl mb-8 font-normal">
              Sommertid 27. juni-10. august
            </h2>
            <div className="space-y-6">
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Frokost:</span> 08.00-11.00
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Klassikere:</span> 12.00-20.30
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans mb-2">
                  <span className="font-semibold">Middag:</span>
                </p>
                <p className="text-dark-gray text-base font-sans ml-4">
                  Søndag til torsdag 17.00-21.00
                </p>
                <p className="text-dark-gray text-base font-sans ml-4">
                  Fredag og lørdag 17.00-21.30
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Bar:</span> 12.00-01.00
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Roomservice:</span> 12.00-21.00
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Spa:</span> samme som ordinære tider
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Spa Shop:</span> 10.00-19.00
                </p>
              </div>
              <div className="border-b border-dark-gray border-opacity-20 pb-4">
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Treningssenter:</span> 06:00-22:00
                </p>
              </div>
              <div>
                <p className="text-dark-gray text-base font-sans">
                  <span className="font-semibold">Innsjekk:</span> 15.00 /{' '}
                  <span className="font-semibold">Utsjekk:</span> 11.00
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

