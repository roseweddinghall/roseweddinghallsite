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

## 3. Slider yazıları (eklendi)
- 2. ve 3. slaytta yazılar kaldırıldı, alan boş kaldı.
- 2. slayttaki ışıklı "RWH" yazısıyla çakışmaması için yazıyı farklı konuma (ör. alt kısım) almak gerekebilir.
- İlgili dosyalar: `src/pages/Home.tsx` (heroSlides), `src/components/HeroSlider.tsx`.

## 4. Yorumlar sayfası
- Yapıldı: Google yorumları elle seçilip `src/data/yorumlar.ts` dosyasına metin olarak eklendi.
  Yeni yorum eklemek için bu dosyaya yeni bir öğe eklemek yeterli.

## 5. Randevu / rezervasyon formunun bilgilerini bir yerde toplamak
- Şu an form sadece kullanıcının e-posta uygulamasını açıyor (mailto); kullanıcı göndermezse talep kaybolur.
- Öneri: Netlify Forms (site Netlify'da olduğu için en kolay yol) → talepler Netlify panelinde
  listelenir ve şubenin e-postasına otomatik bildirim gider. Alternatif: Google Sheets'e kayıt.
- İlgili dosya: `src/pages/Reservation.tsx`.

## 6. Sağ altta WhatsApp butonu (eklendi; şimdilik tek numara: 0538 622 30 50)
- Tüm sayfalarda sabit duran WhatsApp butonu.
- Karar verilecek: tek numara mı, yoksa tıklanınca şube seçimi (Eryaman / Batıkent) mi?
  - Eryaman: +90 538 622 30 50
  - Batıkent: +90 553 394 92 00

## Kalıcı kurallar
- Galeriye eklenen yeni görseller her zaman galerinin SONUNA eklenir, başına değil.
- Olumsuz ifade kullanılmaz (ör. "... bulunmamaktadır" yazılmaz); olmayan özellik hiç anılmaz.
