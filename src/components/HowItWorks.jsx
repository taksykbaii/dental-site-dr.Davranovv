import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Касание',
    description: 'Клиент прикладывает телефон к NFC-карточке или сканирует QR-код.',
    icon: '/images/icon-nfc-tap.png',
  },
  {
    title: 'Переход',
    description: 'Система мгновенно перенаправляет клиента на страницу вашего заведения.',
    icon: '/images/icon-redirect.png',
  },
  {
    title: 'Отзыв',
    description: 'Довольный клиент оставляет 5 звезд и положительный комментарий.',
    icon: '/images/icon-review-stars.png',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
       {/* Background Infographic Decoration (Subtle) */}
       <div className="absolute top-[10%] right-[-5%] opacity-5 w-[600px] h-auto pointer-events-none rotate-12">
        <img src="/images/infographic-how-it-works.png" alt="" className="w-full h-auto" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Как это работает</h2>
          <div className="w-24 h-1 bg-revflow-blue mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Три простых шага к идеальной репутации вашего бизнеса. Процесс занимает менее 10 секунд.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col lg:flex-row items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center text-center max-w-sm"
              >
                <div className="w-[80px] h-[80px] md:w-[120px] md:h-[120px] mb-8 bg-blue-50 rounded-full flex items-center justify-center p-4">
                  <img src={step.icon} alt={step.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-revflow-blue">{index + 1}. {step.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>

              {index < steps.length - 1 && (
                <div className="hidden lg:flex items-center pt-[40px] px-4 opacity-20">
                   <svg width="40" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 10H59M59 10L50 1M59 10L50 19" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
