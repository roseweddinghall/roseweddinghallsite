import React, { useEffect, useState } from 'react';

// Samsung Internet'in "koyu mod" ayarı, siteye eklediğimiz "yalnızca açık renk" ayarını
// her zaman dinlemiyor ve renkleri zorla koyulaştırıyor. Bu durumda ziyaretçiye
// kısa, kapatılabilir bir bilgi notu gösteriyoruz (bir kez kapatınca tekrar çıkmaz).
const ANAHTAR = 'karanlikModNotuKapatildi';

const DarkModeNotice: React.FC = () => {
  const [goster, setGoster] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(ANAHTAR)) return;
    } catch {
      // localStorage kapalıysa yine de devam et
    }
    const samsung = /SamsungBrowser/i.test(navigator.userAgent);
    const karanlik = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (samsung && karanlik) {
      const t = setTimeout(() => setGoster(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const kapat = () => {
    setGoster(false);
    try {
      localStorage.setItem(ANAHTAR, '1');
    } catch {
      // yok say
    }
  };

  if (!goster) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      className="fixed left-3 right-3 bottom-24 z-50 sm:left-auto sm:right-6 sm:max-w-sm rounded-2xl bg-white border border-[#a4585a]/30 shadow-2xl p-4 animate-feature"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 shrink-0 rounded-full bg-rose-50 flex items-center justify-center text-[#a4585a]" aria-hidden="true">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 mb-1">Daha iyi bir görünüm için</p>
          <p className="text-[13px] leading-snug text-gray-600">
            Tarayıcınızın koyu modu sitemizin renklerini değiştiriyor. Tarayıcı menüsünden (⋮) koyu modu kapatarak sitemizi
            tasarlandığı haliyle görebilirsiniz.
          </p>
        </div>
      </div>
      <div className="flex justify-end mt-3">
        <button
          type="button"
          onClick={kapat}
          className="px-5 py-2 rounded-full bg-[#a4585a] text-white text-sm font-semibold hover:bg-[#8e4a4c] transition-colors"
        >
          Tamam
        </button>
      </div>
    </div>
  );
};

export default DarkModeNotice;
