import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(threshold = 0.05, rootMargin = '0px 0px -40px 0px') {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const element = elementRef.current;
    if (!element) return;

    let isIntersecting = false;
    let rAFId: number | null = null;

    const handleScroll = () => {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementHeight = rect.height || 500;
      
      // Calculate scroll progress (0 when entering bottom, 1 when leaving top)
      const totalRange = viewportHeight + elementHeight;
      const distanceScrolled = viewportHeight - rect.top;
      const progress = Math.min(Math.max(distanceScrolled / totalRange, 0), 1);

      // Set CSS custom properties on the section element for children to consume
      element.style.setProperty('--scroll-progress', progress.toFixed(4));
      
      // Map progress from [0, 1] to [-30px, 30px]
      // Subtracting 0.5 centers the parallax around the middle of the viewport
      const parallaxY = (progress - 0.5) * 60; // 60px range
      element.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);

      // Parallax for fast (foreground) and slow (background) layers
      const parallaxYFast = (progress - 0.5) * -40; // foreground moving opposite direction
      const parallaxYSlow = (progress - 0.5) * 30;  // background moving slower
      element.style.setProperty('--parallax-y-fast', `${parallaxYFast.toFixed(2)}px`);
      element.style.setProperty('--parallax-y-slow', `${parallaxYSlow.toFixed(2)}px`);

      // If we cross a small reveal threshold, mark as visible
      if (progress > 0.08 && !isVisible) {
        setIsVisible(true);
      }
    };

    const onScrollTick = () => {
      handleScroll();
      if (isIntersecting) {
        rAFId = requestAnimationFrame(onScrollTick);
      }
    };

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      (window as any).addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
      return () => {
        (window as any).removeEventListener('scroll', handleScroll);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          setIsVisible(true);
          rAFId = requestAnimationFrame(onScrollTick);
        } else {
          if (rAFId) {
            cancelAnimationFrame(rAFId);
            rAFId = null;
          }
        }
      },
      {
        threshold: 0, // Trigger as soon as a single pixel enters the viewport
        rootMargin,
      }
    );

    observer.observe(element);
    handleScroll();

    return () => {
      observer.disconnect();
      if (rAFId) {
        cancelAnimationFrame(rAFId);
      }
    };
  }, [rootMargin, isVisible]);

  return [elementRef, isVisible] as const;
}
