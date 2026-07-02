import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Что такое NFC-карточка RevFlow?',
    a: 'Это физическая карточка размером с банковскую, внутри которой встроен NFC-чип. Клиент прикладывает телефон — и мгновенно попадает на страницу отзывов вашего заведения в 2ГИС, Google или другом сервисе. Никаких приложений, никаких QR-кодов — просто касание.',
  },
  {
    q: 'Нужно ли клиенту устанавливать приложение?',
    a: 'Нет. NFC работает на всех современных смартфонах (iPhone 7 и новее, Android с NFC) без установки каких-либо приложений. Просто коснуться телефоном карточки.',
  },
  {
    q: 'Как быстро клиент попадёт на страницу отзывов?',
    a: 'Переход происходит мгновенно — менее чем за 0.1 секунды. Наш сервер оптимизирован так, чтобы клиент не видел никаких промежуточных загрузок.',
  },
  {
    q: 'Могу ли я изменить ссылку куда ведёт карточка?',
    a: 'Да, в любой момент через личный кабинет. Физическую карточку перепрошивать не нужно — вы меняете ссылку онлайн, и она сразу начинает работать.',
  },
  {
    q: 'Что если у меня несколько заведений?',
    a: 'Для каждого филиала создаётся отдельная группа карточек в вашем личном кабинете. Вы видите статистику по каждому заведению отдельно и можете управлять всеми точками из одного аккаунта.',
  },
  {
    q: 'Что такое QR-код и зачем он нужен?',
    a: 'QR-код — это дополнение к NFC-карточке. Некоторые клиенты привыкли сканировать QR. Мы предоставляем оба формата, чтобы охватить 100% ваших гостей.',
  },
  {
    q: 'Безопасно ли это для моих клиентов?',
    a: 'Абсолютно. Карточка содержит только ссылку на наш сервер, который перенаправляет на официальную страницу 2ГИС или Google. Никакие данные клиентов не собираются и не хранятся.',
  },
  {
    q: 'Что будет с карточкой если я не оплачу подписку?',
    a: 'Карточка продолжит перенаправлять клиентов, но расширенная аналитика станет недоступна. После 30 дней без оплаты карточка будет временно приостановлена.',
  },
  {
    q: 'Могу ли я сам настроить на какой сервис вести клиентов — 2ГИС, Google или Яндекс?',
    a: 'Да. В личном кабинете вы сами выбираете платформу для каждой карточки. Можно направить одни карточки на 2ГИС, другие — на Google Maps.',
  },
  {
    q: 'Как получить карточки после оплаты?',
    a: 'После оплаты вы получаете email с уникальным кодом активации. Физические карточки доставляются курьером по Казахстану в течение 3-5 рабочих дней. Вы самостоятельно активируете их в личном кабинете.',
  },
  {
    q: 'Есть ли бесплатный период?',
    a: 'Да! При регистрации вы получаете 14 дней бесплатного доступа к тарифу Базовый без привязки карты.',
  },
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 rounded-2xl border-2 transition-all duration-300 ${isOpen ? 'border-revflow-blue bg-[#EFF6FF] border-l-4' : 'border-gray-50 bg-white hover:border-gray-200'}`}>
      <button
        className="w-full px-8 py-6 text-left flex justify-between items-center"
        onClick={onClick}
      >
        <span className={`text-lg font-bold ${isOpen ? 'text-[#1D4ED8]' : 'text-gray-700'}`}>
          {question}
        </span>
        {isOpen ? <Minus className="text-[#1D4ED8]" /> : <Plus className="text-gray-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-6 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-gray-50/30">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Часто задаваемые вопросы</h2>
          <div className="w-24 h-1 bg-revflow-blue mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Узнайте больше о том, как RevFlow помогает вашему бизнесу расти.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
