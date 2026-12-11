import React from 'react';
import { WhatsAppIcon, whatsappLink } from './WhatsAppButton';
import useReveal from '../hooks/useReveal';

// Şube sayfalarının (Batıkent, Eryaman) ortak parçaları.

// Özellik simgeleri (24x24, çizgi)
export const ikonlar = {
  merdiven: 'M3 21h4v-4h4v-4h4V9h4V5h2',
  kolonsuz: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  tavan: 'M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4',
  suit: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z',
  koltuk: 'M5 11V8a3 3 0 013-3h8a3 3 0 013 3v3M3 13a2 2 0 014 0v2h10v-2a2 2 0 014 0v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4zM6 18v2M18 18v2',
  pist: 'M9 19V6l12-3v13M9 19c0 1.1-1.34 2-3 2s-3-.9-3-2 1.34-2 3-2 3 .9 3 2zm12-3c0 1.1-1.34 2-3 2s-3-.9-3-2 1.34-2 3-2 3 .9 3 2zM9 10l12-3',
  teras: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.36 6.36l-.7-.7M6.34 6.34l-.7-.7m12.72 0l-.7.7M6.34 17.66l-.7.7M16 12a4 4 0 11-8 0 4 4 0 018 0z',
  mescit: 'M20.35 15.35A9 9 0 018.65 3.65 9 9 0 1020.35 15.35z',
  cocuk: 'M12 2.5a5 5 0 00-5 5c0 3.2 2.5 6.5 5 6.5s5-3.3 5-6.5a5 5 0 00-5-5zM11 14l-.5 1.5h3L13 14M12 15.5c0 2-1.5 2.5-1.5 4.5s1.5 1.5 1.5 2',
  bebek: 'M10 2h4M9 5h6M9.5 5v1.6c0 .5-.2 1-.6 1.3A3.5 3.5 0 007 10.8V20a2 2 0 002 2h6a2 2 0 002-2v-9.2a3.5 3.5 0 00-1.9-2.9c-.4-.3-.6-.8-.6-1.3V5M7 13.5h3M7 17h3',
  iklim: 'M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07L19.07 4.93M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5',
  otopark: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM9 17V7h4a3 3 0 010 6H9',
};
export type IkonAdi = keyof typeof ikonlar;

export const Ikon: React.FC<{ d: string; className?: string }> = ({ d, className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const Reveal: React.FC<{ className?: string; yon?: 'up' | 'left' | 'right' | 'zoom'; gecikme?: number; children: React.ReactNode }> = ({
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

export type SubeBilgisi = {
  ad: string; // "Batıkent Şubesi"
  ilce: string; // "Yenimahalle · Ankara"
  tanitim: string;
  ozellikler: { ad: string; ikon: IkonAdi }[];
  salonlar: { kapasite: number; ad: string }[];
  telefon: string;
  eposta: string;
  adres: string;
  haritaEmbed: string;
  haritaLink: string;
  link: string;
  kapak: string;
  kapakMobil: string;
};

// Giriş: solda başlık, tanıtım, salon kapasiteleri ve WhatsApp; sağda özellikler
export const SubeGiris: React.FC<{ sube: SubeBilgisi }> = ({ sube }) => (
  <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-[#f7ece6] pt-28 pb-8 lg:pt-40 lg:pb-14 border-b border-rose-100/60">
    <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-rose-200/40 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-[#e8c9b5]/40 blur-3xl" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
      {/* Sol sütun: masaüstünde dikeyde ortalı; telefonda öğeler sırayla dizilir (özellikler araya girer) */}
      <div className="contents lg:flex lg:col-span-5 lg:flex-col lg:justify-center">
        <div className="order-1">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="w-2 h-2 bg-primary rounded-sm" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">{sube.ilce}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-[1.2] pb-2 mb-2 sm:mb-3">
            {sube.ad}
          </h1>
          <p className="text-[15px] sm:text-lg text-gray-600 leading-relaxed">{sube.tanitim}</p>
        </div>

        <div className="order-3 lg:mt-8">
          <div className="grid grid-cols-2 gap-3 mb-5">
            {sube.salonlar.map((s) => (
              <div key={s.ad} className="rounded-2xl bg-white/80 backdrop-blur ring-1 ring-rose-100 shadow-sm px-4 py-3 text-center">
                <div className="text-2xl sm:text-3xl font-display font-semibold text-primary leading-none">
                  {s.kapasite} <span className="text-sm sm:text-base font-medium text-primary/70">kişilik</span>
                </div>
                <div className="mt-1.5 text-xs sm:text-sm uppercase tracking-wider text-gray-600">{s.ad}</div>
              </div>
            ))}
          </div>
          <a
            href={whatsappLink(sube.telefon)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-semibold tracking-wide shadow-sm hover:bg-[#1ebe5b] hover:shadow-md transition-all duration-300"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WHATSAPP'TAN BİZE YAZIN
          </a>
        </div>
      </div>

      {/* Özellikler */}
      <div className="order-2 lg:col-span-7 lg:self-center">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {sube.ozellikler.map((o, i) => (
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
    </div>
  </section>
);

const hizmetler = ['Düğün', 'Kına', 'Nişan', 'Nikah', 'Sünnet'];
const kurumsal = ['Toplantı', 'Lansman', 'Kurumsal Etkinlik', 'Özel Davet'];

export const SubeHizmetler: React.FC = () => (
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
);

const konumIkonu = 'M17.66 16.66L13.41 20.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z';

export const SubeKonum: React.FC<{ sube: SubeBilgisi }> = ({ sube }) => (
  <section className="py-10 lg:py-14 bg-gradient-to-br from-rose-50/70 via-white to-[#f7ece6]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal className="grid lg:grid-cols-5 rounded-3xl overflow-hidden bg-white shadow-xl shadow-rose-900/10 ring-1 ring-rose-100">
        <div className="lg:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">Konum ve iletişim</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-display font-medium text-gradient leading-snug pb-1 mb-5">Sizi salonumuzda ağırlayalım</h2>
          <ul className="space-y-4 text-gray-700">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Ikon d={konumIkonu} className="w-5 h-5" />
              </span>
              <span className="text-sm sm:text-base pt-2">{sube.adres}</span>
            </li>
            <li className="flex gap-3 items-center">
              <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Ikon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" className="w-5 h-5" />
              </span>
              <a href={`tel:${sube.telefon.replace(/\s/g, '')}`} className="text-sm sm:text-base hover:text-primary transition-colors">
                {sube.telefon}
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Ikon d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" className="w-5 h-5" />
              </span>
              <a href={`mailto:${sube.eposta}`} className="text-sm sm:text-base break-all hover:text-primary transition-colors">
                {sube.eposta}
              </a>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={sube.haritaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              <Ikon d={konumIkonu} className="w-4 h-4" />
              YOL TARİFİ AL
            </a>
            <a
              href={whatsappLink(sube.telefon)}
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
            src={sube.haritaEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${sube.ad} Konumu`}
          />
        </div>
      </Reveal>
    </div>
  </section>
);
