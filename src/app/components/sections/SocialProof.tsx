import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '../../lib/constants';

function TestimonialCard({ testimonial }: { testimonial: (typeof TESTIMONIALS)[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        flexShrink: 0,
        width: 'clamp(300px, 30vw, 360px)',
        position: 'relative',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: 'translateY(0)',
      }}
    >
      {/* Shadow layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '16px',
          boxShadow: isHovered ? 'var(--card-shadow-active)' : 'var(--card-shadow)',
          transition: 'box-shadow 0.4s ease',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          padding: '32px',
          borderRadius: '16px',
          border: `1px solid ${isHovered ? 'var(--crumb-accent)' : 'var(--glass-border)'}`,
          background: isHovered ? 'rgba(var(--crumb-bg-rgb), 0.95)' : 'rgba(var(--crumb-bg-rgb), 0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          transition: 'all 0.4s ease',
          zIndex: 1,
        }}
      >
      {/* Quote mark */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '24px',
          fontFamily: 'Playfair Display, serif',
          fontSize: '72px',
          color: 'var(--glass-border)',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        "
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} style={{ color: 'var(--crumb-accent)', fontSize: '12px' }}>★</span>
        ))}
      </div>

      {/* Text */}
      <p
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '18px',
          fontWeight: 400,
          lineHeight: 1.65,
          color: 'var(--crumb-text)',
          margin: '0 0 24px',
          fontStyle: 'italic',
        }}
      >
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #5a3520, #3a1a08)',
            border: '2px solid rgba(200, 169, 126, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            color: '#c8a97e',
            letterSpacing: '0.5px',
            flexShrink: 0,
          }}
        >
          {testimonial.avatar}
        </div>
        <div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--crumb-text)',
              marginBottom: '2px',
            }}
          >
            {testimonial.name}
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              color: 'rgba(200, 169, 126, 0.6)',
              letterSpacing: '0.3px',
            }}
          >
            {testimonial.role}
          </div>
        </div>

        {/* Handle */}
        <div
          style={{
            marginLeft: 'auto',
            fontFamily: 'Inter, sans-serif',
            fontSize: '10px',
            color: 'var(--crumb-muted)',
            letterSpacing: '0.3px',
          }}
        >
          {testimonial.handle}
        </div>
      </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  testimonials,
  reverse = false,
}: {
  testimonials: (typeof TESTIMONIALS);
  reverse?: boolean;
}) {
  const doubled = [...testimonials, ...testimonials];
  return (
    <div
      style={{
        overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        marginBottom: '20px',
        paddingTop: '20px',
        paddingBottom: '40px',
        marginTop: '-20px',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '20px',
          width: 'max-content',
          animation: `marquee${reverse ? 'Reverse' : ''} 40s linear infinite`,
        }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} />
        ))}
      </div>
    </div>
  );
}

export function SocialProof() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const row1 = TESTIMONIALS.slice(0, 3);
  const row2 = TESTIMONIALS.slice(3, 6);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 0',
        backgroundColor: 'var(--crumb-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >


      {/* Header */}
      <div
        ref={titleRef}
        style={{
          textAlign: 'center',
          marginBottom: '64px',
          padding: '0 32px',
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
          Real People. Real Results.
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
          The Community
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
            Loves It.
          </span>
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--crumb-text-muted)',
            margin: '0 auto',
            maxWidth: '440px',
            lineHeight: 1.7,
          }}
        >
          From gym floors to kitchen counters — athletes and food lovers agree.
        </p>
      </div>

      {/* Marquee rows */}
      <MarqueeRow testimonials={row1} />
      <MarqueeRow testimonials={row2} reverse />

      {/* Stats bar */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '60px auto 0',
          padding: '0 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1px',
          background: 'var(--glass-bg)',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid var(--glass-border)',
        }}
      >
        {[
          { value: '200+', label: 'Beta Testers' },
          { value: '4.9/5', label: 'Avg. Rating' },
          { value: '98%', label: 'Would Reorder' },
          { value: '5 Star', label: 'Reviews' },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              padding: '32px 24px',
              textAlign: 'center',
              background: 'rgba(var(--crumb-bg-rgb), 0.6)',
            }}
          >
            <div
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '36px',
                fontWeight: 700,
                color: '#c8a97e',
                marginBottom: '6px',
                letterSpacing: '-0.5px',
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--crumb-text-muted)',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
