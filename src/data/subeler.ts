import type { SubeBilgisi } from '../components/SubeSayfasi';

// Şube bilgileri: şube sayfaları ve Şubelerimiz sayfası buradan okur.

export const eryaman: SubeBilgisi = {
  link: '/eryaman',
  kapak: '/images/opt/angel.webp',
  kapakMobil: '/images/opt/angel-m.webp',
  ad: 'Eryaman Şubesi',
  ilce: 'Etimesgut',
  tanitim:
    'Farklı konseptlerdeki ferah salonlarımızda sevdiklerinizle unutulmaz anlara imza atın.',
  ozellikler: [
    { ad: '5.5 Metre Tavan Yüksekliği', ikon: 'tavan' },
    { ad: 'Kolonsuz Mimari', ikon: 'kolonsuz' },
    { ad: 'Konforlu Gelin Damat Odası', ikon: 'koltuk' },
    { ad: 'Teras Alanı', ikon: 'teras' },
    { ad: 'Gelişmiş İklimlendirme Sistemi', ikon: 'iklim' },
    { ad: 'Açık / Kapalı Otopark', ikon: 'otopark' },
  ],
  salonlar: [
    { kapasite: 200, ad: 'Amore Salon' },
    { kapasite: 660, ad: 'Angel Salon' },
  ],
  telefon: '+90 538 622 30 50',
  eposta: 'roseweddinghall06@gmail.com',
  adres: 'Yeşilova, 4016. Cad. B Blok No:2/2/13, 06796 Etimesgut/Ankara',
  haritaEmbed: 'https://www.google.com/maps?q=Rose+Wedding+Hall+Etimesgut&output=embed&zoom=17',
  haritaLink: 'https://share.google/s73VdxD4h4IF37TVJ',
};

export const batikent: SubeBilgisi = {
  link: '/batikent',
  kapak: '/images/galeri/yenimahalle-kapak-b.webp',
  kapakMobil: '/images/galeri/yenimahalle-kapak-m.webp',
  ad: 'Batıkent Şubesi',
  ilce: 'Yenimahalle',
  tanitim:
    'Özel merdivenli girişinizle yeni hayatınıza masalsı bir ilk adım atarken süit gelin damat odanızda hayallerinize son dokunuşu yapın.',
  ozellikler: [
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
  ],
  salonlar: [
    { kapasite: 650, ad: 'Amore Salon' },
    { kapasite: 850, ad: 'Angel Salon' },
  ],
  telefon: '+90 553 394 92 00',
  eposta: 'roseweddingivedik@gmail.com',
  adres: 'İvedik OSB, 1439. Sk. No: 1 İç Kapı: 121, 06378 Yenimahalle/Ankara',
  haritaEmbed: 'https://www.google.com/maps?q=1439.+Sokak+Rose+Wedding+Hall+İvedik&output=embed&zoom=17',
  haritaLink: 'https://share.google/UXXnXgOAlStYZRLgc',
};

export const subeler = [eryaman, batikent];
