import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const SCROLL_REVEAL_EASING = 'cubic-bezier(0.5, 0, 0, 1)';

function getInitialOffset(origin, distance) {
  switch (origin) {
    case 'top':
      return `translate3d(0, -${distance}px, 0)`;
    case 'bottom':
      return `translate3d(0, ${distance}px, 0)`;
    case 'left':
      return `translate3d(-${distance}px, 0, 0)`;
    case 'right':
      return `translate3d(${distance}px, 0, 0)`;
    default:
      return 'translate3d(0, 0, 0)';
  }
}

/**
 * ScrollReveal-compatible viewport reveal wrapper using IntersectionObserver
 * and GPU-composited transforms (opacity, translate3d, scale).
 */
export default function Reveal({
  as: Component = 'div',
  children,
  origin = 'top',
  distance = 30,
  duration = 2500,
  delay = 100,
  scale = 0.9,
  reset = true,
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isVisible, setIsVisible] = useState(reducedMotion);
  const [skipAnimation, setSkipAnimation] = useState(reducedMotion);
  const [effectiveDistance, setEffectiveDistance] = useState(distance);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      const reduced = mediaQuery.matches;
      setReducedMotion(reduced);
      if (reduced) {
        setIsVisible(true);
        setSkipAnimation(true);
      }
    };
    updateMotion();
    mediaQuery.addEventListener('change', updateMotion);
    return () => mediaQuery.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    const updateDistance = () => {
      if (window.innerWidth < 640) {
        const cap = origin === 'left' || origin === 'right' ? 18 : 28;
        setEffectiveDistance(Math.min(distance, cap));
      } else {
        setEffectiveDistance(distance);
      }
    };
    updateDistance();
    window.addEventListener('resize', updateDistance, { passive: true });
    return () => window.removeEventListener('resize', updateDistance);
  }, [distance, origin]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    let rafId = null;

    const handleInstantReveal = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        flushSync(() => {
          setSkipAnimation(true);
          setIsVisible(true);
        });
      } else if (reset) {
        flushSync(() => {
          setSkipAnimation(true);
          setIsVisible(false);
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(() => {
              rafId = null;
              setSkipAnimation(false);
              setIsVisible(true);
            });
            if (!reset) {
              observer.unobserve(el);
            }
          } else if (reset) {
            if (rafId !== null) {
              window.cancelAnimationFrame(rafId);
              rafId = null;
            }
            // Reset instantly once completely off-screen so re-entry animates smoothly
            setSkipAnimation(true);
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(el);
    window.addEventListener('portfolio:reveal-in-view', handleInstantReveal);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('portfolio:reveal-in-view', handleInstantReveal);
    };
  }, [reducedMotion, reset]);

  const hiddenTransform = `${getInitialOffset(origin, effectiveDistance)} scale(${scale})`;
  const visibleTransform = 'translate3d(0, 0, 0) scale(1)';

  const revealStyle = reducedMotion
    ? style
    : {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? visibleTransform : hiddenTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: skipAnimation ? '0ms' : `${duration}ms`,
        transitionTimingFunction: SCROLL_REVEAL_EASING,
        transitionDelay: skipAnimation || !isVisible ? '0ms' : `${delay}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
        ...style,
      };

  return (
    <Component ref={ref} className={className} style={revealStyle} {...rest}>
      {children}
    </Component>
  );
}
