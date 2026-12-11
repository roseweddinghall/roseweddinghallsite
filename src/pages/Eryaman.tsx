import React from 'react';
import { SubeBilgisi, SubeGiris, SubeHizmetler, SubeKonum } from '../components/SubeSayfasi';

const sube: SubeBilgisi = {
  ad: 'Eryaman Şubesi',
  ilce: 'Etimesgut · Ankara',
  tanitim:
    '5.5 metrelik tavanların altında, kolonsuz ve ferah salonumuzda; konforlu gelin damat odanızda hazırlanın, sevdiklerinizle çevrili masalsı bir geceye adım atın.',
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

// Salon ve gelin odası görselleri daha sonra eklenecek (Batıkent sayfasındaki gibi).
const Eryaman: React.FC = () => (
  <div className="min-h-screen bg-white font-iso">
    <SubeGiris sube={sube} />
    <SubeHizmetler />
    <SubeKonum sube={sube} />
  </div>
);

export default Eryaman;
