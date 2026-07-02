import { useState } from 'react';
import { Nfc, Keyboard, CheckCircle, AlertCircle } from 'lucide-react';

const CardManagement = () => {
  const [cardCode, setCardCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState('');
  const [status, setStatus] = useState('idle');

  const handleNfcScan = async () => {
    setScanError('');
    setIsScanning(true);

    // @ts-ignore
    if (!('NDEFReader' in window)) {
      setScanError('Web NFC не поддерживается на этом устройстве. На iPhone введите код вручную с обратной стороны карточки.');
      setIsScanning(false);
      return;
    }

    try {
      // @ts-ignore
      const ndef = new window.NDEFReader();
      await ndef.scan();

      ndef.addEventListener("reading", ({ message }) => {
        for (const record of message.records) {
          if (record.recordType === "url") {
            const decoder = new TextDecoder();
            const url = decoder.decode(record.data);
            const code = url.split('/r/')[1]?.split('?')[0];
            if (code) {
              setCardCode(code);
              setStatus('success');
            }
          }
        }
        setIsScanning(false);
      });
    } catch {
      setScanError('Ошибка при сканировании. Убедитесь, что NFC включен.');
      setIsScanning(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-revflow-blue">Привязать NFC-карточку</h2>

      <div className="grid gap-8">
        <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-50 text-revflow-blue rounded-xl flex items-center justify-center">
              <Nfc size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl">Способ 1: Сканировать через телефон</h3>
              <p className="text-gray-500 text-sm">Просто поднесите карточку к телефону</p>
            </div>
          </div>

          {isScanning ? (
            <div className="text-center py-8">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-revflow-blue rounded-full animate-ping opacity-20"></div>
                <div className="relative bg-revflow-blue text-white p-6 rounded-full">
                  <Nfc size={40} />
                </div>
              </div>
              <p className="mt-6 font-bold text-revflow-blue">Поднесите карточку к задней части телефона...</p>
            </div>
          ) : (
            <button
              onClick={handleNfcScan}
              className="w-full bg-revflow-blue text-white font-bold py-4 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Использовать NFC телефона
            </button>
          )}

          {scanError && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 text-red-600 text-sm">
              <AlertCircle size={18} className="shrink-0" />
              <p>{scanError}</p>
            </div>
          )}
        </div>

        <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
              <Keyboard size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-revflow-blue">Способ 2: Введите код вручную</h3>
              <p className="text-gray-500 text-sm">Код указан на обратной стороне карточки</p>
            </div>
          </div>

          <div className="relative">
            <input
              type="text"
              value={cardCode}
              onChange={(e) => setCardCode(e.target.value.toUpperCase())}
              placeholder="KZ-000000"
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 text-xl font-mono focus:border-revflow-blue focus:ring-revflow-blue outline-none transition-all"
            />
            {status === 'success' && (
              <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" />
            )}
          </div>

          <button className="w-full mt-6 bg-revflow-blue text-white font-bold py-4 rounded-xl hover:opacity-90 transition-all">
            Привязать карточку
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardManagement;
