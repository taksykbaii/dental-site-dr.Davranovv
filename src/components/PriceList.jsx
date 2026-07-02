import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Старт (FREE TRIAL)',
    price: 'БЕСПЛАТНО',
    period: '14 дней',
    badge: 'Подарок при регистрации 🎁',
    features: [
      'До 2 активных карточек',
      'Базовая аналитика (7 дней)',
      'QR-код',
      'Без кредитной карты',
    ],
    cta: 'Начать бесплатно',
    note: 'После 14 дней автоматически переходит на тариф Базовый',
    popular: false,
  },
  {
    name: 'Базовый',
    price: '2 990 ₸',
    period: 'мес',
    features: [
      'До 3 карточек',
      'Аналитика за 30 дней',
      'NFC + QR коды',
      '1 заведение',
      'Смена ссылки в любое время',
    ],
    cta: 'Выбрать тариф',
    popular: false,
  },
  {
    name: 'Бизнес',
    price: '7 990 ₸',
    period: 'мес',
    features: [
      'До 15 карточек',
      'Аналитика за 90 дней',
      'Несколько филиалов',
      'Тепловая карта активности',
      'Сравнение карточек',
      'Экспорт данных CSV',
    ],
    cta: 'Выбрать тариф',
    popular: true,
  },
  {
    name: 'Безлимит',
    price: '12 990 ₸',
    period: 'мес',
    features: [
      'Неограниченные карточки',
      'Аналитика за 12 месяцев',
      'Неограниченные филиалы',
      'Приоритетная поддержка',
      'API доступ',
      'Белый лейбл',
    ],
    cta: 'Выбрать тариф',
    popular: false,
  },
];

const PriceList = () => {
  return (
    <section id="prices" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Тарифные планы</h2>
          <div className="w-24 h-1 bg-revflow-blue mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Выберите подходящий тариф для вашего бизнеса. От небольших кафе до крупных торговых сетей.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border-2 transition-all duration-300 ${
                plan.popular ? 'border-revflow-blue shadow-2xl scale-105 z-10' : 'border-gray-100 hover:border-revflow-blue/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-revflow-blue text-white px-4 py-1 rounded-full text-xs font-bold uppercase flex items-center">
                  <Star size={12} className="mr-1 fill-white" /> ПОПУЛЯРНЫЙ
                </div>
              )}
              {plan.badge && (
                <div className="text-xs font-bold text-revflow-blue mb-2">{plan.badge}</div>
              )}
              <h3 className="text-xl font-bold mb-4 text-revflow-blue">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-[#1D4ED8]">{plan.price}</span>
                <span className="text-gray-500 ml-1">/{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <Check size={18} className="text-revflow-blue mr-2 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular
                    ? 'bg-revflow-blue text-white hover:opacity-90 shadow-lg'
                    : 'bg-gray-50 text-revflow-blue hover:bg-revflow-blue hover:text-white'
                }`}
              >
                {plan.cta}
              </button>
              {plan.note && (
                <p className="text-[10px] text-gray-400 mt-4 text-center">{plan.note}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Persuasive Text Block */}
        <div className="max-w-4xl mx-auto bg-blue-50 p-10 rounded-[40px] border border-blue-100 relative overflow-hidden">
          <div className="absolute top-[-20px] right-[-20px] text-blue-100 opacity-50">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="100" fill="currentColor"/>
            </svg>
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-revflow-blue mb-6">Почему это выгодно?</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Один новый клиент, пришедший благодаря отзыву, окупает подписку на месяц вперёд. <br />
              Рестораны с 50+ отзывами получают на 34% больше звонков из 2ГИС. <br />
              Ваши конкуренты уже собирают отзывы — начните сегодня.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceList;
