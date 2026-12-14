import React, { useCallback, useEffect, useMemo, useState } from 'react';
import galeri from '../data/galeri.json';
import TanitimVideosu from '../components/TanitimVideosu';

type GaleriKaydi = { k: string; b: string; w: number; h: number };
const kayitlar = galeri as Record<string, GaleriKaydi>;

type Sube = 'Eryaman Şubesi' | 'Batıkent Şubesi';
const SUBE_BUTONLARI: { sube: Sube; etiket: string }[] = [
  { sube: 'Eryaman Şubesi', etiket: 'ERYAMAN' },
  { sube: 'Batıkent Şubesi', etiket: 'BATIKENT' },
];

// Batıkent şubesine ait görsellerin sırası ve açıklaması (dosya adı -> açıklama)
// NOT: Yeni eklenen görseller her zaman listenin SONUNA eklenir.
const BATIKENT_SIRA: [string, string][] = [
  // 1) İlk dans ve girişler
  ['giris', 'Gelin Damat Girişi'],
  ['ilk-dans-kuru-buz', 'İlk Dans'],
  ['giris2', 'Gelin Damat Girişi'],
  ['ilk-dans-1', 'İlk Dans'],
  ['2', 'İlk Dans'],
  ['ikinci-dans', 'İkinci Dans'],
  // 2) Pist: zeybek, halay, seğmenler
  ['zeybek', 'Zeybek'],
  ['zeybek-2', 'Zeybek'],
  ['halay-1', 'Halay'],
  ['halay-2', 'Halay'],
  ['segmenler', 'Seğmenler'],
  // 3) Kına
  ...Array.from({ length: 14 }, (_, i) => [`kina${i + 1}`, 'Kına Gecesi'] as [string, string]),
  // 4) Pasta ve after party
  ['pasta-1', 'Pasta Kesimi'],
  ['pasta2', 'Pasta Kesimi'],
  ['pasta3', 'Pasta Kesimi'],
  ...Array.from({ length: 7 }, (_, i) => [`after${i + 1}`, 'After Party'] as [string, string]),
  // 5) Batıkent şubesi salon ve gelin odası (Aralık 2026)
  ...[1, 2, 3, 4].map((i) => [`batikent${i}`, 'Batıkent Şube Salon'] as [string, string]),
  ...[1, 2, 3, 4, 5].map((i) => [`gelin-odasi-${i}`, 'Batıkent Şube Gelin Odası'] as [string, string]),
];

// Eryaman şubesine ait görseller (Aralık 2026)
const ERYAMAN_SIRA: [string, string][] = [
  ['eryaman-12', 'Gelin Damat Girişi'],
  ['eryaman-14', 'Gelin Damat Girişi'],
  ['eryaman-10', 'Gelin ve Damat'],
  ['eryaman-11', 'Gelin ve Damat'],
  ['eryaman-13', 'Gelin ve Damat'],
  ['eryaman-15', 'İlk Dans'],
  ['eryaman-16', 'İlk Dans'],
  ['eryaman-17', 'İlk Dans'],
  ['eryaman-18', 'İlk Dans'],
  ['eryaman-9', 'Dans'],
  ['eryaman-3', 'Gelin ve Damat'],
  ['eryaman-4', 'Gelin'],
  ['eryaman-8', 'Gelin'],
  ['eryaman-5', 'Gelin Damat Girişi'],
  ['eryaman-2', 'Gelin ve Damat'],
  ['eryaman-1', 'İlk Dans'],
  ['eryaman-6', 'Gelin'],
  ['eryaman-7', 'Eğlence'],
];

const tumGorseller = [
  ...BATIKENT_SIRA.map(([ad, aciklama]) => ({ ad, aciklama, sube: 'Batıkent Şubesi' as Sube })),
  ...ERYAMAN_SIRA.map(([ad, aciklama]) => ({ ad, aciklama, sube: 'Eryaman Şubesi' as Sube })),
]
  .filter(({ ad }) => kayitlar[ad])
  .map(({ ad, aciklama, sube }) => ({
    ...kayitlar[ad],
    alt: `Rose Wedding Hall ${sube} - ${aciklama}`,
    aciklama,
    sube,
  }));

