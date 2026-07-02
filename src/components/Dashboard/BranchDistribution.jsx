import { useState } from 'react';
import { MapPin, ArrowRight, LayoutGrid, Info, Plus } from 'lucide-react';

const mockCards = [
  { id: 1, code: 'KZ-000001', status: 'ACTIVE', branch: null, taps: 12 },
  { id: 2, code: 'KZ-000002', status: 'ACTIVE', branch: null, taps: 5 },
  { id: 3, code: 'KZ-000047', status: 'ACTIVE', branch: 'Алматы, Центр', taps: 156 },
];

const mockBranches = [
  { id: 'b1', name: 'Алматы, Центр' },
  { id: 'b2', name: 'Астана, ТРЦ' },
];

const BranchDistribution = ({ currentPlan = 'FREE' }) => {
  const [selectedCards, setSelectedCards] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState('');

  const toggleCard = (id) => {
    setSelectedCards(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const canAddBranch = currentPlan === 'BUSINESS' || currentPlan === 'NETWORK';

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-revflow-blue">Распределение карточек</h2>
          <p className="text-gray-500">Назначайте ваши NFC-карточки филиалам для точной аналитики</p>
        </div>
        <button
          disabled={!canAddBranch}
          className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
            canAddBranch ? 'bg-revflow-blue text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
          title={!canAddBranch ? "Доступно с тарифа Бизнес" : ""}
        >
          <Plus size={20} /> Добавить филиал
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-revflow-blue">
            <LayoutGrid size={20} /> Нераспределенные
          </h3>
          <div className="space-y-3">
            {mockCards.filter(c => !c.branch).map(card => (
              <div
                key={card.id}
                onClick={() => toggleCard(card.id)}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                  selectedCards.includes(card.id) ? 'border-revflow-blue bg-blue-50' : 'border-gray-50 hover:border-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${selectedCards.includes(card.id) ? 'bg-revflow-blue' : 'bg-gray-200'}`}></div>
                  <span className="font-mono font-bold text-lg text-revflow-blue">{card.code}</span>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-bold uppercase">Активна</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
             <div className="mb-4">
                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">Выберите филиал</label>
                <select
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-3 outline-none focus:border-revflow-blue text-revflow-blue"
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                >
                  <option value="">Выберите заведение...</option>
                  {mockBranches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
             </div>
             <button
               disabled={selectedCards.length === 0 || !selectedBranch}
               className="w-full bg-revflow-blue text-white font-bold py-4 rounded-xl disabled:bg-gray-200 disabled:text-gray-400 transition-all flex items-center justify-center gap-2"
             >
               Назначить в филиал <ArrowRight size={20} />
             </button>
          </div>
        </div>

        <div className="space-y-6">
          {mockBranches.map(branch => (
            <div key={branch.id} className="bg-white rounded-3xl border-2 border-gray-100 p-8 shadow-sm">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-bold flex items-center gap-2 text-revflow-blue">
                   <MapPin size={20} /> {branch.name}
                 </h3>
                 <span className="text-sm text-gray-400">
                    {mockCards.filter(c => c.branch === branch.name).length} карт
                 </span>
               </div>
               <div className="space-y-2">
                  {mockCards.filter(c => c.branch === branch.name).map(card => (
                    <div key={card.id} className="p-3 bg-gray-50 rounded-xl flex justify-between items-center">
                       <span className="font-mono font-bold text-revflow-blue">{card.code}</span>
                       <span className="text-xs text-gray-500">{card.taps} касаний</span>
                    </div>
                  ))}
               </div>
            </div>
          ))}

          {!canAddBranch && (
             <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3">
               <Info className="text-revflow-blue shrink-0" size={20} />
               <p className="text-sm text-blue-800">
                 На бесплатном тарифе доступен только 1 филиал. <br />
                 <a href="#prices" className="font-bold underline">Улучшите тариф</a> для управления сетью заведений.
               </p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BranchDistribution;
