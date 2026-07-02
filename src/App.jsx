
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import PriceList from './components/PriceList';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-revflow-blue font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <PriceList />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
