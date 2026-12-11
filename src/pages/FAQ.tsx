import React, { useState } from 'react';
import { Link } from 'react-router-dom';

type Sube = 'batikent' | 'eryaman';
type Filtre = 'hepsi' | Sube;

type Soru = {
  soru: string;
  // Her iki şube için aynı cevap
  cevap?: React.ReactNode;
  // Şubeye göre değişen cevap
  subeler?: Record<Sube, string>;
};

type Grup = { baslik: string; sorular: Soru[] };

const SUBE_ADI: Record<Sube, string> = { batikent: 'Batıkent Şubesi', eryaman: 'Eryaman Şubesi' };

// Soruları ve cevapları buradan düzenleyebilirsiniz.
const gruplar: Grup[] = [
  {
    baslik: 'Salonlar ve Olanaklar',
    sorular: [
      {
        soru: 'Salon kapasiteniz nedir?',
        subeler: {
          batikent: 'Angel Salon 850 kişiye, Amore Salon 650 kişiye kadar misafir ağırlayabilir.',
          eryaman: 'Angel Salon 660 kişiye kadar misafir ağırlar. 200 kişilik Amore Salon ise kına ve nişan gibi daha samimi organizasyonlar için idealdir.',
        },
      },
      {
        soru: 'Tavan yüksekliği ve salon yapısı nasıl?',
        subeler: {
          batikent: '7.5 metre tavan yüksekliğine sahip kolonsuz salonumuzda, hiçbir misafiriniz pisti kaçırmaz. Gelin damat için özel merdivenli bir giriş yolu bulunur.',
          eryaman: '5.5 metre tavan yüksekliğine sahip kolonsuz mimarisi sayesinde her masadan pist rahatça görülür.',
        },
      },
      {
        soru: 'Gelin damat odası var mı?',
        subeler: {
          batikent: 'Evet, VIP süit gelin damat odamızda düğün öncesinde rahatça hazırlanabilir, sevdiklerinizle baş başa vakit geçirebilirsiniz.',
          eryaman: 'Evet, konforlu gelin damat odamız hazırlık ve dinlenme için size özel olarak ayrılır.',
        },
      },
      {
        soru: 'Otopark imkânınız var mı?',
        subeler: {
          batikent: 'Evet, misafirleriniz için geniş ve ücretsiz otopark alanımız mevcuttur.',
          eryaman: 'Evet, misafirleriniz için hem açık hem kapalı otopark alanımız mevcuttur.',
        },
      },
      {
        soru: 'Çocuklar için oyun alanı var mı?',
        subeler: {
          batikent: 'Evet, palyaçolu çocuk oyun alanımızda minik misafirleriniz eğlenirken siz de gönül rahatlığıyla düğünün tadını çıkarırsınız.',
          eryaman: 'Eryaman şubemizde çocuk oyun alanı bulunmamaktadır.',
        },
      },
      {
        soru: 'Bebek bakım odası var mı?',
        subeler: {
          batikent: 'Evet, bebekli misafirleriniz için ayrı bir bebek bakım odamız bulunmaktadır.',
          eryaman: 'Eryaman şubemizde bebek bakım odası bulunmamaktadır.',
        },
      },
      {
        soru: 'Mescit var mı?',
        subeler: {
          batikent: 'Evet, misafirlerinizin ibadetlerini rahatça yerine getirebileceği mescidimiz mevcuttur.',
          eryaman: 'Eryaman şubemizde mescit bulunmamaktadır.',
        },
      },
      {
        soru: 'Teras alanı var mı?',
        cevap: 'Evet, her iki şubemizde de misafirlerinizin nefes alabileceği teras alanı bulunmaktadır.',
      },
      {
        soru: 'Ses, ışık ve havalandırma sistemleri ne durumdadır?',
        cevap: 'Salonlarımızda en yeni teknolojiye sahip profesyonel ses ve ışık sistemleri ile tam kapasiteli modern bir iklimlendirme sistemi mevcuttur. Düğün boyunca konforlu bir ortam garanti edilmektedir.',
      },
      {
        soru: 'Salonlarınıza ulaşım kolay mı?',
        cevap: 'Salonlarımıza tüm toplu taşıma araçlarıyla kolaylıkla ve rahatça ulaşım sağlanmaktadır.',
      },
    ],
  },
  {
    baslik: 'Organizasyon',
    sorular: [
      {
        soru: 'Hangi organizasyonlara ev sahipliği yapıyorsunuz?',
        cevap: 'Düğün, kına, nişan, nikah ve sünnet organizasyonlarınızın yanı sıra toplantı, seminer ve lansman gibi kurumsal etkinliklere de ev sahipliği yapıyoruz.',
      },
      {
        soru: 'Menü seçenekleriniz neler?',
        cevap: 'Misafirlerinize özel olarak hazırlanan Kokteyl, Özel (Special), Beyaz Et ve Kırmızı Et olmak üzere zengin menü alternatifleri sunmaktayız. Düğün menünüzü kararlaştırmadan önce ücretsiz menü tadımı yapabilirsiniz.',
      },
      {
        soru: 'Düğün günü organizasyon yöneticisi hizmeti veriyor musunuz?',
        cevap: 'Evet, hazırlık sürecinde ve düğün gününüz boyunca organizasyonun tüm akışını yönetecek, size özel bir düğün koçu görev almaktadır.',
      },
      {
        soru: 'Gelinlik, damatlık ve kuaför gibi hizmetler için desteğiniz bulunuyor mu?',
        cevap: (
          <>
            Sektörün güvenilir markalarıyla çözüm ortaklığı yürütüyoruz. Anlaşmalı firmalarımızda geçerli hediye çekleri ve özel
            ayrıcalıklar sunarak, hazırlık aşamasında bütçenize destek oluyoruz. 🎁{' '}
            <Link to="/is-birlikleri" className="text-primary font-medium underline underline-offset-4 hover:text-primary-700">
              İş birliklerimizi inceleyin
            </Link>
          </>
        ),
      },
    ],
  },
  {
    baslik: 'Rezervasyon',
    sorular: [
      {
        soru: 'Rezervasyon için ne kadar önceden başvurmalıyız?',
        cevap: 'Özellikle yoğun yaz dönemleri için en az 6 ay öncesinden rezervasyon yapmanızı öneririz. Ancak, düğün tarihinize yakın bir zamanda bile size en uygun alternatifleri sunmak için her zaman buradayız.',
      },
      {
        soru: 'Mevsimsel avantajlar veya indirimler sunuyor musunuz?',
        cevap: 'Yoğun olmayan sezonlar (genellikle kış veya hafta içi günler) için özel paketler ve indirimli fiyat seçeneklerimiz mevcuttur. Güncel kampanyalarımız için lütfen bizimle iletişime geçin.',
      },
    ],
  },
];

