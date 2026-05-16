import { useEffect, useRef } from 'react';

const STATS = [
  { value: '20g+', label: 'Protein Per Cookie', icon: '💪' },
  { value: '0g', label: 'Refined Sugar', icon: '🚫' },
  { value: '100%', label: 'Clean Ingredients', icon: '🌿' },
  { value: '24h', label: 'Fresh Delivery', icon: '🔥' },
];

export function BrandStats() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && ref.current) {
            const items = ref.current.querySelectorAll<HTMLElement>('.stat-item');
            items.forEach((item, i) => {
              item.animate(
                [
                  { opacity: 0, transform: 'translateY(20px)' },
                  { opacity: 1, transform: 'translateY(0)' },
                ],
                {
                  duration: 600,
                  delay: i * 80,
                  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  fill: 'forwards',
                }
              );
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      style={{
        backgroundColor: '#0f0f0f',
        borderTop: '1px solid rgba(200, 169, 126, 0.06)',
        borderBottom: '1px solid rgba(200, 169, 126, 0.06)',
        padding: '40px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(200, 169, 126, 0.02) 0%, transparent 50%, rgba(212, 149, 106, 0.02) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={ref}
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1px',
          background: 'rgba(200, 169, 126, 0.06)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={i}
            className="stat-item"
            style={{
              padding: '28px 24px',
              background: 'rgba(10, 10, 10, 1)',
              textAlign: 'center',
              opacity: 0,
              position: 'relative',
            }}
          >
            {/* Icon */}
            <div style={{ fontSize: '20px', marginBottom: '10px' }} role="img" aria-label={stat.label}>
              {stat.icon}
            </div>

            {/* Value */}
            <div
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(28px, 3.5vw, 40px)',
                fontWeight: 700,
                color: '#c8a97e',
                lineHeight: 1,
                marginBottom: '8px',
                letterSpacing: '-0.5px',
              }}
            >
              {stat.value}
            </div>

            {/* Label */}
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'rgba(245, 240, 232, 0.35)',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