const Gallery: React.FC = () => {
  const [secili, setSecili] = useState<number | null>(null);
  const [seciliSube, setSeciliSube] = useState<Sube | null>(null);
  const galleryImages = useMemo(
    () => (seciliSube ? tumGorseller.filter((g) => g.sube === seciliSube) : tumGorseller),
    [seciliSube]
  );
  const adet = galleryImages.length;

  const kapat = useCallback(() => setSecili(null), []);
  const onceki = useCallback(
    () => setSecili((i) => (i === null ? i : (i - 1 + adet) % adet)),
    [adet]
  );
  const sonraki = useCallback(
    () => setSecili((i) => (i === null ? i : (i + 1) % adet)),
    [adet]
  );

  useEffect(() => {
    if (secili === null) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key === 'Escape') kapat();
      if (e.key === 'ArrowLeft') onceki();
      if (e.key === 'ArrowRight') sonraki();
    };
    document.addEventListener('keydown', tus);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', tus);
      document.body.style.overflow = '';
    };
  }, [secili, kapat, onceki, sonraki]);

  // Sütun sayısı ekran genişliğine göre (mobil 1, tablet 2, masaüstü 3)
  const sutunSayisiHesapla = () =>
    typeof window === 'undefined' ? 3 : window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const [sutunSayisi, setSutunSayisi] = useState(sutunSayisiHesapla);
  useEffect(() => {
    const boyut = () => setSutunSayisi(sutunSayisiHesapla());
    window.addEventListener('resize', boyut);
    return () => window.removeEventListener('resize', boyut);
  }, []);

  // Görselleri sırayla en kısa sütuna yerleştir: sıralama soldan sağa, yukarıdan aşağı okunur
  const sutunlar = useMemo(() => {
    const cols: { image: (typeof galleryImages)[number]; index: number }[][] = Array.from({ length: sutunSayisi }, () => []);
    const yukseklik = new Array(sutunSayisi).fill(0);
    galleryImages.forEach((image, index) => {
      const hedef = yukseklik.indexOf(Math.min(...yukseklik));
      cols[hedef].push({ image, index });
      yukseklik[hedef] += image.h / image.w;
    });
    return cols;
  }, [sutunSayisi, galleryImages]);

  const aktif = secili !== null ? galleryImages[secili] : null;

  return (
    <div className="min-h-screen bg-white font-iso">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 bg-gradient-to-br from-rose-50/50 via-white to-rose-50/30 border-b border-rose-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-gray-800 rounded-sm"></span>
              <span className="text-xs font-iso font-medium uppercase tracking-wider text-gray-600">
                GALERİ
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-tight mb-6">
              Unutulmaz anlardan öne çıkan kareler.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Salonlarımız, düğünlerimiz ve özel anlarımızdan görsellerle hayalinizdeki düğün için ilham alın.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
            {SUBE_BUTONLARI.map(({ sube, etiket }) => {
              const aktifButon = seciliSube === sube;
              return (
                <button
                  key={sube}
                  type="button"
                  aria-pressed={aktifButon}
                  onClick={() => setSeciliSube(aktifButon ? null : sube)}
                  className={`px-7 sm:px-9 py-2.5 rounded-full border text-sm sm:text-base font-display font-medium tracking-[0.15em] transition-all duration-300 ${
                    aktifButon
                      ? 'bg-gradient-to-r from-[#a4585a] to-[#d9a0a0] text-white border-transparent shadow-lg shadow-rose-200'
                      : 'bg-white text-[#a4585a] border-[#a4585a]/40 hover:border-[#a4585a] hover:shadow-md'
                  }`}
                >
                  {etiket}
                </button>
              );
            })}
          </div>
          <div key={seciliSube ?? 'hepsi'} className="flex gap-4 lg:gap-6 items-start">
            {sutunlar.map((sutun, si) => (
              <div key={si} className="flex-1 min-w-0 flex flex-col gap-4 lg:gap-6">
                {sutun.map(({ image, index }) => (
                  <button
                    key={image.k}
                    type="button"
                    onClick={() => setSecili(index)}
                    className="relative group block w-full rounded-lg overflow-hidden border border-iso-border hover:shadow-xl transition-shadow duration-500 bg-rose-50/40"
                    aria-label={`${image.aciklama} görselini büyüt`}
                  >
                    <img
                      src={image.k}
                      alt={image.alt}
                      width={image.w}
                      height={image.h}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <p className="absolute bottom-0 left-0 right-0 p-4 text-left text-white text-sm font-iso font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {image.aciklama}
                    </p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      {/* Tanıtım videosu (Batıkent) */}
      {seciliSube !== 'Eryaman Şubesi' && (
        <section className="pb-12 lg:pb-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <TanitimVideosu />
          </div>
        </section>
      )}

      </section>

      {/* Lightbox */}
      {aktif && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
          onClick={kapat}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={kapat}
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Kapat"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onceki(); }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Önceki görsel"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); sonraki(); }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Sonraki görsel"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <figure className="max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              key={aktif.b}
              src={aktif.b}
              alt={aktif.alt}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg"
              style={{ backgroundImage: `url(${aktif.k})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
            />
            <figcaption className="mt-3 text-white/80 text-sm font-iso">
              {aktif.aciklama} · {secili! + 1} / {galleryImages.length}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
};

export default Gallery;
