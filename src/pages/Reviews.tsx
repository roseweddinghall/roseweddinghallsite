import React, { useState, useEffect, useRef } from 'react';
import yorumlar, { Yorum } from '../data/yorumlar';

const GoogleLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

// Google'daki varsayılan profil renklerine benzer tonlar
const avatarRenkleri = ['#1a73e8', '#c2185b', '#7b1fa2', '#2e7d32', '#00838f', '#5d4037', '#ef6c00', '#455a64'];

const KISA_SINIR = 380;

const YorumKarti: React.FC<{ yorum: Yorum; index: number }> = ({ yorum, index }) => {
  const [acik, setAcik] = useState(false);
  const uzun = yorum.metin.length > KISA_SINIR;
  let gosterilen = yorum.metin;
  if (uzun && !acik) {
    const kesim = yorum.metin.lastIndexOf(' ', KISA_SINIR);
    gosterilen = yorum.metin.slice(0, kesim > 0 ? kesim : KISA_SINIR).replace(/[\s,.;:…]+$/, '') + '…';
  }
  const harf = yorum.ad.charAt(0).toLocaleUpperCase('tr');

  return (
    <article className="break-inside-avoid mb-6 bg-white rounded-2xl p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(164,88,90,0.18)] hover:shadow-[0_10px_30px_-8px_rgba(164,88,90,0.35)] transition-shadow duration-300 border-2 border-[#a4585a]/25 hover:border-[#a4585a]/45 ring-4 ring-rose-50">
      <header className="flex items-center gap-3 mb-3">
        <div
          className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-white text-lg font-medium"
          style={{ backgroundColor: avatarRenkleri[index % avatarRenkleri.length] }}
          aria-hidden="true"
        >
          {harf}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-900 text-[15px] leading-tight truncate">{yorum.ad}</p>
          {yorum.sube && (
            <p className="text-[11px] text-[#a4585a] font-semibold uppercase tracking-wider mt-0.5">{yorum.sube}</p>
          )}
        </div>
        <GoogleLogo className="w-6 h-6 shrink-0" />
      </header>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex" aria-label="5 üzerinden 5 yıldız">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-[#fbbc04]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>

      <p className="text-gray-700 text-[15px] leading-relaxed whitespace-pre-line">{gosterilen}</p>

      {uzun && (
        <button
          type="button"
          onClick={() => setAcik(!acik)}
          className="mt-3 text-sm font-semibold text-[#a4585a] hover:underline"
        >
          {acik ? 'Daha az göster' : 'Devamını oku'}
        </button>
      )}
    </article>
  );
};

type Sube = NonNullable<Yorum['sube']>;

const SUBE_BUTONLARI: { sube: Sube; etiket: string }[] = [
  { sube: 'Eryaman Şubesi', etiket: 'ERYAMAN' },
  { sube: 'Batıkent Şubesi', etiket: 'BATIKENT' },
];

// Sayfa ilk açıldığında yorumlar şubelere göre karışık görünsün
const karistir = (liste: Yorum[]): Yorum[] => {
  const kopya = [...liste];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
};

// Bu yorumlar her zaman en başta (bu sırayla) görünür; diğerleri karışık gelir
const SABIT_YORUMLAR = ['Deniz Beytaş', 'Özlem Kelalioğlu', 'Tuba Alphan'];
const siraliYorumlar = (): Yorum[] => [
  ...SABIT_YORUMLAR.map((ad) => yorumlar.find((y) => y.ad === ad)).filter((y): y is Yorum => !!y),
  ...karistir(yorumlar.filter((y) => !SABIT_YORUMLAR.includes(y.ad))),
];

