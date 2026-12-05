import React, { useEffect } from 'react';
import OptimizedImage from './OptimizedImage';
import useReveal from '../hooks/useReveal';

interface GalleryImage {
  src: string;
  alt: string;
  layout?: 'small' | 'medium' | 'large' | 'wide' | 'tall';
  overlap?: 'none' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  rotation?: number;
  srcMobile?: string; // Telefonda yüklenecek küçük sürüm
}

interface CreativeGalleryProps {
  images: GalleryImage[];
}

const CreativeGallery: React.FC<CreativeGalleryProps> = ({ images }) => {
  // Sadece ilk 3 görseli preload et
  useEffect(() => {
    const kucukEkran = window.innerWidth < 768;
    images.slice(0, 3).forEach((image) => {
      const kaynak = kucukEkran && image.srcMobile ? image.srcMobile : image.src;
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = kaynak;
      if ('fetchPriority' in link) {
        (link as any).fetchPriority = 'high';
      }
      document.head.appendChild(link);

      const img = new Image();
      img.src = kaynak;
      if ('fetchPriority' in img) {
        (img as any).fetchPriority = 'high';
      }
      img.decode().catch(() => { });
    });
  }, [images]);

  const getLayoutClasses = (layout: string = 'small', index: number): string => {
    const baseClasses = 'relative group cursor-pointer transition-all duration-700';

    switch (layout) {
      case 'small':
        // Mobilde 1 sütun (alt alta), desktop'ta 2 sütun (6 sütunlu grid'de 3 tane yan yana)
        return `${baseClasses} col-span-1 md:col-span-2`;
      case 'medium':
        // Mobilde 1 sütun, desktop'ta 2 sütun
        return `${baseClasses} col-span-1 md:col-span-2`;
      case 'large':
        // Mobilde 1 sütun, desktop'ta 2 sütun
        return `${baseClasses} col-span-1 md:col-span-2`;
      case 'wide':
        // Mobilde 1 sütun (alt alta), desktop'ta 3 sütun genişlik (6 sütunlu grid'de 2 tane yan yana)
        return `${baseClasses} col-span-1 md:col-span-3`;
      case 'tall':
        // Mobilde 1 sütun, desktop'ta 1 sütun genişlik, 2 satır yükseklik
        return `${baseClasses} col-span-1 md:col-span-1 md:row-span-2`;
      default:
        return `${baseClasses} col-span-1 md:col-span-2`;
    }
  };

  const getAspectRatio = (layout: string = 'small'): string => {
    switch (layout) {
      case 'small':
        return 'aspect-square';
      case 'medium':
        return 'aspect-square';
      case 'large':
        return 'aspect-square';
      case 'wide':
        return 'aspect-[2/1]';
      case 'tall':
        return 'aspect-[1/2]';
      default:
        return 'aspect-square';
    }
  };

  const getOverlapStyle = (overlap: string = 'none', index: number): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {};

    switch (overlap) {
      case 'top-left':
        return { ...baseStyle, marginTop: '-25px', marginLeft: '-15px', zIndex: 10 + index };
      case 'top-right':
        return { ...baseStyle, marginTop: '-25px', marginRight: '-15px', zIndex: 10 + index };
      case 'bottom-left':
        return { ...baseStyle, marginBottom: '-25px', marginLeft: '-15px', zIndex: 10 + index };
      case 'bottom-right':
        return { ...baseStyle, marginBottom: '-25px', marginRight: '-15px', zIndex: 10 + index };
      default:
        return { ...baseStyle, zIndex: 1 };
    }
  };

  const getRotation = (rotation: number | undefined, index: number): number => {
    if (rotation !== undefined) return rotation;
    // Rastgele hafif rotasyonlar (sadece bazı görsellerde)
    const rotations = [0, 0, 0, 0, -2, 2, -1.5, 1.5, 0, 0];
    return rotations[index % rotations.length];
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
      <div
        className="grid grid-cols-1 md:grid-cols-6 gap-3 sm:gap-3 md:gap-4 lg:gap-6"
        style={{
          gridAutoRows: 'minmax(200px, auto)',
        }}
      >
        {images.map((image, index) => (
          <GalleryItem
            key={index}
            image={image}
            index={index}
            layoutClasses={getLayoutClasses(image.layout, index)}
            aspectRatio={getAspectRatio(image.layout)}
            rotation={getRotation(image.rotation, index)}
            overlapStyle={getOverlapStyle(image.overlap, index)}
          />
        ))}
      </div>
    </div>
  );
};

interface GalleryItemProps {
  image: GalleryImage;
  index: number;
  layoutClasses: string;
  aspectRatio: string;
  rotation: number;
  overlapStyle: React.CSSProperties;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ image, index, layoutClasses, aspectRatio, rotation, overlapStyle }) => {
  const ref = useReveal<HTMLDivElement>(0.12);
  // Telefonda sırayla soldan / sağdan kayarak gelir, geniş görseller aşağıdan yükselir
  const yon = image.layout === 'wide' ? 'reveal-up' : index % 2 === 0 ? 'reveal-left' : 'reveal-right';

  return (
    <div
      ref={ref}
      className={`${layoutClasses} ${aspectRatio} reveal ${yon}`}
      style={{ transitionDelay: `${(index % 3) * 0.08}s`, ...overlapStyle }}
    >
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden transition-all duration-700 bg-white hover:-translate-y-1"
        style={{
          transform: rotation ? `rotate(${rotation}deg)` : undefined,
          boxShadow: '0 10px 30px -5px rgba(164, 88, 90, 0.2), 0 8px 10px -6px rgba(164, 88, 90, 0.1)',
        }}
      >
        <div className="w-full h-full slow-zoom">
          <OptimizedImage
            src={image.src}
            srcSet={image.srcMobile ? `${image.srcMobile} 1200w, ${image.src} 2560w` : undefined}
            sizes={image.layout === 'wide' ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
            alt={image.alt}
            className="w-full h-full object-cover"
            objectFit="cover"
            loading={index < 3 ? 'eager' : 'lazy'}
            placeholder="empty"
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(164, 88, 90, 0.08) 0%, transparent 60%)',
          }}
        ></div>
        <div className="absolute inset-0 ring-1 ring-primary/5 group-hover:ring-primary/20 transition-all duration-700 rounded-3xl pointer-events-none"></div>
      </div>
    </div>
  );
};

export default CreativeGallery;

