/**
 * Kritik görselleri sayfa yüklendiğinde hemen preload eden utility
 */

type ImageSource = string;

interface PreloadOptions {
  priority?: 'high' | 'low';
  onLoad?: (src: string) => void;
  onError?: (src: string) => void;
}

/**
 * Tek bir görseli preload eder
 */
function preloadImage(src: ImageSource, options: PreloadOptions = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    
    img.onload = () => {
      options.onLoad?.(src);
      resolve();
    };
    
    img.onerror = () => {
      options.onError?.(src);
      reject(new Error(`Failed to load image: ${src}`));
    };
    
    // Fetch priority için link tag'i ekle
    if (options.priority === 'high') {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      // fetchPriority özelliği bazı tarayıcılarda destekleniyor
      if ('fetchPriority' in link) {
        (link as any).fetchPriority = 'high';
      }
      document.head.appendChild(link);
    }
    
    img.src = src;
  });
}

/**
 * Birden fazla görseli paralel olarak preload eder
 */
export async function preloadImages(
  sources: ImageSource[],
  options: PreloadOptions = {}
): Promise<void> {
  // Duplikasyonları temizle
  const uniqueSources = Array.from(new Set(sources));
  
  // Tüm görselleri paralel olarak preload et
  const promises = uniqueSources.map((src) =>
    preloadImage(src, options).catch((error) => {
      // Hata olsa bile devam et, sadece konsola log
      console.warn('Image preload failed:', error);
    })
  );
  
  await Promise.allSettled(promises);
}

/**
 * Kritik görselleri hemen preload eder (sayfa yüklenir yüklenmez)
 */
export function preloadCriticalImages(): void {
  // Sadece ana sayfanın en üstünde ilk görünen slider görseli öncelikli yüklenir.
  // Diğer görseller ekrana yaklaştıkça kendiliğinden (lazy) yüklenir; böylece
  // sayfa açılışında gereksiz veri indirilmez.
  if (window.location.pathname !== '/') return;
  preloadImages([window.innerWidth < 1024 ? '/images/opt/hero-slide-1-m.webp' : '/images/opt/hero-slide-1.webp'], { priority: 'high' });
}

/**
 * Sayfa yüklendiğinde otomatik olarak kritik görselleri preload eder
 */
export function initImagePreloader(): void {
  // DOM hazır olduğunda başlat
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preloadCriticalImages);
  } else {
    // DOM zaten hazır, hemen başlat
    preloadCriticalImages();
  }

}
