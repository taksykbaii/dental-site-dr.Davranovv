import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-white">
      {/* Parallax Floating Review Card */}
      <div
        className="absolute right-[-100px] top-[20%] hidden md:block z-0 pointer-events-none opacity-12 animate-float-review"
        style={{
          width: '520px',
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      >
        <img
          src="/images/bg-review-float.png"
          alt=""
          className="w-full h-auto"
        />
      </div>

      {/* Floating Blue Dots */}
      <div className="absolute top-[15%] left-[10%] w-3 h-3 rounded-full bg-revflow-blue/20 animate-float-dot z-0" style={{ animationDuration: '4s' }}></div>
      <div className="absolute top-[60%] left-[5%] w-4 h-4 rounded-full bg-revflow-blue/15 animate-float-dot z-0" style={{ animationDuration: '7s' }}></div>
      <div className="absolute top-[80%] right-[15%] w-2 h-2 rounded-full bg-revflow-blue/25 animate-float-dot z-0" style={{ animationDuration: '5s' }}></div>
      <div className="absolute top-[30%] right-[40%] w-3 h-3 rounded-full bg-revflow-blue/10 animate-float-dot z-0" style={{ animationDuration: '8s' }}></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-revflow-blue font-bold tracking-widest uppercase text-sm mb-4">
            NFC Платформа для сбора отзывов в Казахстане
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-[#1D4ED8] mb-6 leading-tight">
            Превратите одно <br />
            <span className="text-revflow-blue">касание в отзыв</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg">
            Увеличивайте количество отзывов в 2ГИС, Google и Яндекс в 10 раз. Просто приложите телефон к карточке — и клиент на странице отзывов.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#prices"
              className="bg-revflow-blue text-white px-8 py-4 rounded-xl font-bold text-center hover:opacity-90 transition-all duration-300 shadow-xl shadow-blue-200"
            >
              Начать бесплатно
            </a>
            <a
              href="#how-it-works"
              className="bg-white border-2 border-revflow-blue text-revflow-blue px-8 py-4 rounded-xl font-bold text-center hover:bg-revflow-blue hover:text-white transition-all duration-300"
            >
              Как это работает
            </a>
          </div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-[#DBEAFE]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.41,131.58,124,202.23,101.18c40.39-13,74.49-33.66,119.16-44.74Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
