import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const Register = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <img src="/images/logo.png" alt="RevFlow" className="h-12 w-auto" />
      </div>

      <div className="bg-white p-8 md:p-10 rounded-[32px] border-2 border-gray-100 shadow-xl shadow-blue-900/5 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-2 text-revflow-blue">Регистрация</h2>
        <p className="text-gray-500 text-center mb-8">Начните собирать отзывы уже сегодня</p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Ваше имя</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Иван Иванов"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:border-revflow-blue focus:ring-revflow-blue outline-none transition-all text-revflow-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email адрес</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="example@mail.kz"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:border-revflow-blue focus:ring-revflow-blue outline-none transition-all text-revflow-blue"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Пароль</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Минимум 8 символов"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:border-revflow-blue focus:ring-revflow-blue outline-none transition-all text-revflow-blue"
              />
            </div>
          </div>

          <div className="flex items-start gap-3 py-2">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded border-gray-300 text-revflow-blue focus:ring-revflow-blue" required />
            <span className="text-xs text-gray-500">
              Я согласен с <a href="#" className="text-revflow-blue font-bold">Условиями использования</a> и <a href="#" className="text-revflow-blue font-bold">Политикой конфиденциальности</a>
            </span>
          </div>

          <button className="w-full bg-revflow-blue text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
            Создать аккаунт <ArrowRight size={20} />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Уже есть аккаунт? <a href="#" className="text-revflow-blue font-bold hover:underline">Войти</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
