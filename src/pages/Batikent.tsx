import React, { useCallback, useEffect, useState } from 'react';
import galeri from '../data/galeri.json';
import { WhatsAppIcon, whatsappLink } from '../components/WhatsAppButton';
import useReveal from '../hooks/useReveal';

const TELEFON = '+90 553 394 92 00';
const EPOSTA = 'roseweddingivedik@gmail.com';
const ADRES = 'İvedik OSB, 1439. Sk. No: 1 İç Kapı: 121, 06378 Yenimahalle/Ankara';

// Özellik simgeleri (24x24, çizgi)
const ikonlar: Record<string, string> = {
  merdiven: 'M3 21h4v-4h4v-4h4V9h4V5h2',
  kolonsuz: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  tavan: 'M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4',
  suit: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z',
  pist: 'M9 19V6l12-3v13M9 19c0 1.1-1.34 2-3 2s-3-.9-3-2 1.34-2 3-2 3 .9 3 2zm12-3c0 1.1-1.34 2-3 2s-3-.9-3-2 1.34-2 3-2 3 .9 3 2zM9 10l12-3',
  teras: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.36 6.36l-.7-.7M6.34 6.34l-.7-.7m12.72 0l-.7.7M6.34 17.66l-.7.7M16 12a4 4 0 11-8 0 4 4 0 018 0z',
  mescit: 'M20.35 15.35A9 9 0 018.65 3.65 9 9 0 1020.35 15.35z',
  cocuk: 'M12 2.5a5 5 0 00-5 5c0 3.2 2.5 6.5 5 6.5s5-3.3 5-6.5a5 5 0 00-5-5zM11 14l-.5 1.5h3L13 14M12 15.5c0 2-1.5 2.5-1.5 4.5s1.5 1.5 1.5 2',
  bebek: 'M10 2h4M9 5h6M9.5 5v1.6c0 .5-.2 1-.6 1.3A3.5 3.5 0 007 10.8V20a2 2 0 002 2h6a2 2 0 002-2v-9.2a3.5 3.5 0 00-1.9-2.9c-.4-.3-.6-.8-.6-1.3V5M7 13.5h3M7 17h3',
  iklim: 'M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07L19.07 4.93M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5',
};

const ozellikler: { ad: string; ikon: keyof typeof ikonlar }[] = [
  { ad: 'Merdivenli Özel Gelin Damat Girişi', ikon: 'merdiven' },
  { ad: 'Kolonsuz Mimari', ikon: 'kolonsuz' },
  { ad: '7.5 Metre Tavan Yüksekliği', ikon: 'tavan' },
  { ad: 'VIP Süit Gelin Damat Odası', ikon: 'suit' },
  { ad: 'Geniş Pist', ikon: 'pist' },
  { ad: 'Teras Alanı', ikon: 'teras' },
  { ad: 'Mescit', ikon: 'mescit' },
  { ad: 'Palyaçolu Çocuk Oyun Alanı', ikon: 'cocuk' },
  { ad: 'Bebek Bakım Odası', ikon: 'bebek' },
  { ad: 'Gelişmiş İklimlendirme Sistemi', ikon: 'iklim' },
];

const hizmetler = ['Düğün', 'Kına', 'Nişan', 'Nikah', 'Sünnet'];
const kurumsal = ['Toplantı', 'Lansman', 'Kurumsal Etkinlik', 'Özel Davet'];

type Gorsel = { ad: string; aciklama: string; w: number; h: number };
const yol = (ad: string, boy: 'k' | 'm' | 'b') => `/images/galeri/${ad}-${boy}.webp`;

