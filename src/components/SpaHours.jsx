import React from 'react';

const SpaHours = () => {
  return (
    <section id="spa-hours" className="w-full bg-cream py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-dark-gray font-serif text-4xl md:text-5xl mb-8 font-normal">
              Spa & trening
            </h2>

            {/* Spa Hours */}
            <div className="space-y-4">
              <h3 className="text-dark-gray text-lg font-sans font-semibold">Spa:</h3>
              <p className="text-dark-gray text-base font-sans">Søndag til torsdag 07.00-21.00</p>
              <p className="text-dark-gray text-base font-sans">Fredag og lørdag 07.00-23.00</p>
            </div>

            <div className="border-t border-dark-gray border-opacity-20 pt-6">
              <p className="text-dark-gray text-base font-sans leading-relaxed">
                Én inngang per dag, kontakt resepsjonen for ytterligere tilgang
              </p>
              <p className="text-dark-gray text-base font-sans leading-relaxed mt-2">
                Boende gjester bruker inngang fra 2. etasje
              </p>
            </div>

            {/* Spa Shop / Behandlinger */}
            <div className="border-t border-dark-gray border-opacity-20 pt-6 space-y-4">
              <h3 className="text-dark-gray text-lg font-sans font-semibold">
                Spa Shop / behandlinger:
              </h3>
              <p className="text-dark-gray text-base font-sans">Alle dager 10.00-19.00</p>
            </div>

            {/* Treningssenter */}
            <div className="border-t border-dark-gray border-opacity-20 pt-6 space-y-4">
              <h3 className="text-dark-gray text-lg font-sans font-semibold">Treningssenter:</h3>
              <p className="text-dark-gray text-base font-sans">Alle dager 06.00-22.00</p>
            </div>

            {/* Age Restriction */}
            <div className="border-t border-dark-gray border-opacity-20 pt-6">
              <p className="text-dark-gray text-base font-sans font-semibold">
                Aldersgrense 16 år
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="border-t border-dark-gray border-opacity-20 pt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-between gap-3 bg-cream text-dark-gray px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-dark-gray hover:text-cream transition-all font-medium border-2 border-dark-gray"
              >
                LES MER OM SPA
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
              <a
                href="#services"
                className="inline-flex items-center justify-between gap-3 bg-cream text-dark-gray px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-dark-gray hover:text-cream transition-all font-medium border-2 border-dark-gray"
              >
                LES MER OM BEHANDLINGER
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

          {/* Right Column - Image */}
          <div className="md:col-span-1">
            <div className="w-full h-[600px] bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 relative overflow-hidden rounded-lg shadow-xl">
              {/* Pool image placeholder */}
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="w-full h-4/5 bg-gradient-to-t from-blue-500 to-blue-300 relative">
                  {/* Pool water effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-400 via-blue-300 to-blue-200 opacity-60"></div>
                  {/* Pool tiles pattern */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-white opacity-30"></div>
                  {/* Person silhouette */}
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-40 bg-gray-200 rounded-t-full opacity-40"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaHours;

