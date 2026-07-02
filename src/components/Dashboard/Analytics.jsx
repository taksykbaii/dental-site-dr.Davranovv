import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts';
import { TrendingUp, TrendingDown, Clock, Trophy } from 'lucide-react';
import { useState } from 'react';

const dailyData = [
  { date: '01.06', taps: 23 },
  { date: '02.06', taps: 45 },
  { date: '03.06', taps: 31 },
  { date: '04.06', taps: 56 },
  { date: '05.06', taps: 89 },
  { date: '06.06', taps: 42 },
  { date: '07.06', taps: 67 },
];

const sourceData = [
  { name: 'NFC', value: 78, color: '#1D4ED8' },
  { name: 'QR', value: 22, color: '#93C5FD' },
];

const deviceData = [
  { name: 'iOS', value: 45, color: '#1D4ED8' },
  { name: 'Android', value: 38, color: '#3B82F6' },
  { name: 'Desktop', value: 17, color: '#BFDBFE' },
];

const cardComparison = [
  { code: 'KZ-000047', branch: 'Алматы, Центр', taps7d: 156, taps30d: 612, trend: 12 },
  { code: 'KZ-000048', branch: 'Астана, ТРЦ', taps7d: 43, taps30d: 201, trend: -3 },
];

const Heatmap = () => {
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-[50px_repeat(24,1fr)] gap-1">
          <div className=""></div>
          {hours.map(h => (
            <div key={h} className="text-[9px] text-gray-400 text-center">{h.split(':')[0]}</div>
          ))}
          {days.map(day => (
            <div key={day} className="contents">
              <div className="text-xs font-bold text-gray-500 flex items-center">{day}</div>
              {Array.from({ length: 24 }).map((_, i) => {
                const val = Math.floor(Math.random() * 50);
                const bg = val === 0 ? 'bg-white' : val < 15 ? 'bg-[#DBEAFE]' : val < 35 ? 'bg-[#93C5FD]' : 'bg-[#1D4ED8]';
                return (
                  <div
                    key={i}
                    className={`h-6 rounded-sm ${bg} cursor-pointer hover:ring-2 ring-black transition-all`}
                    title={`${day} ${i}:00 — ${val} касаний`}
                  ></div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Analytics = () => {
  const [range, setRange] = useState('7');

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-revflow-blue">Аналитика</h2>
        <div className="flex bg-white p-1 rounded-xl border border-gray-100">
          {['7', '30', '90'].map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                range === r ? 'bg-revflow-blue text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {r} дней
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Касания сегодня', val: '23', trend: '+12%', up: true },
          { label: 'За 7 дней', val: '156', trend: '+5%', up: true },
          { label: 'За 30 дней', val: '612', trend: '-3%', up: false },
          { label: 'Всего', val: '4,231', trend: '+18%', up: true },
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-sm mb-2">{s.label}</p>
            <div className="flex justify-between items-end">
              <span className="text-3xl font-bold text-revflow-blue">{s.val}</span>
              <span className={`flex items-center text-sm font-bold ${s.up ? 'text-green-500' : 'text-red-500'}`}>
                {s.up ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
                {s.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-8 text-revflow-blue">Динамика касаний</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <Tooltip
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="taps" stroke="#1D4ED8" strokeWidth={3} dot={{ r: 4, fill: '#1D4ED8' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-8 text-revflow-blue">Источник</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sourceData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-8 mt-4">
              {sourceData.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }}></div>
                  <span className="text-sm font-bold">{s.name} {s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
         <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-8 text-revflow-blue">Устройства</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deviceData} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 10, 10, 0]}>
                   {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
            <Trophy className="text-revflow-blue mb-4" size={40} />
            <p className="text-gray-500 mb-1">Лучший день</p>
            <h4 className="text-2xl font-bold text-revflow-blue">Пятница</h4>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
            <Clock className="text-revflow-blue mb-4" size={40} />
            <p className="text-gray-500 mb-1">Пиковое время</p>
            <h4 className="text-2xl font-bold text-revflow-blue">19:00 — 21:00</h4>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm mb-8">
        <h3 className="text-xl font-bold mb-8 text-revflow-blue">Тепловая карта активности</h3>
        <Heatmap />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100">
          <h3 className="text-xl font-bold text-revflow-blue">Сравнение карточек</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm uppercase">
                <th className="px-8 py-4">Карточка</th>
                <th className="px-8 py-4">Филиал</th>
                <th className="px-8 py-4 text-center">За 7 дней</th>
                <th className="px-8 py-4 text-center">За 30 дней</th>
                <th className="px-8 py-4">Тренд</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cardComparison.map(c => (
                <tr key={c.code} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 font-mono font-bold">{c.code}</td>
                  <td className="px-8 py-4">{c.branch}</td>
                  <td className="px-8 py-4 text-center font-bold">{c.taps7d}</td>
                  <td className="px-8 py-4 text-center font-bold">{c.taps30d}</td>
                  <td className="px-8 py-4">
                    <span className={`flex items-center font-bold ${c.trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {c.trend > 0 ? '↑' : '↓'} {Math.abs(c.trend)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
