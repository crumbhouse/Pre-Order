import { useEffect, useRef, useState } from 'react';
import { FEATURES } from '../../lib/constants';

export function WhyCrumbHouse() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [
      { el: titleRef.current, delay: 0 },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate title
            if (titleRef.current) {
              titleRef.current.animate(
                [
                  { opacity: 0, transform: 'translateY(30px)' },
                  { opacity: 1, transform: 'translateY(0)' },
                ],
                { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
              );
            }

            // Animate cards with stagger
            if (cardsRef.current) {
              const cards = cardsRef.current.querySelectorAll<HTMLElement>('.feature-card');
              cards.forEach((card, i) => {
                card.animate(
                  [
                    { opacity: 0, transform: 'translateY(40px) scale(0.96)' },
                    { opacity: 1, transform: 'translateY(0) scale(1)' },
                  ],
                  {
                    duration: 750,
                    delay: 150 + i * 90,
                    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    fill: 'forwards',
                  }
                );
              });
            }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: 'var(--crumb-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >


      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section header */}
        <div
          ref={titleRef}
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(48px, 6vw, 80px)',
            opacity: 0,
          }}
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
            The Crumb House Difference
          </div>
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 60px)',
              fontWeight: 700,
              color: 'var(--crumb-text)',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Why Settle for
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
              Less?
            </span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'var(--crumb-text-muted)',
              margin: '0 auto',
              maxWidth: '480px',
              lineHeight: 1.7,
            }}
          >
            Every cookie is engineered for people who demand performance
            without sacrificing pleasure.
          </p>
        </div>

        {/* Features grid */}
        <div
          ref={cardsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {FEATURES.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface Feature {
  icon: string;
  stat: string;
  title: string;
  desc: string;
  color?: string;
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      ref={ref}
      className="feature-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        borderRadius: '16px',
        position: 'relative',
        willChange: 'transform',
        opacity: 0,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
      }}
    >
      {/* Shadow layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '16px',
          boxShadow: isHovered ? 'var(--card-shadow-hover), 0 0 40px rgba(200, 169, 126, 0.1)' : 'var(--card-shadow)',
          transition: 'box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main card content */}
      <div
        style={{
          position: 'relative',
          padding: '40px 32px',
          height: '100%',
          borderRadius: '16px',
          background: 'rgba(var(--crumb-bg-rgb), 0.7)',
          border: `1px solid ${isHovered ? 'rgba(200, 169, 126, 0.5)' : 'var(--glass-border)'}`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          overflow: 'hidden',
          zIndex: 1,
          transition: 'border-color 0.4s ease',
        }}
      >

        {/* Icon */}
        <div
          style={{
            fontSize: '28px',
            marginBottom: '20px',
            display: 'block',
          }}
          role="img"
          aria-label={feature.title}
        >
          {feature.icon}
        </div>

        {/* Stat */}
        <div
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '38px',
            fontWeight: 700,
            color: '#c8a97e',
            lineHeight: 1,
            marginBottom: '8px',
            letterSpacing: '-1px',
          }}
        >
          {feature.stat}
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: 'var(--crumb-text)',
            marginBottom: '12px',
          }}
        >
          {feature.title}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 300,
            color: 'var(--crumb-text-muted)',
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {feature.desc}
        </p>
      </div>
    </div>
  );
}
