import React, { useState } from 'react';

const Services = () => {
  const [activeFilter, setActiveFilter] = useState('Sve');

  const filters = ['Sve', 'Masaže', 'Lice', 'Telo'];

  const services = [
    {
      id: 1,
      title: 'Kraljevska masaža',
      description: 'Luksuzna masaža koja kombinuje tradicionalne tehnike sa modernim pristupom relaksaciji.',
      price: '£9.99',
      category: 'Masaže',
      image: 'massage-back',
    },
    {
      id: 2,
      title: 'Relax masaža',
      description: 'Opuštajuća masaža sa svećama i toplim kamenjem za potpunu relaksaciju.',
      price: '£9.99',
      category: 'Masaže',
      image: 'relax',
    },
    {
      id: 3,
      title: 'Terapeutska masaža',
      description: 'Profesionalna masaža za ublažavanje bolova i napetosti u mišićima.',
      price: '£9.99',
      category: 'Masaže',
      image: 'therapeutic',
    },
    {
      id: 4,
      title: 'Masaža svećom',
      description: 'Jedinstvena masaža sa toplim voskom sveće za duboku relaksaciju.',
      price: '£9.99',
      category: 'Masaže',
      image: 'candle',
    },
    {
      id: 5,
      title: 'Masaža 24k zlatom',
      description: 'Ekskluzivna masaža sa zlatnim listićima za omladivanje i sjaj kože.',
      price: '£9.99',
      category: 'Lice',
      image: 'gold',
    },
    {
      id: 6,
      title: 'Sportska masaža',
      description: 'Specijalizovana masaža za sportiste i aktivne osobe.',
      price: '£9.99',
      category: 'Masaže',
      image: 'sports',
    },
    {
      id: 7,
      title: 'No-Tox Botox tretman lica',
      description: 'Prirodni tretman za smanjenje bora bez injekcija.',
      price: '£9.99',
      category: 'Lice',
      image: 'botox',
    },
    {
      id: 8,
      title: 'HydraFacial',
      description: 'Napredni tretman lica za dubinsko čišćenje i hidrataciju.',
      price: '£9.99',
      category: 'Lice',
      image: 'hydrafacial',
    },
    {
      id: 9,
      title: 'Kolagen niti - nekirurški lifting',
      description: 'Savremeni tretman za podizanje i zatezanje kože lica.',
      price: '£9.99',
      category: 'Lice',
      image: 'threads',
    },
    {
      id: 10,
      title: 'Anticelulit tretmani',
      description: 'Efikasni tretmani za smanjenje celulita i poboljšanje tonusa kože.',
      price: '£9.99',
      category: 'Telo',
      image: 'anticellulite',
    },
    {
      id: 11,
      title: 'Tretmani za mršavljenje',
      description: 'Profesionalni tretmani za gubitak težine i oblikovanje tela.',
      price: '£9.99',
      category: 'Telo',
      image: 'weightloss',
    },
  ];

  const filteredServices =
    activeFilter === 'Sve'
      ? services
      : services.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="w-full bg-black py-24 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl md:text-5xl font-serif mb-4 font-normal animate-fade-in">
            USLUGE
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>
          <p className="text-white text-lg font-sans text-opacity-80 max-w-2xl mx-auto">
            Otkrijte našu široku paletu tretmana dizajniranih za vaše zdravlje i relaksaciju
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-3 text-sm font-sans uppercase tracking-wider transition-all duration-300 rounded-sm ${
                activeFilter === filter
                  ? 'bg-gold text-black shadow-lg scale-105'
                  : 'bg-black text-white border-2 border-white/20 hover:border-gold hover:text-gold hover:scale-105'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="group bg-black border border-white/10 hover:border-gold transition-all duration-500 hover:shadow-2xl overflow-hidden hover:scale-[1.02] rounded-sm"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Image Section */}
              <div className="relative w-full h-72 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                {/* Decorative Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gold opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"></div>
                </div>

                {/* Service Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white bg-opacity-5 group-hover:bg-opacity-10 transition-all duration-500 flex items-center justify-center group-hover:scale-110">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-10 w-10 text-gold opacity-40 group-hover:opacity-70 transition-all duration-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-gold text-black px-4 py-2 text-sm font-sans font-semibold shadow-lg rounded-sm group-hover:scale-110 transition-transform duration-300">
                  {service.price}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                <h3 className="text-white text-xl font-sans font-bold mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white text-sm font-sans leading-relaxed mb-6 text-opacity-70 line-clamp-2">
                  {service.description}
                </p>
                
                {/* Read More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-gold text-sm font-sans uppercase tracking-wide hover:gap-3 transition-all duration-300 group"
                >
                  Saznaj više
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300"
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
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {filteredServices.length > 0 && (
          <div className="text-center mt-16">
            <button className="bg-gold text-black px-12 py-4 text-sm font-sans uppercase tracking-wide hover:bg-gold/90 transition-all duration-300 font-medium shadow-xl hover:scale-105 hover:shadow-2xl rounded-sm">
              Vidi sve tretmane
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
