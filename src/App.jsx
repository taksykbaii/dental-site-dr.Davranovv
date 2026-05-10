import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import PriceList from './components/PriceList';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <PriceList />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
    </div>
  );
}

export default App;
