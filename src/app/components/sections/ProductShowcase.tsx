import { useEffect, useRef } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const cookieImage = 'https://images.unsplash.com/photo-1606312619318-184aeeb6f7b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080';

export function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (contentRef.current) {
              const children = contentRef.current.querySelectorAll<HTMLElement>('.reveal-item');
              children.forEach((child, i) => {
                child.animate(
                  [
                    { opacity: 0, transform: 'translateX(-30px)' },
                    { opacity: 1, transform: 'translateX(0)' },
                  ],
                  {
                    duration: 800,
                    delay: i * 120,
                    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    fill: 'forwards',
                  }
                );
              });
            }
            if (imageRef.current) {
              imageRef.current.animate(
                [
                  { opacity: 0, transform: 'translateX(40px) scale(0.96)' },
                  { opacity: 1, transform: 'translateX(0) scale(1)' },
                ],
                {
                  duration: 1000,
                  delay: 200,
                  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  fill: 'forwards',
                }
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
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: '#111111',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 169, 126, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(40px, 6vw, 100px)',
          alignItems: 'center',
        }}
      >
        {/* Left content */}
        <div ref={contentRef}>
          <div
            className="reveal-item"
            style={{
              opacity: 0,
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '4px',
              color: '#c8a97e',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            The Product
          </div>

          <h2
            className="reveal-item"
            style={{
              opacity: 0,
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 60px)',
              fontWeight: 700,
              color: '#f5f0e8',
              margin: '0 0 24px',
              lineHeight: 1.1,
            }}
          >
            Engineered for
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
              Performance
            </span>
            <br />
            and Pleasure.
          </h2>

          <p
            className="reveal-item"
            style={{
              opacity: 0,
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'rgba(245, 240, 232, 0.55)',
              lineHeight: 1.8,
              margin: '0 0 40px',
              maxWidth: '420px',
            }}
          >
            Each Crumb House cookie is individually crafted to perfection — a
            precise balance of indulgence and nutrition that makes healthy
            eating the highlight of your day.
          </p>

          {/* Feature list */}
          {[
            { icon: '🍪', text: 'Soft-baked with gooey centers' },
            { icon: '💪', text: '20–24g protein per cookie' },
            { icon: '🌿', text: 'Clean, traceable ingredients' },
            { icon: '📦', text: '6 cookies per box, shipped fresh' },
          ].map((item, i) => (
            <div
              key={i}
              className="reveal-item"
              style={{
                opacity: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '16px',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(200, 169, 126, 0.08)',
                  border: '1px solid rgba(200, 169, 126, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(245, 240, 232, 0.65)',
                  letterSpacing: '0.3px',
                }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>

        {/* Right image */}
        <div
          ref={imageRef}
          style={{
            opacity: 0,
            position: 'relative',
          }}
        >
          {/* Main image */}
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              aspectRatio: '4/5',
              position: 'relative',
              border: '1px solid rgba(200, 169, 126, 0.1)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
            }}
          >
            <ImageWithFallback
              src={cookieImage}
              alt="Crumb House Protein Cookie"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.85) saturate(0.95) contrast(1.05)',
              }}
            />
            {/* Cinematic overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `
                  linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 40%),
                  linear-gradient(135deg, rgba(200, 169, 126, 0.05) 0%, transparent 50%)
                `,
              }}
            />
          </div>

          {/* Floating info card */}
          <div
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: '-20px',
              padding: '20px 24px',
              borderRadius: '14px',
              border: '1px solid rgba(200, 169, 126, 0.2)',
              background: 'rgba(12, 9, 6, 0.92)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'rgba(245, 240, 232, 0.3)',
                marginBottom: '6px',
              }}
            >
              Per Cookie
            </div>
            <div
              style={{
                display: 'flex',
                gap: '20px',
                alignItems: 'center',
              }}
            >
              {[
                { val: '22g', label: 'Protein' },
                { val: '210', label: 'kcal' },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '24px',
                      fontWeight: 700,
                      color: '#c8a97e',
                      lineHeight: 1,
                      marginBottom: '2px',
                    }}
                  >
                    {item.val}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '10px',
                      fontWeight: 500,
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: 'rgba(245, 240, 232, 0.3)',
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top badge */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              right: '-12px',
              padding: '10px 16px',
              borderRadius: '100px',
              background: 'linear-gradient(135deg, #c8a97e, #d4956a)',
              boxShadow: '0 8px 25px rgba(200, 169, 126, 0.4)',
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#0a0a0a',
              }}
            >
              New Drop 🔥
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
