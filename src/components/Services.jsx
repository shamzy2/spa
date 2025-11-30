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
    <section id="services" className="w-full bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-dark-gray text-4xl md:text-5xl font-serif mb-4 font-normal">
            USLUGE
          </h2>
          <div className="w-24 h-0.5 bg-dark-gray mx-auto mb-8"></div>
          <p className="text-dark-gray text-lg font-sans text-opacity-80 max-w-2xl mx-auto">
            Otkrijte našu široku paletu tretmana dizajniranih za vaše zdravlje i relaksaciju
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-3 text-sm font-sans uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-dark-gray text-white shadow-lg'
                  : 'bg-white text-dark-gray border-2 border-dark-gray hover:bg-dark-gray hover:text-white'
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
              className="group bg-white border border-gray-100 hover:border-dark-gray transition-all duration-500 hover:shadow-2xl overflow-hidden"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Image Section */}
              <div className="relative w-full h-72 overflow-hidden bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-gray via-transparent to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                
                {/* Decorative Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-white opacity-10 group-hover:opacity-20 transition-opacity duration-500 blur-2xl"></div>
                </div>

                {/* Service Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-dark-gray bg-opacity-5 group-hover:bg-opacity-10 transition-all duration-500 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-10 w-10 text-dark-gray opacity-30 group-hover:opacity-50 transition-opacity"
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
                <div className="absolute top-4 right-4 bg-gold text-dark-gray px-4 py-2 text-sm font-sans font-semibold shadow-lg">
                  {service.price}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                <h3 className="text-dark-gray text-xl font-sans font-bold mb-3 group-hover:text-opacity-80 transition-opacity">
                  {service.title}
                </h3>
                <p className="text-dark-gray text-sm font-sans leading-relaxed mb-6 text-opacity-70 line-clamp-2">
                  {service.description}
                </p>
                
                {/* Read More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-dark-gray text-sm font-sans uppercase tracking-wide hover:opacity-70 transition-opacity group-hover:gap-3"
                >
                  Saznaj više
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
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
            <button className="bg-dark-gray text-white px-12 py-4 text-sm font-sans uppercase tracking-wide hover:bg-opacity-90 transition-opacity font-medium shadow-lg">
              Vidi sve tretmane
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
