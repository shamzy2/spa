import React from 'react';

const About = () => {
  return (
    <section id="about" className="w-full bg-cream py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-dark-gray text-3xl md:text-4xl font-sans uppercase tracking-wide mb-12 text-center font-light">
          ABOUT
        </h2>
        <div className="space-y-8">
          <p className="text-dark-gray text-base md:text-lg font-sans leading-relaxed text-opacity-90">
            Naš wellness centar posvećen je harmoniji tela i uma. Verujemo da prava relaksacija
            počinje od unutra i proširuje se na sve aspekte vašeg života. Naš tim iskusnih terapeuta
            i kozmetičara kombinuje tradicionalne tehnike sa najnovijim dostignućima u oblasti
            wellness-a i kozmetike.
          </p>
          <p className="text-dark-gray text-base md:text-lg font-sans leading-relaxed text-opacity-90">
            Svaki tretman je pažljivo prilagođen vašim individualnim potrebama, osiguravajući da
            dobijete maksimalne rezultate i nezaboravno iskustvo. Dođite i doživite transformaciju
            koja će vas ostaviti osvežene, relaksirane i spremne za nove izazove.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

