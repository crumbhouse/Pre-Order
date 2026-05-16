import { useEffect, useRef, useState } from 'react';
import { INGREDIENTS } from '../../lib/constants';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const ingredientImages = [
  'https://images.unsplash.com/photo-1759965670306-f055ff093752?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  'https://images.unsplash.com/photo-1585664569773-1eccbaea073b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  'https://images.unsplash.com/photo-1606312619318-184aeeb6f7b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  'https://images.unsplash.com/photo-1606635892104-1b4feb98f27c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  'https://images.unsplash.com/photo-1665580756200-329d2e060b1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
];

export function IngredientStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
            if (contentRef.current) {
              contentRef.current.animate(
                [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 800, delay: 200, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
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

  const handleSelect = (index: number) => {
    if (index === activeIndex || animating) return;
    setAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setAnimating(false), 500);
  };

  const active = INGREDIENTS[activeIndex];

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: '#0d0d0d',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.02,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div ref={titleRef} style={{ textAlign: 'center', marginBottom: '64px', opacity: 0 }}>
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
            What Goes Inside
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
            Ingredients with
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
              Purpose.
            </span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'rgba(245, 240, 232, 0.5)',
              margin: '0 auto',
              maxWidth: '440px',
              lineHeight: 1.7,
            }}
          >
            No fillers. No shortcuts. Every ingredient is chosen for a reason — flavor, nutrition, or both.
          </p>
        </div>

        {/* Main content */}
        <div
          ref={contentRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            opacity: 0,
          }}
        >
          {/* Left: ingredient selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {INGREDIENTS.map((ingredient, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px 24px',
                  borderRadius: '10px',
                  border: `1px solid ${i === activeIndex ? 'rgba(200, 169, 126, 0.5)' : 'rgba(200, 169, 126, 0.08)'}`,
                  background: i === activeIndex
                    ? 'rgba(200, 169, 126, 0.08)'
                    : 'rgba(15, 12, 8, 0.6)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                  backdropFilter: 'blur(10px)',
                  transform: i === activeIndex ? 'translateX(6px)' : 'translateX(0)',
                }}
                onMouseEnter={(e) => {
                  if (i !== activeIndex) {
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.2)';
                    e.currentTarget.style.background = 'rgba(200, 169, 126, 0.04)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (i !== activeIndex) {
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.08)';
                    e.currentTarget.style.background = 'rgba(15, 12, 8, 0.6)';
                  }
                }}
              >
                {/* Active indicator */}
                <div
                  style={{
                    width: '3px',
                    height: '32px',
                    borderRadius: '2px',
                    background: i === activeIndex
                      ? 'linear-gradient(180deg, #c8a97e, #d4956a)'
                      : 'transparent',
                    transition: 'all 0.35s ease',
                    flexShrink: 0,
                  }}
                />

                <span style={{ fontSize: '22px', flexShrink: 0 }}>{ingredient.icon}</span>

                <div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: i === activeIndex ? '#f5f0e8' : 'rgba(245, 240, 232, 0.6)',
                      letterSpacing: '0.5px',
                      marginBottom: '2px',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {ingredient.name}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      fontWeight: 400,
                      color: i === activeIndex ? '#c8a97e' : 'rgba(200, 169, 126, 0.4)',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {ingredient.benefit}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  style={{
                    marginLeft: 'auto',
                    color: i === activeIndex ? '#c8a97e' : 'transparent',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    transform: i === activeIndex ? 'translateX(0)' : 'translateX(-8px)',
                  }}
                >
                  →
                </div>
              </button>
            ))}
          </div>

          {/* Right: active ingredient detail */}
          <div
            style={{
              opacity: animating ? 0 : 1,
              transform: animating ? 'translateY(10px)' : 'translateY(0)',
              transition: 'opacity 0.3s ease, transform 0.3s ease',
            }}
          >
            {/* Image */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                aspectRatio: '4/3',
                marginBottom: '32px',
                position: 'relative',
                border: '1px solid rgba(200, 169, 126, 0.1)',
              }}
            >
              <ImageWithFallback
                src={ingredientImages[activeIndex]}
                alt={active.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.75) saturate(0.9)',
                }}
              />
              {/* Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10, 10, 10, 0.7) 0%, transparent 50%)',
                }}
              />
              {/* Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(10, 10, 10, 0.7)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '100px',
                  padding: '8px 16px',
                  border: '1px solid rgba(200, 169, 126, 0.2)',
                }}
              >
                <span style={{ fontSize: '16px' }}>{active.icon}</span>
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#f5f0e8',
                  }}
                >
                  {active.name}
                </span>
              </div>
            </div>

            {/* Content */}
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '3px',
                color: '#c8a97e',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              {active.benefit}
            </div>
            <p
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '22px',
                fontWeight: 400,
                lineHeight: 1.6,
                color: 'rgba(245, 240, 232, 0.85)',
                margin: 0,
              }}
            >
              {active.desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
