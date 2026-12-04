# Yapılacaklar (sonraki çalışmalar)

Çalışma yöntemi: değişiklikler önce `claude/brave-cray-t79me5` dalında yapılır,
Netlify önizleme bağlantısında kontrol edilir, onaydan sonra canlıya (`main`) alınır.
Yeni fotoğraflar bu dala, `orijinal-gorseller/` klasörüne yüklenir.

## 1. İş Birlikleri sayfasına yeni firmalar
- Her firma için gerekenler: firma adı, kategori, kısa tanıtım metni, telefon, Instagram hesabı, logo.
- İlgili dosya: `src/pages/Partnerships.tsx` (logolar: `public/images/partners/`).

## 2. Mobil tasarımı daha hareketli / ilgi çekici hale getirmek
- Fikirler: kaydırdıkça beliren animasyonlar, kaydırılabilir (swipe) galeri ve slider,
  mobilde öne çıkan "Hemen Ara / Randevu Al" alanı, şube kartlarında geçiş efektleri.

## 3. Slider'a yazıları geri eklemek
- 2. ve 3. slaytta yazılar kaldırıldı, alan boş kaldı.
- 2. slayttaki ışıklı "RWH" yazısıyla çakışmaması için yazıyı farklı konuma (ör. alt kısım) almak gerekebilir.
- İlgili dosyalar: `src/pages/Home.tsx` (heroSlides), `src/components/HeroSlider.tsx`.

## 4. Yorumlar sayfası
- Seçenek A: Google yorumlarını gerçekten entegre etmek. Altyapı kısmen var
  (`netlify/functions/fetch-google-reviews.ts`, `src/pages/Reviews.tsx`) ama Google API anahtarı
  ve şubelerin Place ID'leri Netlify ortam değişkenlerine tanımlanmalı
  (`REACT_APP_GOOGLE_PLACE_ID_ERYAMAN`, `REACT_APP_GOOGLE_PLACE_ID_IVEDIK` vb.). Google API ücretli olabilir.
- Seçenek B: en güzel yorumları manuel seçip sayfaya sabit olarak eklemek (hızlı ve ücretsiz).

## 5. Randevu / rezervasyon formunun bilgilerini bir yerde toplamak
- Şu an form sadece kullanıcının e-posta uygulamasını açıyor (mailto); kullanıcı göndermezse talep kaybolur.
- Öneri: Netlify Forms (site Netlify'da olduğu için en kolay yol) → talepler Netlify panelinde
  listelenir ve şubenin e-postasına otomatik bildirim gider. Alternatif: Google Sheets'e kayıt.
- İlgili dosya: `src/pages/Reservation.tsx`.

## 6. Sağ altta WhatsApp butonu
- Tüm sayfalarda sabit duran WhatsApp butonu.
- Karar verilecek: tek numara mı, yoksa tıklanınca şube seçimi (Etimesgut / Yenimahalle) mi?
  - Etimesgut: +90 538 622 30 50
  - Yenimahalle: +90 553 394 92 00
