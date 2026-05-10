import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image Placeholder with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
          alt="Premium Dental Clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block text-premium-gold font-bold tracking-[0.3em] uppercase text-sm mb-4">
            Премиальная стоматология в Астане
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-premium-accent mb-6 leading-tight">
            Создаем улыбки, <br />
            <span className="italic text-premium-gold text-4xl md:text-6xl">которые меняют жизнь</span>
          </h1>
          <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-lg">
            Круглосуточная забота о вашем здоровье. Современные технологии, ведущие специалисты и комфорт премиум-класса.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="bg-premium-accent text-white px-8 py-4 rounded-full font-bold text-center hover:bg-premium-gold transition-all duration-300 shadow-lg"
            >
              Наши услуги
            </a>
            <div className="bg-white/80 border border-premium-gold/30 backdrop-blur-md px-8 py-4 rounded-full flex items-center justify-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="font-semibold text-premium-accent">Работаем 24/7</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-1 h-12 bg-premium-gold/30 rounded-full flex justify-center">
          <div className="w-1 h-4 bg-premium-gold rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
