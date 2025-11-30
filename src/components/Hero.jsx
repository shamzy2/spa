import React, { useState } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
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
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-8 py-20 pt-24">
        {/* Carousel Navigation - Left */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-20 hidden md:block"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Carousel Navigation - Right */}
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-20 hidden md:block"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        <div className="max-w-5xl mx-auto text-center w-full">
          {/* Main Content - Fixed Height Container to prevent shifting */}
          <div className="space-y-8 min-h-[600px] flex flex-col justify-center">
            {/* Title Container - Fixed Height */}
            <div className="min-h-[220px] flex flex-col justify-center">
              <h1 className="text-white font-serif text-6xl md:text-7xl lg:text-8xl leading-tight font-normal drop-shadow-lg">
                <span className="block">{slides[currentSlide].subtitle}</span>
                <span className="block mt-2">{slides[currentSlide].title}</span>
              </h1>
            </div>

            {/* Text Container - Fixed Height */}
            <div className="min-h-[100px] flex flex-col justify-center">
              <p className="text-white text-lg md:text-xl font-sans leading-relaxed max-w-3xl mx-auto text-opacity-95 drop-shadow-md">
                {slides[currentSlide].text}
              </p>
            </div>

            {/* CTA Button - Fixed Position */}
            <div className="pt-4 min-h-[70px] flex items-center justify-center">
              <button className="bg-gold text-dark-gray px-10 py-4 text-sm font-sans uppercase tracking-wide hover:opacity-90 transition-opacity font-medium shadow-lg">
                BOOK NOW
              </button>
            </div>

            {/* Carousel Dots - Fixed Position */}
            <div className="flex justify-center gap-2 pt-8 min-h-[24px]">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-white w-10'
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
