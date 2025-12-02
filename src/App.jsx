import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SpaHours from './components/SpaHours';
import RulesInfo from './components/RulesInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatIcon from './components/ChatIcon';
import Loading from './components/Loading';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Loading />
      <Header />
      <Hero />
      <Services />
      <SpaHours />
      <RulesInfo />
      <Contact />
      <Footer />
      <ChatIcon />
      <BackToTop />
    </div>
  );
}

export default App;

