import React from 'react';
import { Phone, MapPin, Clock, Instagram, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-premium-accent text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white">Контакты</h2>
            <p className="text-gray-400 mb-12 max-w-md">
              Мы всегда на связи, чтобы помочь вам обрести здоровую и красивую улыбку. Запишитесь на консультацию прямо сейчас.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-premium-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Адрес</h4>
                  <p className="text-gray-400">г. Астана, ул. Санжара Асфендиярова, 6</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-premium-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Телефон</h4>
                  <p className="text-gray-400">+7 (771) 162-55-32</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="text-premium-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Режим работы</h4>
                  <p className="text-gray-400">Круглосуточно (24/7)</p>
                  <p className="text-xs text-premium-gold mt-1">По предварительной записи</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="https://instagram.com/dr.davranov_kz" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-premium-gold transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/77711625532" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-premium-gold transition-colors">
                <Send size={24} />
              </a>
            </div>
          </div>

          <div className="bg-white p-2 rounded-3xl h-[450px] overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2506.3813!2d71.378875!3d51.133582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDA4JzAwLjkiTiA3McKwMjInNDMuOSJF!5e0!3m2!1sen!2skz!4v1620630000000!5m2!1sen!2skz"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Map"
            ></iframe>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10 mt-24 pt-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Dr. Davranov. Все права защищены.</p>
      </div>
    </section>
  );
};

export default Contact;
