import { useEffect, useRef } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        // Fade out loading screen
        setTimeout(() => {
          if (containerRef.current) {
            containerRef.current.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            containerRef.current.style.opacity = '0';
            containerRef.current.style.transform = 'scale(1.05)';
          }
          setTimeout(onComplete, 800);
        }, 400);
      }

      if (progressRef.current) {
        progressRef.current.style.width = `${progress}%`;
      }
    }, 120);

    // Text animation
    const words = ['CRAFTING', 'INDULGENCE', 'PERFECTION'];
    let wordIndex = 0;
    const wordInterval = setInterval(() => {
      if (textRef.current) {
        textRef.current.style.opacity = '0';
        textRef.current.style.transform = 'translateY(-10px)';
        setTimeout(() => {
          if (textRef.current) {
            textRef.current.textContent = words[wordIndex % words.length];
            textRef.current.style.opacity = '1';
            textRef.current.style.transform = 'translateY(0)';
          }
          wordIndex++;
        }, 200);
      }
    }, 700);

    return () => {
      clearInterval(interval);
      clearInterval(wordInterval);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'var(--crumb-bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        userSelect: 'none',
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <div
          style={{
            fontSize: '11px',
            letterSpacing: '6px',
            color: '#c8a97e',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            marginBottom: '12px',
            opacity: 0.7,
          }}
        >
          WELCOME TO
        </div>
        <div
          style={{
            fontSize: '42px',
            fontFamily: 'Playfair Display, serif',
            color: 'var(--crumb-text)',
            fontWeight: 700,
            letterSpacing: '3px',
          }}
        >
          CRUMB
        </div>
        <div
          style={{
            fontSize: '42px',
            fontFamily: 'Playfair Display, serif',
            color: '#c8a97e',
            fontWeight: 400,
            fontStyle: 'italic',
            letterSpacing: '3px',
          }}
        >
          HOUSE
        </div>
      </div>

      {/* Animated cookie icon */}
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #c4864a, #7a4520)',
          marginBottom: '32px',
          boxShadow: '0 0 30px rgba(200, 169, 126, 0.3)',
          animation: 'cookieSpin 2s ease-in-out infinite',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Chip dots */}
        {[
          { top: '25%', left: '30%' },
          { top: '55%', left: '60%' },
          { top: '40%', left: '20%' },
          { top: '65%', left: '35%' },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '8px',
              height: '7px',
              borderRadius: '50%',
              background: '#1a0a02',
              top: pos.top,
              left: pos.left,
            }}
          />
        ))}
      </div>

      {/* Loading text */}
      <div
        ref={textRef}
        style={{
          fontSize: '11px',
          letterSpacing: '5px',
          color: '#c8a97e',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          marginBottom: '24px',
          transition: 'opacity 0.2s ease, transform 0.2s ease',
          opacity: 1,
          transform: 'translateY(0)',
        }}
      >
        CRAFTING
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: '200px',
          height: '1px',
          backgroundColor: 'rgba(200, 169, 126, 0.15)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        <div
          ref={progressRef}
          style={{
            height: '100%',
            width: '0%',
            background: 'linear-gradient(90deg, #c8a97e, #d4956a)',
            borderRadius: '2px',
            transition: 'width 0.15s ease',
            boxShadow: '0 0 8px rgba(200, 169, 126, 0.5)',
          }}
        />
      </div>

      <style>{`
        @keyframes cookieSpin {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(180deg); }
        }
      `}</style>
    </div>
  );
}
