import { MessageCircle, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <img src="/images/logo.png" alt="RevFlow" className="h-9 w-auto mb-6" />
            <p className="text-gray-500 max-w-sm mb-6">
              Инновационное решение для сбора отзывов в Казахстане.
              Повышайте доверие клиентов и улучшайте рейтинг вашего бизнеса с помощью одного касания.
            </p>
            <div className="flex space-x-4">
              <a href="https://wa.me/77711419277" className="w-10 h-10 bg-revflow-blue text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-revflow-blue mb-6">Навигация</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-600 hover:text-revflow-blue transition-colors">Возможности</a></li>
              <li><a href="#how-it-works" className="text-gray-600 hover:text-revflow-blue transition-colors">Как это работает</a></li>
              <li><a href="#prices" className="text-gray-600 hover:text-revflow-blue transition-colors">Цены</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-revflow-blue transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-revflow-blue mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-600">
                <Phone size={18} className="mr-3 text-revflow-blue" />
                <a href="tel:+77711419277" className="hover:text-revflow-blue transition-colors">+7 771 141 9277</a>
              </li>
              <li className="flex items-center text-gray-600">
                <MessageCircle size={18} className="mr-3 text-revflow-blue" />
                <a href="https://wa.me/77711419277" className="hover:text-revflow-blue transition-colors">WhatsApp</a>
              </li>
              <li className="flex items-center text-gray-600">
                <Mail size={18} className="mr-3 text-revflow-blue" />
                <span>support@revflow.kz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} RevFlow. Все права защищены. Сделано в Казахстане 🇰🇿</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
