// Anime.js v4 WAAPI animation utilities

type EasingType =
  | 'linear'
  | 'outExpo'
  | 'outCubic'
  | 'outQuart'
  | 'inOutCubic'
  | 'outBack'
  | 'spring';

interface AnimateOptions {
  targets: string | HTMLElement | HTMLElement[] | NodeListOf<Element>;
  translateY?: number | number[];
  translateX?: number | number[];
  opacity?: number | number[];
  scale?: number | number[];
  rotate?: number | number[];
  duration?: number;
  delay?: number | ((el: Element, i: number) => number);
  ease?: EasingType | string;
  onComplete?: () => void;
}

// Safe anime.js v4 WAAPI animation wrapper
export function animateElements(options: AnimateOptions): void {
  // Dynamic import to prevent SSR issues
  import('animejs').then((animeModule) => {
    const anime = animeModule.default || animeModule;

    // Try v4 API first, fallback to v3
    const animateFn = (anime as { animate?: Function }).animate || anime;

    if (typeof animateFn === 'function' && (anime as { animate?: Function }).animate) {
      // v4 API
      (anime as { animate: Function }).animate(options.targets, {
        ...(options.translateY !== undefined && { translateY: options.translateY }),
        ...(options.translateX !== undefined && { translateX: options.translateX }),
        ...(options.opacity !== undefined && { opacity: options.opacity }),
        ...(options.scale !== undefined && { scale: options.scale }),
        ...(options.rotate !== undefined && { rotate: options.rotate }),
        duration: options.duration ?? 800,
        delay: options.delay ?? 0,
        ease: options.ease ?? 'outExpo',
        onComplete: options.onComplete,
      });
    } else if (typeof anime === 'function') {
      // v3 API fallback
      (anime as Function)({
        targets: options.targets,
        ...(options.translateY !== undefined && { translateY: options.translateY }),
        ...(options.translateX !== undefined && { translateX: options.translateX }),
        ...(options.opacity !== undefined && { opacity: options.opacity }),
        ...(options.scale !== undefined && { scale: options.scale }),
        ...(options.rotate !== undefined && { rotate: options.rotate }),
        duration: options.duration ?? 800,
        delay: typeof options.delay === 'function'
          ? options.delay
          : options.delay ?? 0,
        easing: options.ease === 'outExpo' ? 'easeOutExpo' :
                options.ease === 'outCubic' ? 'easeOutCubic' :
                options.ease === 'outBack' ? 'easeOutBack' :
                'easeOutExpo',
        complete: options.onComplete,
      });
    }
  }).catch(() => {
    // If anime.js fails entirely, fallback to CSS animation
    const targets = typeof options.targets === 'string'
      ? document.querySelectorAll(options.targets)
      : options.targets instanceof NodeList
      ? options.targets
      : Array.isArray(options.targets)
      ? options.targets
      : [options.targets];

    (targets as NodeListOf<HTMLElement>).forEach((el, i) => {
      const delay = typeof options.delay === 'function'
        ? options.delay(el, i)
        : (options.delay ?? 0) + i * 100;

      (el as HTMLElement).style.transition = `all ${(options.duration ?? 800) / 1000}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'translateY(0) translateX(0) scale(1)';
    });
  });
}

export function staggerDelay(base: number = 0, step: number = 80) {
  return (_el: Element, i: number) => base + i * step;
}

export const easings = {
  smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
  snap: 'cubic-bezier(0.2, 0, 0, 1)',
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  gentle: 'cubic-bezier(0.4, 0, 0.2, 1)',
};
