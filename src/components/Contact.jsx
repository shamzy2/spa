import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="w-full bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-3xl md:text-4xl font-sans uppercase tracking-wide mb-16 text-center font-light">
          KONTAKT
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-gold text-lg font-sans font-semibold mb-3">Adresa</h3>
              <p className="text-white text-base font-sans text-opacity-80">
                Emina Redžepagića 37, Novi Pazar 36300
              </p>
            </div>

            <div>
              <h3 className="text-gold text-lg font-sans font-semibold mb-3">Email</h3>
              <a
                href="mailto:info@example.com"
                className="text-white text-base font-sans hover:text-gold transition-colors duration-300 text-opacity-80"
              >
                info@example.com
              </a>
            </div>

            <div>
              <h3 className="text-gold text-lg font-sans font-semibold mb-3">Telefon</h3>
              <a
                href="tel:+381612271205"
                className="text-white text-base font-sans hover:text-gold transition-colors duration-300 text-opacity-80"
              >
                +381 61 227 120 5
              </a>
            </div>
          </div>

          {/* Google Maps */}
          <div className="w-full h-96 shadow-2xl rounded-sm overflow-hidden border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.1234567890123!2d20.516944!3d43.136944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDA4JzEzLjAiTiAyMMKwMzEnMDEuMCJF!5e0!3m2!1sen!2srs!4v1234567890123!5m2!1sen!2srs"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Massage Studio Majda Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

