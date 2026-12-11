import React from 'react';
import { eryaman as sube } from '../data/subeler';
import { SubeGiris, SubeHizmetler, SubeKonum } from '../components/SubeSayfasi';


// Salon ve gelin odası görselleri daha sonra eklenecek (Batıkent sayfasındaki gibi).
const Eryaman: React.FC = () => (
  <div className="min-h-screen bg-white font-iso">
    <SubeGiris sube={sube} />
    <SubeHizmetler />
    <SubeKonum sube={sube} />
  </div>
);

export default Eryaman;
