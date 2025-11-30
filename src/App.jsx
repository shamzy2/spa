import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SpaHours from './components/SpaHours';
import RulesInfo from './components/RulesInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatIcon from './components/ChatIcon';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <Services />
      <SpaHours />
      <RulesInfo />
      <Contact />
      <Footer />
      <ChatIcon />
    </div>
  );
}

export default App;

