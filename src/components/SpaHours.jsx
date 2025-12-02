import React from 'react';

const SpaHours = () => {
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
    <section id="spa-hours" className="w-full bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-white font-serif text-4xl md:text-5xl mb-8 font-normal">
              Spa & trening
            </h2>

            {/* Spa Hours */}
            <div className="space-y-4">
              <h3 className="text-gold text-lg font-sans font-semibold">Spa:</h3>
              <p className="text-white text-base font-sans text-opacity-80">Søndag til torsdag 07.00-21.00</p>
              <p className="text-white text-base font-sans text-opacity-80">Fredag og lørdag 07.00-23.00</p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-white text-base font-sans leading-relaxed text-opacity-80">
                Én inngang per dag, kontakt resepsjonen for ytterligere tilgang
              </p>
              <p className="text-white text-base font-sans leading-relaxed mt-2 text-opacity-80">
                Boende gjester bruker inngang fra 2. etasje
              </p>
            </div>

            {/* Spa Shop / Behandlinger */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="text-gold text-lg font-sans font-semibold">
                Spa Shop / behandlinger:
              </h3>
              <p className="text-white text-base font-sans text-opacity-80">Alle dager 10.00-19.00</p>
            </div>

            {/* Treningssenter */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="text-gold text-lg font-sans font-semibold">Treningssenter:</h3>
              <p className="text-white text-base font-sans text-opacity-80">Alle dager 06.00-22.00</p>
            </div>

            {/* Age Restriction */}
            <div className="border-t border-white/10 pt-6">
              <p className="text-white text-base font-sans font-semibold">
                Aldersgrense 16 år
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                onClick={(e) => handleSmoothScroll(e, '#services')}
                className="inline-flex items-center justify-between gap-3 bg-black text-white px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold hover:text-black transition-all duration-300 font-medium border-2 border-white/20 hover:border-gold group rounded-sm cursor-pointer"
              >
                LES MER OM SPA
                <span className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-black flex items-center justify-center transition-all duration-300">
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
              <a
                href="#services"
                onClick={(e) => handleSmoothScroll(e, '#services')}
                className="inline-flex items-center justify-between gap-3 bg-black text-white px-8 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold hover:text-black transition-all duration-300 font-medium border-2 border-white/20 hover:border-gold group rounded-sm cursor-pointer"
              >
                LES MER OM BEHANDLINGER
                <span className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-black flex items-center justify-center transition-all duration-300">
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

          {/* Right Column - Image */}
          <div className="md:col-span-1">
            <div className="w-full h-[600px] bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden rounded-lg shadow-2xl border border-white/10">
              {/* Pool image placeholder */}
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="w-full h-4/5 bg-gradient-to-t from-gray-800 to-gray-900 relative">
                  {/* Pool water effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-600 opacity-40"></div>
                  {/* Pool tiles pattern */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gold opacity-10"></div>
                  {/* Person silhouette */}
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-40 bg-white/5 rounded-t-full"></div>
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

