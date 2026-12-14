import React, { useState, useEffect, useRef } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  priority?: boolean; // Kritik görseller için
  placeholder?: 'blur' | 'empty';
  onLoad?: () => void;
  onError?: () => void;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  renderError?: () => React.ReactNode; // Özel error fallback
  srcSet?: string; // Telefonda daha küçük görsel için
  sizes?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  priority = false,
  onLoad,
  onError,
  objectFit = 'cover',
  renderError,
  srcSet,
  sizes,
}) => {
  // Görsel doğrudan <img> ile yüklenir; ekrana yaklaşınca yüklemeyi tarayıcının kendi
  // "lazy" özelliği yönetir. (Eski sıra/slot sistemi bazı görsellerin hiç yüklenmemesine yol açıyordu.)
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasError(false);
    // Önbellekten anında gelen görsellerde onLoad kaçabilir; tamamlanmışsa hemen göster
    const img = imgRef.current;
    setIsLoaded(!!img && img.complete && img.naturalWidth > 0);
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      {/* Yüklenirken hafif parıltılı zemin (kırık görsel simgesi yerine) */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 img-shimmer" aria-hidden="true"></div>
      )}

      {/* Actual Image */}
      {!hasError && (
        <img
          ref={imgRef}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : loading}
          decoding={priority ? 'sync' : 'async'}
          className={`w-full h-full transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            objectFit,
            ...style,
          }}
          onLoad={handleLoad}
          onError={handleError}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      )}

      {/* Error Fallback */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          {renderError ? (
            renderError()
          ) : (
            <div className="text-center text-gray-400">
              <svg
                className="w-16 h-16 mx-auto mb-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
              </svg>
              <p className="text-sm font-medium">Görsel yüklenemedi</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;

