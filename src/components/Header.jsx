import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full px-8 py-6 transition-all duration-500 ease-in-out ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-2xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      {/* Dark overlay when on hero section */}
      {!isScrolled && (
        <div className="absolute inset-0 bg-black bg-opacity-40 pointer-events-none"></div>
      )}
      
      <div className="relative max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div
          className={`text-lg font-sans lowercase tracking-tight transition-all duration-300 ${
            isScrolled ? 'text-white' : 'text-white drop-shadow-lg'
          } hover:opacity-80 cursor-pointer`}
        >
          massage studio majda
        </div>

        {/* Right side - Kontakt button, Book button and Language selector */}
        <div className="flex items-center gap-4">
          {/* Kontakt Button */}
          <button
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            aria-label="Go to contact section"
            className={`px-6 py-2.5 text-xs font-sans uppercase tracking-wide transition-all duration-300 font-medium rounded-sm shadow-lg hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-black border-2 box-border w-[100px] h-[36px] flex items-center justify-center ${
              isScrolled
                ? 'bg-transparent text-white border-white/20 hover:border-gold hover:text-gold'
                : 'bg-transparent text-white border-white/30 hover:border-gold hover:text-gold'
            }`}
          >
            KONTAKT
          </button>

          {/* Book Button */}
          <button
            aria-label="Book an appointment"
            className={`px-6 py-2.5 text-xs font-sans uppercase tracking-wide transition-all duration-300 font-medium rounded-sm shadow-lg hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-black border-2 border-transparent box-border w-[100px] h-[36px] flex items-center justify-center ${
              isScrolled
                ? 'bg-gold text-black hover:bg-gold/90'
                : 'bg-gold text-black hover:bg-gold/90'
            }`}
          >
            BOOK
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1 cursor-pointer group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 transition-all duration-300 group-hover:text-gold ${
                isScrolled ? 'text-white' : 'text-white drop-shadow-md'
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 transition-all duration-300 group-hover:text-gold ${
                isScrolled ? 'text-white' : 'text-white drop-shadow-md'
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

