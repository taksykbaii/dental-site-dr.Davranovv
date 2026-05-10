import React from 'react';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Алия С.',
    text: 'Очень довольна клиникой! Доктор Давранов — настоящий профессионал. Делала имплантацию, всё прошло идеально и без боли. Огромное спасибо за мою новую улыбку!',
    rating: 5,
  },
  {
    name: 'Марат К.',
    text: 'Круглосуточный режим выручил! Зуб разболелся ночью, приехал без записи. Приняли сразу, всё вылечили. Сервис на высшем уровне, оборудование новое.',
    rating: 5,
  },
  {
    name: 'Елена В.',
    text: 'Приятная атмосфера, вежливый персонал и очень чисто. Цены соответствуют качеству. Теперь всей семьей ходим только сюда.',
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 bg-premium-light">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-premium-accent mb-4">Отзывы Пациентов</h2>
          <div className="w-24 h-1 bg-premium-gold mx-auto mb-6"></div>
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-premium-gold text-premium-gold" />
              ))}
            </div>
            <span className="font-bold text-lg">4.9 / 5</span>
          </div>
          <p className="text-gray-500">Более 500 положительных оценок на 2ГИС</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm relative">
              <Quote className="absolute top-6 right-8 text-premium-gold/10" size={60} />
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-premium-gold text-premium-gold" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                "{review.text}"
              </p>
              <h4 className="font-bold text-premium-accent">— {review.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://2gis.kz/astana/firm/70000001064201228/tab/reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-premium-accent font-bold hover:text-premium-gold transition-colors"
          >
            Читать все отзывы на 2ГИС
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
