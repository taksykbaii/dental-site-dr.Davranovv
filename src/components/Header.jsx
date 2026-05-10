import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X, Instagram, MessageCircle } from 'lucide-react';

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
    { name: 'Услуги', href: '#services' },
    { name: 'Цены', href: '#prices' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Галерея', href: '#gallery' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className="flex flex-col">
          <span className={`text-2xl font-serif font-bold tracking-wider ${isScrolled ? 'text-premium-accent' : 'text-premium-accent'}`}>
            DR. DAVRANOV
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-premium-gold font-semibold">Стоматологическая клиника</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest hover:text-premium-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/77711625532"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-premium-gold text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-premium-accent transition-all duration-300"
          >
            Записаться
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-premium-accent"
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
            href="https://wa.me/77711625532"
            className="bg-premium-gold text-white text-center py-3 rounded-md font-bold mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Записаться на приём
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
