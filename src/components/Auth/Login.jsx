import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <img src="/images/logo.png" alt="RevFlow" className="h-12 w-auto" />
      </div>

      <div className="bg-white p-8 md:p-10 rounded-[32px] border-2 border-gray-100 shadow-xl shadow-blue-900/5 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-2 text-revflow-blue">С возвращением!</h2>
        <p className="text-gray-500 text-center mb-8">Войдите в свой аккаунт RevFlow</p>

        <form className="space-y-6">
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
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Пароль</label>
              <a href="#" className="text-xs font-bold text-revflow-blue hover:underline">Забыли пароль?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:border-revflow-blue focus:ring-revflow-blue outline-none transition-all text-revflow-blue"
              />
            </div>
          </div>

          <button className="w-full bg-revflow-blue text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
            Войти в систему <ArrowRight size={20} />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Нет аккаунта? <a href="#" className="text-revflow-blue font-bold hover:underline">Зарегистрироваться</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
