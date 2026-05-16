import { useEffect, useRef } from 'react';
import { CookieScene } from '../3d/CookieScene';
import { useMouseParallax } from '../../hooks/useMouseParallax';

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
        backgroundColor: '#0a0a0a',
      }}
    >
      {/* Background grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.035,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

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
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 169, 126, 0.05) 0%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none',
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
          top: 0,
          right: 0,
          width: '65%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <CookieScene mouseX={mouse.normalizedX} mouseY={mouse.normalizedY} />
      </div>

      {/* Left gradient overlay */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '55%',
          background: 'linear-gradient(to right, #0a0a0a 50%, transparent 100%)',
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
          background: 'linear-gradient(to top, #0a0a0a, transparent)',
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
                color: '#f5f0e8',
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
              <span style={{ color: '#f5f0e8' }}>Reinvented.</span>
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
                color: 'rgba(245, 240, 232, 0.6)',
                margin: 0,
                maxWidth: '480px',
              }}
            >
              Freshly baked, protein-packed cookies that taste like your{' '}
              <em style={{ color: 'rgba(245, 240, 232, 0.85)', fontStyle: 'italic' }}>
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
                color: '#0a0a0a',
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
                border: '1px solid rgba(245, 240, 232, 0.15)',
                background: 'transparent',
                color: 'rgba(245, 240, 232, 0.7)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245, 240, 232, 0.4)';
                e.currentTarget.style.color = '#f5f0e8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245, 240, 232, 0.15)';
                e.currentTarget.style.color = 'rgba(245, 240, 232, 0.7)';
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
                    border: '2px solid #0a0a0a',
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
                  color: 'rgba(245, 240, 232, 0.45)',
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
