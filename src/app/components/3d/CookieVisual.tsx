// CSS-based 3D cookie visual for flavor cards - avoids WebGL context limits
import { useEffect, useRef } from 'react';

interface CookieVisualProps {
  color?: string;
  chipColor?: string;
  size?: number;
  animated?: boolean;
}

const CHIP_POSITIONS = [
  { x: 30, y: 25, size: 14 },
  { x: 58, y: 55, size: 12 },
  { x: 20, y: 58, size: 11 },
  { x: 65, y: 30, size: 13 },
  { x: 45, y: 70, size: 10 },
  { x: 75, y: 65, size: 12 },
  { x: 35, y: 42, size: 9 },
  { x: 55, y: 20, size: 11 },
];

export function CookieVisual({
  color = '#9B6540',
  chipColor = '#1a0a02',
  size = 140,
  animated = true,
}: CookieVisualProps) {
  const cookieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cookieRef.current;
    if (!el || !animated) return;

    let angle = Math.random() * 360;
    let raf: number;

    const animate = () => {
      angle += 0.2;
      el.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [animated]);

  // Lighten the base color slightly for top
  const lighter = (hex: string, amount: number = 20) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + amount);
    const g = Math.min(255, ((num >> 8) & 0xff) + amount);
    const b = Math.min(255, (num & 0xff) + amount);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const darker = (hex: string, amount: number = 20) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, (num >> 16) - amount);
    const g = Math.max(0, ((num >> 8) & 0xff) - amount);
    const b = Math.max(0, (num & 0xff) - amount);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: 'absolute',
          width: `${size * 0.9}px`,
          height: `${size * 0.9}px`,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
          filter: 'blur(10px)',
        }}
      />

      {/* Cookie base */}
      <div
        ref={cookieRef}
        style={{
          width: `${size * 0.75}px`,
          height: `${size * 0.75}px`,
          borderRadius: '50%',
          background: `radial-gradient(ellipse at 40% 35%, ${lighter(color, 30)}, ${color} 40%, ${darker(color, 15)} 100%)`,
          boxShadow: `
            0 6px 20px rgba(0,0,0,0.5),
            0 2px 6px rgba(0,0,0,0.4),
            inset 0 -2px 8px rgba(0,0,0,0.3),
            inset 0 2px 6px rgba(255,255,255,0.08)
          `,
          position: 'relative',
          overflow: 'hidden',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        {/* Top texture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: `
              radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.08) 0%, transparent 50%)
            `,
          }}
        />

        {/* Chocolate chips */}
        {CHIP_POSITIONS.map((chip, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${chip.x}%`,
              top: `${chip.y}%`,
              width: `${chip.size}px`,
              height: `${chip.size * 0.8}px`,
              borderRadius: '50%',
              background: `radial-gradient(ellipse at 30% 30%, ${lighter(chipColor, 15)}, ${chipColor})`,
              boxShadow: `0 1px 3px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}

        {/* Edge texture dots */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          const r = 44;
          return (
            <div
              key={`edge-${i}`}
              style={{
                position: 'absolute',
                left: `calc(50% + ${Math.cos(a) * r}%)`,
                top: `calc(50% + ${Math.sin(a) * r}%)`,
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: darker(color, 25),
                transform: 'translate(-50%, -50%)',
                opacity: 0.6,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
