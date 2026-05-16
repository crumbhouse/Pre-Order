import { useEffect, useRef } from 'react';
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
        backgroundColor: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 169, 126, 0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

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
              color: '#f5f0e8',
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
              color: 'rgba(245, 240, 232, 0.5)',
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
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'translateY(-6px)';
    cardRef.current.style.borderColor = 'rgba(200, 169, 126, 0.4)';
    cardRef.current.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.4), 0 0 30px rgba(200, 169, 126, 0.06)';
    cardRef.current.style.backgroundColor = 'rgba(25, 20, 15, 0.9)';
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'translateY(0)';
    cardRef.current.style.borderColor = 'rgba(200, 169, 126, 0.1)';
    cardRef.current.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    cardRef.current.style.backgroundColor = 'rgba(18, 14, 10, 0.8)';
  };

  return (
    <div
      ref={cardRef}
      className="feature-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        opacity: 0,
        padding: '36px 32px',
        borderRadius: '12px',
        border: '1px solid rgba(200, 169, 126, 0.1)',
        background: 'rgba(18, 14, 10, 0.8)',
        backdropFilter: 'blur(20px)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '32px',
          width: '40px',
          height: '2px',
          background: 'linear-gradient(90deg, #c8a97e, transparent)',
          borderRadius: '0 0 2px 2px',
        }}
      />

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
          color: '#f5f0e8',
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
          color: 'rgba(245, 240, 232, 0.5)',
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {feature.desc}
      </p>
    </div>
  );
}
