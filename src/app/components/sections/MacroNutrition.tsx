import { useEffect, useRef, useState } from 'react';
import { MACROS } from '../../lib/constants';
import { useCountUp } from '../../hooks/useCountUp';

function MacroCard({
  macro,
  triggered,
  index,
}: {
  macro: (typeof MACROS)[0];
  triggered: boolean;
  index: number;
}) {
  const count = useCountUp(macro.value, 1800, 0, triggered);
  const percentage = Math.round((macro.value / macro.max) * 100);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'translateY(-8px) scale(1.01)';
    cardRef.current.style.borderColor = `${macro.color}50`;
    cardRef.current.style.boxShadow = `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${macro.color}10`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'translateY(0) scale(1)';
    cardRef.current.style.borderColor = 'rgba(200, 169, 126, 0.1)';
    cardRef.current.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  };

  return (
    <div
      ref={cardRef}
      style={{
        padding: '40px 36px',
        borderRadius: '16px',
        border: '1px solid rgba(200, 169, 126, 0.1)',
        background: 'rgba(16, 12, 8, 0.85)',
        backdropFilter: 'blur(20px)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        opacity: 0,
        animation: triggered
          ? `fadeUpIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms forwards`
          : 'none',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-40px',
          right: '-40px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${macro.color}08 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Label */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: 'rgba(245, 240, 232, 0.4)',
          marginBottom: '20px',
        }}
      >
        {macro.label}
      </div>

      {/* Value */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '6px',
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(52px, 6vw, 72px)',
            fontWeight: 700,
            color: macro.color,
            lineHeight: 1,
            letterSpacing: '-2px',
          }}
        >
          {count}
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '18px',
            fontWeight: 500,
            color: `${macro.color}80`,
          }}
        >
          {macro.unit}
        </span>
      </div>

      {/* Per serving */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontWeight: 400,
          color: 'rgba(245, 240, 232, 0.3)',
          marginBottom: '32px',
          letterSpacing: '0.5px',
        }}
      >
        {macro.desc}
      </div>

      {/* Progress bar */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              color: 'rgba(245, 240, 232, 0.25)',
              letterSpacing: '1px',
            }}
          >
            Daily Reference
          </span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              color: macro.color,
              fontWeight: 600,
              letterSpacing: '0.5px',
            }}
          >
            {percentage}%
          </span>
        </div>
        <div
          style={{
            height: '3px',
            backgroundColor: 'rgba(245, 240, 232, 0.06)',
            borderRadius: '3px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: triggered ? `${percentage}%` : '0%',
              background: `linear-gradient(90deg, ${macro.color}, ${macro.color}cc)`,
              borderRadius: '3px',
              transition: `width 1.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100 + 200}ms`,
              boxShadow: `0 0 8px ${macro.color}60`,
            }}
          />
        </div>
      </div>

      {/* Circular progress indicator */}
      <div
        style={{
          position: 'absolute',
          top: '32px',
          right: '32px',
        }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(245,240,232,0.05)" strokeWidth="2" />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke={macro.color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 20}`}
            strokeDashoffset={triggered ? `${2 * Math.PI * 20 * (1 - percentage / 100)}` : `${2 * Math.PI * 20}`}
            style={{
              transition: `stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100 + 200}ms`,
              opacity: 0.7,
            }}
          />
        </svg>
      </div>
    </div>
  );
}

export function MacroNutrition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTriggered(true);
            if (titleRef.current) {
              titleRef.current.animate(
                [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
              );
            }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="nutrition"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative horizontal line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '80px',
          background: 'linear-gradient(to bottom, transparent, rgba(200, 169, 126, 0.3), transparent)',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={titleRef}
          style={{ textAlign: 'center', marginBottom: '64px', opacity: 0 }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '4px',
              color: '#c8a97e',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Nutrition Facts
          </div>
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 60px)',
              fontWeight: 700,
              color: '#f5f0e8',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Numbers That
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #c8a97e, #d4956a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
              }}
            >
              Speak.
            </span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'rgba(245, 240, 232, 0.5)',
              margin: '0 auto',
              maxWidth: '420px',
              lineHeight: 1.7,
            }}
          >
            Macros so clean, your nutrition coach will approve. Per single cookie.
          </p>
        </div>

        {/* Macro cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          {MACROS.map((macro, i) => (
            <MacroCard key={macro.label} macro={macro} triggered={triggered} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '40px',
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              color: 'rgba(245, 240, 232, 0.25)',
              letterSpacing: '0.5px',
              margin: 0,
            }}
          >
            *Nutritional values are per cookie (approx. 75g) and may vary slightly by flavor.
            All values based on Double Chocolate variant.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeUpIn {
          from { opacity: 0; transform: translateY(40px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </section>
  );
}
