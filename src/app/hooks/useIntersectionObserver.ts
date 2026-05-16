import { useEffect, useRef, useState } from "react";

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  triggerOnce?: boolean;
  delay?: number;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const { triggerOnce = true, delay = 0, ...observerOptions } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              setTimeout(() => {
                setIsIntersecting(true);
                setHasTriggered(true);
              }, delay);
            } else {
              setIsIntersecting(true);
              setHasTriggered(true);
            }
            if (triggerOnce) {
              observer.unobserve(element);
            }
          } else if (!triggerOnce) {
            setIsIntersecting(false);
          }
        });
      },
      {
        threshold: 0.1,
        ...observerOptions,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [triggerOnce, delay, observerOptions.threshold]);

  return { ref, isIntersecting, hasTriggered };
}

export function useStaggeredReveal(count: number, baseDelay = 100) {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(count).fill(false)
  );
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            for (let i = 0; i < count; i++) {
              setTimeout(() => {
                setVisibleItems((prev) => {
                  const next = [...prev];
                  next[i] = true;
                  return next;
                });
              }, i * baseDelay);
            }
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [count, baseDelay]);

  return { containerRef, visibleItems };
}
