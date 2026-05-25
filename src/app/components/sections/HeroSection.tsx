import { lazy, Suspense, useEffect, useRef } from 'react';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import CookieBanner from "../../../assets/CookieBanner1.png"

const CookieScene = lazy(() =>
  import('../3d/CookieScene').then((module) => ({ default: module.CookieScene }))
);

interface HeroSectionProps {
  onPreOrderClick: () => void;
}

export function HeroSection({ onPreOrderClick }: HeroSectionProps) {
  const mouse = useMouseParallax(18);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation using WAAPI
    const elements = [badgeRef.current, headingRef.current, subRef.current, ctaRef.current];
    elements.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          { opacity: 0, transform: 'translateY(40px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        {
          duration: 900,
          delay: 300 + i * 150,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        }
      );
    });
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--crumb-bg)',
      }}
    >


      {/* Radial gradient glows */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 149, 106, 0.08) 0%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none',
          transform: `translate(${mouse.x * 0.3}px, ${mouse.y * 0.3}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      />


      {/* Particle dots */}
      <div
        style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              borderRadius: '50%',
              background: '#c8a97e',
              opacity: 0.15 + Math.random() * 0.25,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particleFloat ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* 3D Scene */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: 0,
          width: '65%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
          transform: 'translateY(-42%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Suspense
          fallback={
            <div
              style={{
                width: '100%',
                height: '100%',
                background:
                  'radial-gradient(circle at 62% 34%, rgba(212, 149, 106, 0.2), transparent 28%), radial-gradient(circle at 45% 62%, rgba(120, 72, 43, 0.24), transparent 40%)',
              }}
            />
          }
        >
          {/* <CookieScene mouseX={mouse.normalizedX} mouseY={mouse.normalizedY} /> */}
          <img
            src={CookieBanner}
            alt="Crumb House protein cookies"
            style={{
              width: 'min(108%, 920px)',
              height: 'auto',
              objectFit: 'contain',
              objectPosition: 'center',
              display: 'block',
              filter: 'drop-shadow(0 30px 70px rgba(0, 0, 0, 0.18))',
            }}
          />
        </Suspense>
      </div>

      {/* Left gradient overlay */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '55%',
          background: 'linear-gradient(to right, var(--crumb-bg) 50%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom gradient */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '30%',
          background: 'linear-gradient(to top, var(--crumb-bg), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 32px',
          width: '100%',
          paddingTop: '100px',
        }}
      >
        <div style={{ maxWidth: '680px' }}>
          {/* Badge */}
          <div
            ref={badgeRef}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '100px',
              border: '1px solid rgba(200, 169, 126, 0.3)',
              background: 'rgba(200, 169, 126, 0.06)',
              marginBottom: '32px',
              opacity: 0,
            }}
          >
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#c8a97e',
                boxShadow: '0 0 8px rgba(200, 169, 126, 0.8)',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '2.5px',
                color: '#c8a97e',
                textTransform: 'uppercase',
              }}
            >
              Pre-Order Open — Limited First Batch
            </span>
          </div>

          {/* Main heading */}
          <div
            ref={headingRef}
            style={{ marginBottom: '24px', opacity: 0 }}
          >
            <h1
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(52px, 7vw, 92px)',
                fontWeight: 900,
                lineHeight: 1.0,
                color: 'var(--crumb-text)',
                margin: 0,
                letterSpacing: '-1px',
              }}
            >
              Protein
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c8a97e 0%, #d4956a 50%, #e8b880 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontStyle: 'italic',
                  fontWeight: 700,
                }}
              >
                Cookies
              </span>
              <br />
              <span style={{ color: 'var(--crumb-text)' }}>Reinvented.</span>
            </h1>
          </div>

          {/* Subheading */}
          <div ref={subRef} style={{ marginBottom: '44px', opacity: 0 }}>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(16px, 1.8vw, 20px)',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'var(--crumb-text-muted)',
                margin: 0,
                maxWidth: '480px',
              }}
            >
              Freshly baked, protein-packed cookies that taste like your{' '}
              <em style={{ color: 'var(--crumb-text)', fontStyle: 'italic', opacity: 0.85 }}>
                favorite cheat meal
              </em>{' '}
              — but fuel you like your{' '}
              <em style={{ color: '#c8a97e', fontStyle: 'italic' }}>pre-workout.</em>
            </p>
          </div>

          {/* CTAs */}
          <div
            ref={ctaRef}
            style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center',
              opacity: 0,
            }}
          >
            <button
              onClick={onPreOrderClick}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '18px 40px',
                borderRadius: '2px',
                border: 'none',
                background: 'linear-gradient(135deg, #c8a97e, #d4956a)',
                color: 'var(--crumb-bg)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 0 30px rgba(200, 169, 126, 0.3), 0 4px 20px rgba(212, 149, 106, 0.2)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(-2px)';
                el.style.boxShadow = '0 0 50px rgba(200, 169, 126, 0.5), 0 8px 30px rgba(212, 149, 106, 0.3)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 0 30px rgba(200, 169, 126, 0.3), 0 4px 20px rgba(212, 149, 106, 0.2)';
              }}
            >
              Pre-Order Now
            </button>

            <button
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '1.5px',
                padding: '18px 32px',
                borderRadius: '2px',
                border: '1px solid var(--glass-border)',
                background: 'transparent',
                color: 'var(--crumb-text-muted)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--crumb-text-muted)';
                e.currentTarget.style.color = 'var(--crumb-text)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--glass-border)';
                e.currentTarget.style.color = 'var(--crumb-text-muted)';
              }}
            >
              Explore Flavors ↓
            </button>
          </div>

          {/* Social proof mini */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginTop: '40px',
              opacity: 0,
              animation: 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.2s forwards',
            }}
          >
            <div style={{ display: 'flex' }}>
              {['MA', 'PS', 'JT', 'RK'].map((initials, i) => (
                <div
                  key={i}
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: `hsl(${25 + i * 15}, 40%, ${20 + i * 5}%)`,
                    border: '2px solid var(--crumb-bg)',
                    marginLeft: i > 0 ? '-8px' : 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '9px',
                    fontWeight: 700,
                    color: '#c8a97e',
                    fontFamily: 'Inter, sans-serif',
                    letterSpacing: '0.5px',
                  }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div
                style={{ display: 'flex', gap: '2px', marginBottom: '2px' }}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: '#c8a97e', fontSize: '10px' }}>★</span>
                ))}
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  color: 'var(--crumb-text-muted)',
                  letterSpacing: '0.5px',
                }}
              >
                200+ athletes waiting
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: 0,
          animation: 'fadeIn 1s ease 2s forwards',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '9px',
            letterSpacing: '3px',
            color: 'rgba(200, 169, 126, 0.5)',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '50px',
            background: 'linear-gradient(to bottom, rgba(200, 169, 126, 0.5), transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes particleFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.15; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 0.4; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px rgba(200, 169, 126, 0.8); }
          50% { opacity: 0.6; box-shadow: 0 0 16px rgba(200, 169, 126, 1); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.5; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
