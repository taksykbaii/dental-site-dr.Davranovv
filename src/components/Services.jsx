import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Heart, Zap, Award, Star } from 'lucide-react';

const services = [
  {
    title: 'Имплантация',
    description: 'Восстановление зубов по современным протоколам. Скидка 50% на все импланты.',
    icon: Sparkles,
    price: 'от 120 000 ₸',
  },
  {
    title: 'Виниры',
    description: 'Создание идеальной «голливудской» улыбки с помощью тончайших керамических накладок.',
    icon: Award,
    price: 'от 80 000 ₸',
  },
  {
    title: 'Лечение зубов',
    description: 'Безболезненное лечение кариеса и каналов под микроскопом с использованием лучших материалов.',
    icon: Shield,
    price: 'от 15 000 ₸',
  },
  {
    title: 'Ортодонтия',
    description: 'Исправление прикуса любой сложности: брекет-системы и элайнеры для детей и взрослых.',
    icon: Zap,
    price: 'от 250 000 ₸',
  },
  {
    title: 'Отбеливание',
    description: 'Бережное осветление эмали до 8 тонов за один визит без повышения чувствительности.',
    icon: Star,
    price: 'от 45 000 ₸',
  },
  {
    title: 'Хирургия',
    description: 'Удаление зубов мудрости любой сложности и костная пластика в комфортных условиях.',
    icon: Heart,
    price: 'от 20 000 ₸',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-premium-accent mb-4">Наши Услуги</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Полный спектр стоматологических услуг с использованием передового оборудования и материалов ведущих мировых производителей.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 border border-gray-100 rounded-2xl bg-premium-light hover:shadow-2xl hover:shadow-premium-gold/10 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-premium-gold group-hover:text-white transition-colors duration-300">
                <service.icon size={28} className="text-premium-gold group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-premium-accent">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200/50">
                <span className="text-premium-gold font-bold">{service.price}</span>
                <a href="#contact" className="text-sm font-semibold text-premium-accent hover:text-premium-gold uppercase tracking-wider">Подробнее</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
