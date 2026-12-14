import React, { useCallback, useEffect, useState } from 'react';
import galeri from '../data/galeri.json';
import { batikent as sube } from '../data/subeler';
import { Ikon, Reveal, SubeGiris, SubeHizmetler, SubeKonum } from '../components/SubeSayfasi';


// YouTube tanıtım videosu (https://www.youtube.com/watch?v=UeSJsmfYbIU)
// Video değişirse sadece bu kimliği güncellemek yeterli.
const TANITIM_VIDEOSU = 'UeSJsmfYbIU';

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
      <SubeGiris sube={sube} />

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

      {/* Tanıtım videosu */}
      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 lg:mb-8 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Tanıtım Videosu</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-medium text-gradient leading-snug pb-1">Batıkent şubemizi yakından tanıyın</h2>
          </Reveal>
          <Reveal yon="up">
            <div className="relative w-full aspect-video overflow-hidden rounded-2xl shadow-xl shadow-rose-900/10 ring-1 ring-rose-100 bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${TANITIM_VIDEOSU}?rel=0`}
                title="Rose Wedding Hall Batıkent Şubesi Tanıtım Videosu"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </Reveal>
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

      <SubeHizmetler />

      <SubeKonum sube={sube} />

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
