import React, { useState } from 'react';

// Batıkent şubesi YouTube tanıtım videosu (https://www.youtube.com/watch?v=UeSJsmfYbIU)
// Video değişirse sadece bu kimliği güncellemek yeterli.
export const TANITIM_VIDEOSU = 'UeSJsmfYbIU';

interface Props {
  className?: string;
}

/**
 * Önce YouTube'un kendi kapak görseli ve oynat düğmesi gösterilir; oynatıcı ancak tıklanınca yüklenir.
 * Böylece sayfa hızlı açılır ve video kendiliğinden sesli başlamaz.
 */
const TanitimVideosu: React.FC<Props> = ({ className = '' }) => {
  // YouTube kapağı: en yüksek çözünürlük yoksa daha küçüğüne geçilir
  const [kapak, setKapak] = useState(`https://i.ytimg.com/vi/${TANITIM_VIDEOSU}/maxresdefault.jpg`);
  const [oynat, setOynat] = useState(false);

  return (
    <div
      className={`relative w-full aspect-video overflow-hidden rounded-2xl shadow-xl shadow-rose-900/15 ring-1 ring-rose-100 bg-black ${className}`}
    >
      {oynat ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${TANITIM_VIDEOSU}?autoplay=1&rel=0&playsinline=1`}
          title="Rose Wedding Hall Batıkent Şubesi Tanıtım Videosu"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOynat(true)}
          className="group absolute inset-0 w-full h-full"
          aria-label="Batıkent şubesi tanıtım videosunu oynat"
        >
          <img
            src={kapak}
            onLoad={(e) => {
              // maxresdefault yoksa YouTube 120px genişliğinde gri bir görsel döndürür
              if (e.currentTarget.naturalWidth <= 120) setKapak(`https://i.ytimg.com/vi/${TANITIM_VIDEOSU}/hqdefault.jpg`);
            }}
            onError={() => setKapak(`https://i.ytimg.com/vi/${TANITIM_VIDEOSU}/hqdefault.jpg`)}
            alt="Rose Wedding Hall Batıkent Şubesi tanıtım videosu"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-bl from-black/60 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <span className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/40 animate-ping" />
            <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#a4585a] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
              </svg>
            </span>
          </span>
          <span className="absolute top-3 right-4 left-4 sm:top-5 sm:right-6 text-right text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
            <span className="block text-[11px] sm:text-xs uppercase tracking-[0.25em] text-white/80">Tanıtım Videosu</span>
            <span className="block mt-1 text-base sm:text-2xl font-display font-medium">Batıkent Şubemizi Birlikte Keşfedelim</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default TanitimVideosu;
