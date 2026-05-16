import { useEffect, useRef, useState } from 'react';
import { FLAVORS } from '../../lib/constants';
import { CookieVisual } from '../3d/CookieVisual';
import { useTilt } from '../../hooks/useTilt';

function FlavorCard({ flavor, index, isActive, onClick }: {
  flavor: (typeof FLAVORS)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(8);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        flexShrink: 0,
        width: 'clamp(280px, 28vw, 340px)',
        borderRadius: '16px',
        position: 'relative',
        cursor: 'pointer',
        willChange: 'transform',
        opacity: 0,
        animation: `flavorCardIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 80 + 200}ms forwards`,
      }}
    >
      {/* Shadow layer - separated to prevent square shadow bug with backdrop-filter */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '16px',
          boxShadow: isActive
            ? 'var(--card-shadow-active)'
            : 'var(--card-shadow)',
          transition: 'box-shadow 0.3s ease',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main card content with blur and overflow clipping */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: '16px',
          border: `1px solid ${isActive ? 'var(--crumb-accent)' : 'var(--glass-border)'}`,
          background: isActive
            ? 'rgba(var(--crumb-bg-rgb), 0.95)'
            : 'rgba(var(--crumb-bg-rgb), 0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          overflow: 'hidden',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          zIndex: 1,
        }}
      >
        {/* Gradient background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${flavor.accent}40, transparent)`,
            opacity: isActive ? 0.4 : 0.15,
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* Active indicator */}
        {isActive && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: `linear-gradient(90deg, transparent, ${flavor.accent}, transparent)`,
            }}
          />
        )}

      {/* 3D Cookie */}
      <div style={{ height: '180px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <CookieVisual
          color={index === 0 ? '#9B6540' : index === 1 ? '#9B8040' : index === 2 ? '#8B3535' : index === 3 ? '#9B8030' : '#6B5030'}
          chipColor="#1a0a02"
          size={150}
          animated={isActive}
        />
      </div>

      {/* Content */}
      <div style={{ padding: '24px' }}>
        {/* Tags */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {flavor.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '9px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: '100px',
                border: `1px solid ${flavor.accent}40`,
                color: flavor.accent,
                background: `${flavor.accent}10`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Name */}
        <h3
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '24px',
            fontWeight: 700,
            color: 'var(--crumb-text)',
            margin: '0 0 8px',
            lineHeight: 1.2,
          }}
        >
          {flavor.emoji} {flavor.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 300,
            color: 'var(--crumb-text-muted)',
            lineHeight: 1.6,
            margin: '0 0 20px',
          }}
        >
          {flavor.desc}
        </p>

        {/* Macros row */}
        <div
          style={{
            display: 'flex',
            gap: '20px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(200, 169, 126, 0.08)',
          }}
        >
          {[
            { label: 'Protein', value: flavor.protein },
            { label: 'Calories', value: flavor.calories + ' kcal' },
          ].map((item) => (
            <div key={item.label}>
              <div
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: flavor.accent,
                  lineHeight: 1,
                  marginBottom: '2px',
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'var(--crumb-text-muted)',
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

export function FlavorShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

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
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.pageX - (scrollRef.current?.offsetLeft || 0);
    dragScrollLeft.current = scrollRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current.offsetLeft || 0);
    const walk = (x - dragStartX.current) * 1.5;
    scrollRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <section
      id="flavors"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 0',
        backgroundColor: 'var(--crumb-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(200, 169, 126, 0.2), transparent)',
        }}
      />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div
          ref={titleRef}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '48px',
            flexWrap: 'wrap',
            gap: '24px',
            opacity: 0,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '4px',
                color: '#c8a97e',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              The Collection
            </div>
            <h2
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 700,
                color: 'var(--crumb-text)',
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Five Flavors.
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
                Zero Guilt.
              </span>
            </h2>
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'var(--crumb-text-muted)',
              letterSpacing: '0.5px',
              maxWidth: '220px',
              lineHeight: 1.6,
              textAlign: 'right',
            }}
          >
            Drag to explore →
          </div>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          paddingLeft: 'clamp(24px, 5vw, 80px)',
          paddingRight: 'clamp(24px, 5vw, 80px)',
          paddingTop: '20px',
          paddingBottom: '48px',
          cursor: isDragging ? 'grabbing' : 'grab',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          scrollSnapType: 'x mandatory',
        }}
      >
        {triggered && FLAVORS.map((flavor, i) => (
          <div key={flavor.id} style={{ scrollSnapAlign: 'start' }}>
            <FlavorCard
              flavor={flavor}
              index={i}
              isActive={activeIndex === i}
              onClick={() => setActiveIndex(i)}
            />
          </div>
        ))}
      </div>

      {/* Flavor dots navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '32px',
          paddingTop: '8px',
        }}
      >
        {FLAVORS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            style={{
              width: i === activeIndex ? '24px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: i === activeIndex ? '#c8a97e' : 'rgba(200, 169, 126, 0.2)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes flavorCardIn {
          from { opacity: 0; transform: translateY(50px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}