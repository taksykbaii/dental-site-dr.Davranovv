import React from 'react';

const priceData = [
  {
    category: 'Терапия и диагностика',
    items: [
      { name: 'Консультация врача', price: 'Бесплатно' },
      { name: 'Лечение кариеса (средний)', price: 'от 15 000 ₸' },
      { name: 'Профессиональная чистка зубов', price: '25 000 ₸' },
      { name: 'Снимок зуба (прицельный)', price: '3 000 ₸' },
    ]
  },
  {
    category: 'Хирургия и имплантация',
    items: [
      { name: 'Удаление зуба (простое)', price: '15 000 ₸' },
      { name: 'Удаление зуба мудрости', price: 'от 25 000 ₸' },
      { name: 'Установка импланта (Корея)', price: 'от 120 000 ₸' },
      { name: 'Костная пластика', price: 'от 50 000 ₸' },
    ]
  },
  {
    category: 'Эстетика и ортопедия',
    items: [
      { name: 'Металлокерамическая коронка', price: '45 000 ₸' },
      { name: 'Циркониевая коронка', price: '85 000 ₸' },
      { name: 'Керамический винир (E-max)', price: 'от 90 000 ₸' },
      { name: 'Отбеливание Zoom 4', price: '80 000 ₸' },
    ]
  }
];

const PriceList = () => {
  return (
    <section id="prices" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-premium-accent mb-4">Цены на услуги</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Прозрачное ценообразование. Фиксированная стоимость без скрытых доплат.
          </p>
          <div className="mt-4 bg-premium-gold/10 inline-block px-4 py-2 rounded-full border border-premium-gold/20">
            <span className="text-premium-gold font-bold italic">Акция: -50% на все импланты!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {priceData.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <h3 className="text-2xl font-serif text-premium-accent border-b border-premium-gold/30 pb-3">{section.category}</h3>
              <div className="space-y-4">
                {section.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center group">
                    <span className="text-gray-700 group-hover:text-premium-gold transition-colors">{item.name}</span>
                    <div className="flex-grow mx-4 border-b border-dotted border-gray-300"></div>
                    <span className="font-bold text-premium-accent shrink-0">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-gray-400 max-w-lg mx-auto">
            * Указанные цены носят ознакомительный характер и не являются публичной офертой. 
            Точная стоимость лечения определяется врачом после очной консультации и диагностики.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PriceList;
