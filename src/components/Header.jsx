import { Menu, X, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Возможности', href: '#services' },
    { name: 'Как это работает', href: '#how-it-works' },
    { name: 'Цены', href: '#prices' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className="flex items-center">
          <img src="/images/logo.png" alt="RevFlow" className="h-10 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest hover:text-revflow-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/77711419277"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-revflow-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all duration-300 flex items-center"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Связаться
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-revflow-blue"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-white transition-all duration-300 shadow-xl overflow-hidden ${isMobileMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/77711419277"
            className="bg-revflow-blue text-white text-center py-3 rounded-md font-bold mt-2 flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(false)}
          >
             <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
