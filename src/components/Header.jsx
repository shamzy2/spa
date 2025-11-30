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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full px-8 py-6 transition-all duration-300 ${
        isScrolled ? 'bg-cream shadow-md' : 'bg-transparent'
      }`}
    >
      {/* Dark overlay when on hero section */}
      {!isScrolled && (
        <div className="absolute inset-0 bg-black bg-opacity-30 pointer-events-none"></div>
      )}
      
      <div className="relative max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div
          className={`text-lg font-sans lowercase tracking-tight transition-colors ${
            isScrolled ? 'text-dark-gray' : 'text-white drop-shadow-lg'
          }`}
        >
          massage studio majda
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          <a
            href="#contact"
            className={`text-sm font-sans hover:opacity-70 transition-opacity ${
              isScrolled ? 'text-dark-gray' : 'text-white drop-shadow-md'
            }`}
          >
            Kontakt
          </a>
        </nav>

        {/* Right side - Book button and Language selector */}
        <div className="flex items-center gap-4">
          {/* Book Button */}
          <button
            className={`px-6 py-2.5 text-xs font-sans uppercase tracking-wide hover:opacity-90 transition-opacity font-medium rounded-sm shadow-lg ${
              isScrolled
                ? 'bg-gold text-dark-gray'
                : 'bg-gold text-dark-gray'
            }`}
          >
            BOOK
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 transition-colors ${
                isScrolled ? 'text-dark-gray' : 'text-white drop-shadow-md'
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
              className={`h-4 w-4 transition-colors ${
                isScrolled ? 'text-dark-gray' : 'text-white drop-shadow-md'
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