const SubeEtiketi: React.FC<{ sube: Sube }> = ({ sube }) => (
  <span
    className={`inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
      sube === 'batikent' ? 'bg-primary/10 text-primary-700' : 'bg-[#f1e4d8] text-[#8a5a3c]'
    }`}
  >
    {SUBE_ADI[sube]}
  </span>
);

const FAQ: React.FC = () => {
  const [acik, setAcik] = useState<string | null>(null);
  const [filtre, setFiltre] = useState<Filtre>('hepsi');

  const filtreler: [Filtre, string][] = [
    ['hepsi', 'Tüm Şubeler'],
    ['batikent', 'Batıkent'],
    ['eryaman', 'Eryaman'],
  ];

  return (
    <div className="min-h-screen bg-white font-iso">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-24 bg-gradient-to-br from-rose-50/50 via-white to-rose-50/30 border-b border-rose-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-gray-800 rounded-sm"></span>
              <span className="text-xs font-iso font-medium uppercase tracking-wider text-gray-600">
                SSS
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-gradient leading-tight mb-6">
              Sık sorulan sorular
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Salonlarımız ve organizasyon süreciniz hakkında merak edilenleri yanıtladık. Şubeye göre değişen cevapları görmek için
              aşağıdan şube seçebilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Şube seçimi */}
          <div className="sticky top-20 lg:top-24 z-10 -mx-2 px-2 py-2 mb-8 bg-white/90 backdrop-blur rounded-full">
            <div className="flex p-1 rounded-full bg-rose-50 ring-1 ring-rose-100" role="tablist" aria-label="Şube seçimi">
              {filtreler.map(([deger, ad]) => (
                <button
                  key={deger}
                  type="button"
                  role="tab"
                  aria-selected={filtre === deger}
                  onClick={() => setFiltre(deger)}
                  className={`flex-1 px-3 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    filtre === deger ? 'bg-primary text-white shadow-md shadow-primary/30' : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {ad}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {gruplar.map((grup) => (
              <div key={grup.baslik}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-4">{grup.baslik}</h2>
                <div className="space-y-4">
                  {grup.sorular.map((s) => {
                    const acikMi = acik === s.soru;
                    const gosterilecek: Sube[] = s.subeler ? (filtre === 'hepsi' ? ['batikent', 'eryaman'] : [filtre]) : [];
                    return (
                      <div
                        key={s.soru}
                        className={`bg-white border rounded-lg overflow-hidden transition-all duration-300 ${
                          acikMi ? 'border-rose-200 shadow-md shadow-rose-900/5' : 'border-iso-border hover:border-gray-300'
                        }`}
                      >
                        <button
                          onClick={() => setAcik(acikMi ? null : s.soru)}
                          className="w-full px-5 sm:px-6 py-5 text-left flex justify-between items-center gap-3 focus:outline-none hover:bg-rose-50/30 transition-colors duration-200"
                          aria-expanded={acikMi}
                        >
                          <span className="text-base font-display font-medium text-gray-900">{s.soru}</span>
                          <span className="flex items-center gap-2 flex-shrink-0">
                            {s.subeler && filtre === 'hepsi' && (
                              <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-primary/80 bg-primary/5 px-2 py-1 rounded-full">
                                Şubeye göre
                              </span>
                            )}
                            <span className="w-8 h-8 flex items-center justify-center border border-iso-border rounded-full">
                              <svg
                                className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${acikMi ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </span>
                          </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${acikMi ? 'max-h-[48rem]' : 'max-h-0'}`}>
                          <div className="px-5 sm:px-6 pb-5">
                            <div className="border-t border-iso-border pt-4">
                              {s.cevap && <p className="text-gray-600 leading-relaxed">{s.cevap}</p>}
                              {gosterilecek.length > 0 && (
                                <div className={`grid gap-3 ${gosterilecek.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                                  {gosterilecek.map((sube) => (
                                    <div key={sube} className="rounded-xl bg-rose-50/40 ring-1 ring-rose-100 p-4">
                                      <SubeEtiketi sube={sube} />
                                      <p className="mt-2 text-gray-600 leading-relaxed text-[15px]">{s.subeler![sube]}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
