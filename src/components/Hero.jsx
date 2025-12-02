import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      title: 'Kraljevska Masaza',
      subtitle: 'The essence of',
      text: 'Luksuzna masaža koja kombinuje tradicionalne tehnike sa modernim pristupom relaksaciji. Doživite duboku relaksaciju i obnovu energije kroz pažljivo izabrane pokrete i mirisne ulja.',
    },
    {
      title: 'Relax & Wellness',
      subtitle: 'A place for',
      text: 'Rett ved vannkanten, bare en kort kjøretur fra Oslo, venter varme, ro og frisk sjøluft. Velkommen til Massage Studio Majda, et sted for lave skuldre og nye opplevelser.',
    },
  ];

  // Auto-advance slides every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 500);
    }, 30000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Keyboard navigation for carousel
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') {
        handlePrevSlide();
      } else if (e.key === 'ArrowRight') {
        handleNextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  const handleNextSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 500);
  };

  const handlePrevSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 500);
  };

  const handleSlideClick = (index) => {
    if (index !== currentSlide) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(index);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 500);
    }
  };

  return (
    <section className="w-full relative overflow-hidden min-h-screen">
      {/* Background Image - extends behind header */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/image1.jpg)',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-8 py-20 pt-24">
        {/* Carousel Navigation - Left */}
        <button
          onClick={handlePrevSlide}
          aria-label="Previous slide"
          className="absolute left-8 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-all duration-300 z-20 hidden md:block group focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-black rounded-full"
        >
          <div className="relative p-3 rounded-full bg-black/30 backdrop-blur-sm group-hover:bg-black/50 transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 group-hover:scale-110 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </div>
        </button>

        {/* Carousel Navigation - Right */}
        <button
          onClick={handleNextSlide}
          aria-label="Next slide"
          className="absolute right-8 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-all duration-300 z-20 hidden md:block group focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-black rounded-full"
        >
          <div className="relative p-3 rounded-full bg-black/30 backdrop-blur-sm group-hover:bg-black/50 transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 group-hover:scale-110 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </button>

        <div className="max-w-5xl mx-auto text-center w-full">
          {/* Main Content - Fixed Height Container to prevent shifting */}
          <div className="space-y-8 min-h-[600px] flex flex-col justify-center relative">
            {/* Title Container - Fixed Height with smooth fade transition */}
            <div className="min-h-[220px] flex flex-col justify-center">
              <h1 
                key={`title-${currentSlide}`}
                className={`text-white font-serif text-6xl md:text-7xl lg:text-8xl leading-tight font-normal drop-shadow-lg transition-all duration-500 ease-in-out ${
                  isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                }`}
              >
                <span className="block">{slides[currentSlide].subtitle}</span>
                <span className="block mt-2">{slides[currentSlide].title}</span>
              </h1>
            </div>

            {/* Text Container - Fixed Height with smooth fade transition */}
            <div className="min-h-[100px] flex flex-col justify-center">
              <p 
                key={`text-${currentSlide}`}
                className={`text-white text-lg md:text-xl font-sans leading-relaxed max-w-3xl mx-auto text-opacity-95 drop-shadow-md transition-all duration-500 ease-in-out delay-75 ${
                  isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                }`}
              >
                {slides[currentSlide].text}
              </p>
            </div>

            {/* CTA Button - Fixed Position */}
            <div className="pt-4 min-h-[70px] flex items-center justify-center">
              <button className="bg-gold text-black px-10 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold/90 transition-all duration-300 font-medium shadow-xl hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-black rounded-sm">
                BOOK NOW
              </button>
            </div>

            {/* Carousel Dots - Fixed Position */}
            <div className="flex justify-center gap-2 pt-8 min-h-[24px]" role="tablist" aria-label="Slide indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideClick(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-selected={index === currentSlide}
                  role="tab"
                  className={`h-2 rounded-full transition-all duration-300 ease-in-out hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-transparent ${
                    index === currentSlide
                      ? 'bg-white w-10 opacity-100'
                      : 'bg-white opacity-40 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
