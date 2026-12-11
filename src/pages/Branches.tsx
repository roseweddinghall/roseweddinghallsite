import React from 'react';
import { Link } from 'react-router-dom';
import { subeler } from '../data/subeler';
import { Ikon, ikonlar, Reveal } from '../components/SubeSayfasi';
import { WhatsAppIcon, whatsappLink } from '../components/WhatsAppButton';

const Branches: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-iso">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 bg-gradient-to-br from-rose-50/50 via-white to-rose-50/30 border-b border-rose-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-gray-800 rounded-sm"></span>
              <span className="text-xs font-iso font-medium uppercase tracking-wider text-gray-600">
                ŞUBELERİMİZ
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-tight mb-6">
              Ankara'da 2 farklı lokasyonda hizmetinizdeyiz.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Modern ve şık salonlarımızda hayalinizdeki düğünü gerçekleştirin.
            </p>
          </div>
        </div>
      </section>

      {/* Şube kartları */}
      <section className="py-10 lg:py-16 bg-gradient-to-b from-white via-rose-50/40 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-14">
          {subeler.map((sube, index) => {
            const ters = index % 2 === 1;
            return (
              <Reveal key={sube.ad} yon={ters ? 'right' : 'left'}>
                <article className="group grid lg:grid-cols-2 rounded-3xl overflow-hidden bg-white ring-1 ring-rose-100 shadow-xl shadow-rose-900/10 hover:shadow-2xl hover:shadow-rose-900/20 hover:ring-rose-200 transition-all duration-500">
                  {/* Görsel */}
                  <Link to={sube.link} className={`relative block h-72 sm:h-96 lg:h-auto lg:min-h-[560px] overflow-hidden ${ters ? 'lg:order-2' : ''}`}>
                    <img
                      src={sube.kapakMobil}
                      srcSet={`${sube.kapakMobil} 1200w, ${sube.kapak} 2560w`}
                      sizes="(min-width:1024px) 50vw, 100vw"
                      alt={`Rose Wedding Hall ${sube.ad}`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#3d1f22]/85 via-[#572c30]/25 to-transparent" />
                    <span className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
                      {sube.salonlar.map((s) => (
                        <span key={s.ad} className="rounded-full bg-white/20 backdrop-blur-md ring-1 ring-white/40 text-white text-xs sm:text-sm font-medium px-3 py-1.5">
                          {s.ad} · {s.kapasite} kişi
                        </span>
                      ))}
                    </span>
                    <span className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <span className="block text-xs sm:text-sm uppercase tracking-[0.25em] text-rose-100/90 mb-1">{sube.ilce}</span>
                      <span className="block text-4xl sm:text-5xl font-display font-medium text-white leading-tight">{sube.ad}</span>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm text-white/90 group-hover:gap-3 transition-all duration-300">
                        Şubeyi keşfedin
                        <Ikon d="M5 12h14M13 6l6 6-6 6" className="w-4 h-4" />
                      </span>
                    </span>
                  </Link>

                  {/* Bilgiler */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col">
                    <p className="font-classic italic text-xl sm:text-2xl text-primary-700 leading-snug mb-6">{sube.tanitim}</p>

                    <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mb-6">
                      {sube.ozellikler.map((o, i) => (
                        <div
                          key={o.ad}
                          className="flex items-center gap-2 rounded-xl bg-rose-50/60 ring-1 ring-rose-100 px-2.5 py-2 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                          style={{ transitionDelay: `${i * 20}ms` }}
                        >
                          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-[#d48a8c] text-white flex items-center justify-center shadow-sm">
                            <Ikon d={ikonlar[o.ikon]} className="w-4 h-4" />
                          </span>
                          <span className="text-[12px] sm:text-[13px] font-medium text-gray-700 leading-tight">{o.ad}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto grid sm:grid-cols-5 gap-3 items-stretch">
                      <div className="sm:col-span-3 h-36 rounded-2xl overflow-hidden ring-1 ring-rose-100">
                        <iframe
                          src={sube.haritaEmbed}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`${sube.ad} Konumu`}
                        />
                      </div>
                      <div className="sm:col-span-2 flex flex-col justify-center gap-1 text-sm text-gray-600">
                        <span className="leading-snug">{sube.adres}</span>
                        <a href={`tel:${sube.telefon.replace(/\s/g, '')}`} className="font-medium text-gray-900 hover:text-primary transition-colors">
                          {sube.telefon}
                        </a>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <Link
                        to={sube.link}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-[#c47a7d] text-white text-sm font-semibold shadow-md shadow-primary/25 hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
                      >
                        DETAYLARI İNCELE
                        <Ikon d="M5 12h14M13 6l6 6-6 6" className="w-4 h-4" />
                      </Link>
                      <a
                        href={sube.haritaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-primary/70 text-primary text-sm font-semibold hover:bg-rose-50 transition-colors"
                      >
                        YOL TARİFİ
                      </a>
                      <a
                        href={whatsappLink(sube.telefon)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${sube.ad} WhatsApp`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5b] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        WHATSAPP
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Branches;