// Görseller galeri.json'dan otomatik gelir: batikent1, batikent2 ... ve gelin-odasi-1, gelin-odasi-2 ...
// Yeni görsel eklendikçe (aynı isim düzeniyle) bu sayfada da kendiliğinden görünür.
const kayitlar = galeri as Record<string, { w: number; h: number }>;
const sirala = (desen: RegExp, aciklama: string, onde: string[] = []): Gorsel[] => {
  const adlar = Object.keys(kayitlar)
    .filter((ad) => desen.test(ad))
    .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));
  const sirali = [...onde.filter((ad) => adlar.includes(ad)), ...adlar.filter((ad) => !onde.includes(ad))];
  return sirali.map((ad) => ({ ad, aciklama, w: kayitlar[ad].w, h: kayitlar[ad].h }));
};

// İlk görsel büyük gösterilir; ilk dördün sırası burada belirlenir.
const salonGorselleri = sirala(/^batikent\d+$/, 'Batıkent Şube Salon', ['batikent2', 'batikent3', 'batikent1', 'batikent4']);
const gelinOdasiGorselleri = sirala(/^gelin-odasi-\d+$/, 'Batıkent Şube Gelin Odası');
const tumGorseller = [...salonGorselleri, ...gelinOdasiGorselleri];

const Ikon: React.FC<{ d: string; className?: string }> = ({ d, className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

const Reveal: React.FC<{ className?: string; yon?: 'up' | 'left' | 'right' | 'zoom'; gecikme?: number; children: React.ReactNode }> = ({
  className = '',
  yon = 'up',
  gecikme = 0,
  children,
}) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal reveal-${yon} ${className}`} style={gecikme ? { transitionDelay: `${gecikme}ms` } : undefined}>
      {children}
    </div>
  );
};

const GorselKart: React.FC<{ g: Gorsel; onAc: () => void; className?: string; sizes: string; eager?: boolean }> = ({
  g,
  onAc,
  className = '',
  sizes,
  eager,
}) => (
  <button
    type="button"
    onClick={onAc}
    className={`group relative block w-full h-full overflow-hidden rounded-2xl bg-rose-50 shadow-md shadow-rose-900/10 ring-1 ring-rose-100 ${className}`}
    aria-label={`${g.aciklama} görselini büyüt`}
  >
    <img
      src={yol(g.ad, 'k')}
      srcSet={`${yol(g.ad, 'k')} 900w, ${yol(g.ad, 'm')} 1200w, ${yol(g.ad, 'b')} 2560w`}
      sizes={sizes}
      alt={`Rose Wedding Hall - ${g.aciklama}`}
      width={g.w}
      height={g.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
    />
    <span className="absolute inset-0 bg-gradient-to-t from-[#572c30]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <span className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-white/85 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <Ikon d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" className="w-4 h-4" />
    </span>
  </button>
);

const Batikent: React.FC = () => {
  const [secili, setSecili] = useState<number | null>(null);
  const kapat = useCallback(() => setSecili(null), []);
  const onceki = useCallback(() => setSecili((i) => (i === null ? i : (i - 1 + tumGorseller.length) % tumGorseller.length)), []);
  const sonraki = useCallback(() => setSecili((i) => (i === null ? i : (i + 1) % tumGorseller.length)), []);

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

  const aktif = secili !== null ? tumGorseller[secili] : null;

  return (
    <div className="min-h-screen bg-white font-iso">
      {/* Giriş + Özellikler */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-[#f7ece6] pt-28 pb-8 lg:pt-40 lg:pb-14 border-b border-rose-100/60">
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-[#e8c9b5]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-8 items-start">
          {/* Başlık */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="w-2 h-2 bg-primary rounded-sm" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Yenimahalle · Ankara</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-[1.2] pb-2 mb-2 sm:mb-3">
              Batıkent Şubesi
            </h1>
            <p className="text-[15px] sm:text-lg text-gray-600 leading-relaxed">
              7.5 metrelik yüksek tavanların altında, kolonsuz ve ferah salonumuzda; özel merdivenli girişinizle masalsı bir
              ilk adım atın, süit gelin damat odanızda hayallerinize son dokunuşu yapın.
            </p>
          </div>

          {/* Özellikler */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500 mb-3 sm:mb-4">Öne çıkan özellikler</h2>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {ozellikler.map((o, i) => (
                <Reveal key={o.ad} yon="zoom" gecikme={(i % 6) * 70}>
                  <div className="group h-full rounded-2xl bg-white/90 ring-1 ring-rose-100 shadow-sm hover:shadow-lg hover:shadow-rose-900/10 hover:-translate-y-1 transition-all duration-300 p-2.5 sm:p-4 flex items-center gap-2.5 sm:gap-3">
                    <span className="flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-primary to-[#d48a8c] text-white flex items-center justify-center shadow-md shadow-primary/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Ikon d={ikonlar[o.ikon]} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <span className="text-[12.5px] sm:text-[15px] font-medium text-gray-800 leading-snug">{o.ad}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Sayılar ve butonlar */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                ['650', 'Amore Salon'],
                ['850', 'Angel Salon'],
              ].map(([sayi, salon]) => (
                <div key={salon} className="rounded-2xl bg-white/80 backdrop-blur ring-1 ring-rose-100 shadow-sm px-4 py-3 text-center">
                  <div className="text-2xl sm:text-3xl font-display font-semibold text-primary leading-none">
                    {sayi} <span className="text-sm sm:text-base font-medium text-primary/70">kişilik</span>
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm uppercase tracking-wider text-gray-600">{salon}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappLink(TELEFON)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-semibold tracking-wide shadow-sm hover:bg-[#1ebe5b] hover:shadow-md transition-all duration-300"
              >
                <WhatsAppIcon className="w-5 h-5" />
                WHATSAPP'TAN YAZIN
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Salon görselleri */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 lg:mb-8 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Salonumuz</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-medium text-gradient leading-snug pb-1">Ferah, ışıltılı ve tamamen sizin</h2>
            <p className="mt-3 text-gray-600">Düğün anlarını galerimizde paylaşıyoruz; burada salonumuzu sizin hayalinizi bekleyen haliyle görün.</p>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px] grid-flow-dense gap-3 sm:gap-4">
            {salonGorselleri.map((g, i) => {
              const yerlesim =
                i === 0
                  ? 'col-span-2 lg:row-span-2 aspect-[3/2] lg:aspect-auto'
                  : i === 1
                  ? 'col-span-2 aspect-[3/2] lg:aspect-auto'
                  : 'aspect-square lg:aspect-auto';
              return (
                <Reveal key={g.ad} yon={i === 0 ? 'left' : i === 1 ? 'right' : 'up'} gecikme={i > 1 ? (i % 2) * 120 : 0} className={yerlesim}>
                  <GorselKart
                    g={g}
                    onAc={() => setSecili(i)}
                    sizes={i < 2 ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'}
                    eager={i === 0}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Süit gelin damat odası */}
      <section className="py-10 lg:py-14 bg-gradient-to-b from-[#f7ece6] via-rose-50/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 lg:mb-8 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">VIP Süit</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-medium text-gradient leading-snug pb-1">Gelin Damat Odası</h2>
            <p className="mt-3 text-gray-600">Büyük anın öncesinde nefes alacağınız, hazırlanacağınız ve sevdiklerinizle baş başa kalacağınız size özel alan.</p>
          </Reveal>

          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2">
            {gelinOdasiGorselleri.map((g, i) => (
              <Reveal key={g.ad} yon="up" gecikme={i * 90} className="flex-shrink-0 w-[70%] sm:w-auto snap-center aspect-[3/4]">
                <GorselKart g={g} onAc={() => setSecili(salonGorselleri.length + i)} sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 70vw" />
              </Reveal>
            ))}
          </div>
          <p className="sm:hidden mt-2 text-xs text-gray-400 text-center">Diğer görseller için kaydırın →</p>
        </div>
      </section>

      {/* Hizmetlerimiz */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Hizmetlerimiz</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-medium text-gradient leading-snug pb-1 mb-6">Her güzel başlangıç için</h2>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {hizmetler.map((h, i) => (
              <Reveal key={h} yon="zoom" gecikme={i * 70}>
                <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:py-3 border-2 border-transparent bg-gradient-to-r from-primary to-[#c47a7d] text-white text-sm sm:text-base font-medium shadow-md shadow-primary/25">
                  <Ikon d="M12 21s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 11c0 5.65-7 10-7 10z" className="w-4 h-4" />
                  {h}
                </span>
              </Reveal>
            ))}
          </div>
          <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {kurumsal.map((h, i) => (
              <Reveal key={h} yon="zoom" gecikme={(i + hizmetler.length) * 70}>
                <span className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 sm:py-3 border-2 border-primary/70 bg-white text-primary text-sm sm:text-base font-medium shadow-sm hover:bg-rose-50 transition-colors">
                  <Ikon d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.29 6.86L21 12l-5.71 2.14L13 21l-2.29-6.86L5 12l5.71-2.14L13 3z" className="w-4 h-4" />
                  {h}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Konum ve iletişim (tek yer) */}
      <section className="py-10 lg:py-14 bg-gradient-to-br from-rose-50/70 via-white to-[#f7ece6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid lg:grid-cols-5 rounded-3xl overflow-hidden bg-white shadow-xl shadow-rose-900/10 ring-1 ring-rose-100">
            <div className="lg:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Konum ve iletişim</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-display font-medium text-gradient leading-snug pb-1 mb-5">Sizi salonumuzda ağırlayalım</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Ikon d="M17.66 16.66L13.41 20.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" className="w-5 h-5" />
                  </span>
                  <span className="text-sm sm:text-base pt-2">{ADRES}</span>
                </li>
                <li className="flex gap-3 items-center">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Ikon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" className="w-5 h-5" />
                  </span>
                  <a href="tel:+905533949200" className="text-sm sm:text-base hover:text-primary transition-colors">{TELEFON}</a>
                </li>
                <li className="flex gap-3 items-center">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Ikon d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" className="w-5 h-5" />
                  </span>
                  <a href={`mailto:${EPOSTA}`} className="text-sm sm:text-base break-all hover:text-primary transition-colors">{EPOSTA}</a>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://share.google/UXXnXgOAlStYZRLgc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
                >
                  <Ikon d="M17.66 16.66L13.41 20.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" className="w-4 h-4" />
                  YOL TARİFİ AL
                </a>
                <a
                  href={whatsappLink(TELEFON)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5b] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WHATSAPP
                </a>
              </div>
            </div>
            <div className="lg:col-span-3 h-72 sm:h-96 lg:h-auto lg:min-h-[420px]">
              <iframe
                src="https://www.google.com/maps?q=1439.+Sokak+Rose+Wedding+Hall+İvedik&output=embed&zoom=17"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Batıkent Şubesi Konumu"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Büyük görsel görüntüleyici */}
      {aktif && (
        <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4" onClick={kapat} role="dialog" aria-modal="true">
          <button type="button" onClick={kapat} className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10" aria-label="Kapat">
            <Ikon d="M6 18L18 6M6 6l12 12" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onceki(); }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/10"
            aria-label="Önceki görsel"
          >
            <Ikon d="M15 19l-7-7 7-7" className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); sonraki(); }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/10"
            aria-label="Sonraki görsel"
          >
            <Ikon d="M9 5l7 7-7 7" className="w-5 h-5" />
          </button>
          <figure className="max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              key={aktif.ad}
              src={yol(aktif.ad, 'b')}
              alt={`Rose Wedding Hall - ${aktif.aciklama}`}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg"
              style={{ backgroundImage: `url(${yol(aktif.ad, 'k')})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
            />
            <figcaption className="mt-3 text-white/80 text-sm">
              {aktif.aciklama} · {secili! + 1} / {tumGorseller.length}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
};

export default Batikent;