const Reviews: React.FC = () => {
  const [karisikYorumlar] = useState<Yorum[]>(siraliYorumlar);
  const [seciliSube, setSeciliSube] = useState<Sube | null>(null);
  const gosterilen = seciliSube
    ? karisikYorumlar.filter((y) => y.sube === seciliSube)
    : karisikYorumlar;
  const sabitler = gosterilen.filter((y) => SABIT_YORUMLAR.includes(y.ad));
  const digerleri = gosterilen.filter((y) => !SABIT_YORUMLAR.includes(y.ad));

  const [stats, setStats] = useState({
    rating: 0,
    reviews: 0,
    satisfaction: 0,
    weddings: 0
  });

  const statsRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsRef.current) {
          statsRef.current = true;

          // Animated counting
          const duration = 2000; // 2 seconds
          const steps = 60;
          const interval = duration / steps;

          let currentStep = 0;
          timerRef.current = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setStats({
              rating: Number((4.6 * progress).toFixed(1)),
              reviews: Math.floor(800 * progress),
              satisfaction: Math.floor(92 * progress),
              weddings: Math.floor(450 * progress)
            });

            if (currentStep >= steps) {
              if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
              }
              setStats({
                rating: 4.6,
                reviews: 800,
                satisfaction: 92,
                weddings: 450
              });
            }
          }, interval);
        }
      },
      { threshold: 0.3 }
    );

    const statsElement = document.getElementById('stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (statsElement) {
        observer.unobserve(statsElement);
      }
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 bg-gradient-to-br from-rose-50/50 via-white to-rose-50/30 border-b border-rose-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-primary rounded-sm shadow-sm"></span>
              <span className="text-xs font-iso font-semibold uppercase tracking-widest text-[#a4585a]">
                MÜŞTERİ DENEYİMLERİ
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-tight mb-6">
              Bizimle 'Evet' diyenlerin hikayelerini keşfedin.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Rose Wedding Hall'da unutulmaz bir deneyim yaşayan çiftlerimizin samimi görüşleri ve puanları.
            </p>
          </div>
        </div>
      </section>

      {/* İstatistikler */}
      <section id="stats-section" className="py-16 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-2 animate-float">
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                {stats.rating.toFixed(1)}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest font-semibold">PUANLAMA</div>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-2 animate-float animation-delay-2000">
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                {stats.reviews}+
              </div>
              <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest font-semibold">GERÇEK YORUM</div>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-2 animate-float" style={{ animationDelay: '1s' }}>
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                %{stats.satisfaction}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest font-semibold">MEMNUNİYET</div>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col items-center justify-center transform hover:-translate-y-2 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                {stats.weddings}+
              </div>
              <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest font-semibold">MUTLU DÜĞÜN</div>
            </div>
          </div>
        </div>
      </section>

      {/* Yorumlar */}
      <section className="py-10 bg-gradient-to-b from-white via-rose-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
            {SUBE_BUTONLARI.map(({ sube, etiket }) => {
              const aktif = seciliSube === sube;
              return (
                <button
                  key={sube}
                  type="button"
                  aria-pressed={aktif}
                  onClick={() => setSeciliSube(aktif ? null : sube)}
                  className={`px-7 sm:px-9 py-2.5 rounded-full border text-sm sm:text-base font-display font-medium tracking-[0.15em] transition-all duration-300 ${
                    aktif
                      ? 'bg-gradient-to-r from-[#a4585a] to-[#d9a0a0] text-white border-transparent shadow-lg shadow-rose-200'
                      : 'bg-white text-[#a4585a] border-[#a4585a]/40 hover:border-[#a4585a] hover:shadow-md'
                  }`}
                >
                  {etiket}
                </button>
              );
            })}
          </div>
          {/* Sabit yorumlar en üstte yan yana */}
          {sabitler.length > 0 && (
            <div key={`sabit-${seciliSube ?? 'hepsi'}`} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {sabitler.map((yorum, index) => (
                <YorumKarti key={yorum.ad} yorum={yorum} index={index} />
              ))}
            </div>
          )}
          <div key={seciliSube ?? 'hepsi'} className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {digerleri.map((yorum, index) => (
              <YorumKarti key={yorum.ad} yorum={yorum} index={index + sabitler.length} />
            ))}
          </div>
        </div>
      </section>

      {/* More Reviews CTA */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 bg-white shadow-sm border border-gray-100 rounded-full text-[10px] font-iso font-bold tracking-[0.2em] text-[#a4585a] mb-12 uppercase">
            DENEYİMLERİNİZ BİZE IŞIK TUTUYOR
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-gray-900 mb-8">
            Daha Fazla Yorum Görün
          </h2>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Google'ın şeffaf ve gerçek kullanıcı deneyimleriyle şubelerimizin tüm yorumlarını inceleyin,
            mutluluğumuza ortak olan yüzlerce çiftin hikayesini keşfedin.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {[
              { sube: 'Eryaman Şubesi', link: 'https://share.google/1aTMFLenpJQSdLjVH' },
              { sube: 'Batıkent Şubesi', link: 'https://share.google/vXuUxq3TyAUeJPSpZ' },
            ].map((s) => (
              <div key={s.link} className="relative inline-block group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#a4585a] to-[#f6b0b0] rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center bg-white text-gray-900 pl-4 pr-8 py-4 rounded-full font-display font-medium hover:text-[#a4585a] transition-all duration-300"
                >
                  <div className="mr-4 p-2 bg-gray-50 rounded-full group-hover:bg-rose-50 transition-colors">
                    <GoogleLogo className="w-6 h-6" />
                  </div>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-lg">{s.sube}</span>
                    <span className="text-xs text-gray-500 font-iso">Google yorumlarını gör</span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;

