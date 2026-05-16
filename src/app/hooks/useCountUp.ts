import { useEffect, useRef, useState } from 'react';

export function useCountUp(
  end: number,
  duration: number = 2000,
  start: number = 0,
  trigger: boolean = false
) {
  const [count, setCount] = useState(start);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!trigger || hasRunRef.current) return;
    hasRunRef.current = true;

    const range = end - start;
    startTimeRef.current = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.round(start + range * eased);

      setCount(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, end, start, duration]);

  return count;
}
