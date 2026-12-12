import React, { useState, useEffect } from 'react';
import OptimizedImage from './OptimizedImage';

interface Slide {
  image: string;
  imageMobile?: string; // Telefonda yüklenecek küçük sürüm
  title: string;
  subtitle?: string;
  alt?: string;
  // Yazının konumu: varsayılan sağ üst
  position?: 'top-right' | 'top-left' | 'bottom-left';
}

interface HeroSliderProps {
  slides: Slide[];
  autoPlayInterval?: number;
}

const HeroSlider: React.FC<HeroSliderProps> = ({
  slides,
  autoPlayInterval = 5000
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [preloadedSlides, setPreloadedSlides] = useState<Set<number>>(new Set([0]));

  // Preload only first few slides to avoid network congestion
  useEffect(() => {
    if (slides.length === 0) return;

    // Sadece ilk 2 görseli hemen preload et
    const kucukEkran = window.innerWidth < 1024;
    slides.slice(0, 2).forEach((slide) => {
      const kaynak = kucukEkran && slide.imageMobile ? slide.imageMobile : slide.image;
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

    setPreloadedSlides(new Set([0, 1]));
  }, [slides]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const nextSlideIndex = (currentSlide + 1) % slides.length;
    if (!preloadedSlides.has(nextSlideIndex)) {
      const img = new Image();
      const sonraki = slides[nextSlideIndex];
      img.src = window.innerWidth < 1024 && sonraki.imageMobile ? sonraki.imageMobile : sonraki.image;
      setPreloadedSlides((prev) => {
        const newSet = new Set(Array.from(prev));
        newSet.add(nextSlideIndex);
        return newSet;
      });
    }
  }, [currentSlide, slides, preloadedSlides]);

  useEffect(() => {
    if (!isAutoPlaying || slides.length <= 1 || autoPlayInterval <= 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, autoPlayInterval, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  if (slides.length === 0) return null;

  return (
    <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-lg border border-rose-100 shadow-[0_24px_60px_-14px_rgba(164,88,90,0.45),0_8px_24px_-8px_rgba(164,88,90,0.25)]">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          {/* Background Image */}
          <OptimizedImage
            src={slide.image}
            srcSet={slide.imageMobile ? `${slide.imageMobile} 1200w, ${slide.image} 2560w` : undefined}
            sizes="(max-width: 1024px) 100vw, 50vw"
            alt={slide.alt || slide.title}
            className={`absolute inset-0 w-full h-full z-0 ${index === currentSlide ? 'ken-burns' : ''}`}
            objectFit="cover"
            priority={true}
            loading="eager"
            placeholder="empty"
            style={{
              objectPosition: 'center',
            }}
          />

          {/* Yazının okunması için konuma göre karartma */}
          <div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{
              background:
                slide.title && slide.position === 'bottom-left'
                  ? 'linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.3) 32%, transparent 60%)'
                  : slide.title && slide.position === 'top-right'
                  ? 'linear-gradient(200deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 35%, transparent 55%), linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 40%)'
                  : slide.title && slide.position === 'top-left'
                  ? 'linear-gradient(160deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, transparent 55%), linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 40%)'
                  : 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)',
            }}
          ></div>

          {/* Slide Content */}
          {slide.title && (
            <div
              className={`absolute z-[2] ${
                slide.position === 'bottom-left'
                  ? 'bottom-14 left-6 sm:left-8 right-20 text-left'
                  : slide.position === 'top-left'
                  ? 'top-6 sm:top-8 left-6 sm:left-8 right-20 text-left'
                  : slide.position === 'top-right'
                  ? 'top-6 sm:top-8 right-4 sm:right-8 max-w-[40%] lg:max-w-[36%] text-right'
                  : 'top-8 left-8 right-8 text-right'
              }`}
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.45)' }}
            >
              <h2 className={`${slide.position ? 'text-xl' : 'text-2xl'} sm:text-3xl lg:text-4xl font-display font-medium text-white mb-1 leading-tight`}>
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className={`${slide.position ? 'text-sm' : 'text-lg'} sm:text-lg font-iso text-white/90`}>
                  {slide.subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-full transition-all duration-300"
            aria-label="Önceki slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-full transition-all duration-300"
            aria-label="Sonraki slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 right-4 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 transition-all duration-300 ${index === currentSlide
                ? 'w-6 bg-white'
                : 'w-2 bg-white/50 hover:bg-white/75'
                }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroSlider;
