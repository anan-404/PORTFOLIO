import { ResponsiveImage } from './ResponsiveImage.tsx';
import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

const PHOTOS = [
  {
    src: '/assets/anand_about_mountain.jpg',
    alt: 'Anand Gupta in the mountains',
    fit: 'cover',
    position: 'center',
  },
  {
    src: '/assets/about/anand-forest.jpg',
    alt: 'Anand looking up into a misty forest canopy',
    fit: 'cover',
    position: '56% center',
  },
  {
    src: '/assets/about/anand-creative-portrait.jpg',
    alt: 'Anand seated on stone steps, surrounded by words about creativity and strategy',
    fit: 'contain',
    position: 'center',
  },
  {
    src: '/assets/about/anand-sunlight.jpg',
    alt: 'A close-up portrait of Anand in warm sunlight',
    fit: 'cover',
    position: 'center',
  },
] as const;

const PHOTO_INTERVAL_MS = 6000;

export const AboutPhotoCarousel: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(frameRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const { motionEnabled } = useThemeMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedPhotos, setLoadedPhotos] = useState<ReadonlySet<number>>(() => new Set());
  const [isHovered, setIsHovered] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const canAnimate = motionEnabled && !prefersReducedMotion;

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!canAnimate || !isInView || !isPageVisible || isHovered) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        // A slow connection must not cause a fade into an unloaded image.
        for (let offset = 1; offset < PHOTOS.length; offset++) {
          const next = (current + offset) % PHOTOS.length;
          if (loadedPhotos.has(next)) return next;
        }
        return current;
      });
    }, PHOTO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [canAnimate, isInView, isPageVisible, isHovered, loadedPhotos]);

  return (
    <div
      className="about-photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Anand Gupta"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={frameRef} className="about-photo-frame" data-motion={canAnimate ? 'on' : 'off'}>
        {PHOTOS.map((photo, index) => (index === 0 || isInView || loadedPhotos.has(index)) && (
          <ResponsiveImage sizes="(max-width: 767px) calc(100vw - 48px), 420px"
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={index !== activeIndex}
            className="about-photo-slide"
            data-active={index === activeIndex}
            style={{ objectFit: photo.fit, objectPosition: photo.position }}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoadedPhotos((previous) => new Set(previous).add(index))}
          />
        ))}
      </div>

    </div>
  );
};
