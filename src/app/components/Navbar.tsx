import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import Logo from '../../assets/Logo.png';
import LogoDark from '../../assets/Logo_Dark.png';

interface NavbarProps {
  onPreOrderClick: () => void;
}

export function Navbar({ onPreOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Products', href: '#flavors' },
    { label: 'Ingredients', href: '#ingredients' },
    { label: 'Nutrition', href: '#nutrition' },
    { label: 'Story', href: '#why' },
  ];
  const activeLogo = mounted && theme === 'dark' ? LogoDark : Logo;

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '14px 32px' : '22px 32px',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(150%)' : 'none',
          borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '14px' }}
          >
            <div
              style={{
                width: '68px',
                height: '52px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                overflow: 'hidden',
              }}
            >
              <img
                src={activeLogo}
                alt="Crumb House logo"
                style={{
                  width: '155%',
                  height: 'auto',
                  maxWidth: 'none',
                  display: 'block',
                  transform: 'translateY(-2%) scale(1.08)',
                  transformOrigin: 'center center',
                }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 700,
                  fontSize: '20px',
                  color: 'var(--crumb-text)',
                  letterSpacing: '1px',
                  lineHeight: 1,
                }}
              >
                CRUMB{' '}
              </span>
              <span
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  fontSize: '20px',
                  color: '#c8a97e',
                  letterSpacing: '1px',
                  lineHeight: 1,
                }}
              >
                HOUSE
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div
            style={{
              display: 'flex',
              gap: '36px',
              alignItems: 'center',
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 500,
                  letterSpacing: '1.5px',
                  color: 'var(--crumb-text-muted)',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  transition: 'color 0.25s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = '#c8a97e';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = 'var(--crumb-text-muted)';
                }}
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={onPreOrderClick}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '10px 22px',
                borderRadius: '2px',
                border: '1px solid rgba(200, 169, 126, 0.5)',
                background: 'transparent',
                color: '#c8a97e',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = 'rgba(200, 169, 126, 0.1)';
                el.style.borderColor = '#c8a97e';
                el.style.color = 'var(--button-hover)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = 'transparent';
                el.style.borderColor = 'rgba(200, 169, 126, 0.5)';
                el.style.color = '#c8a97e';
              }}
            >
              Pre-Order
            </button>
            
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--crumb-text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#c8a97e';
                  e.currentTarget.style.background = 'var(--glass-bg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--crumb-text-muted)';
                  e.currentTarget.style.background = 'transparent';
                }}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              display: 'none',
            }}
            className="show-mobile"
            aria-label="Toggle menu"
          >
            <div style={{ width: '22px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    height: '1px',
                    background: '#c8a97e',
                    width: i === 1 ? '16px' : '22px',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99,
            backgroundColor: 'var(--nav-bg)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
          }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'none',
              border: 'none',
              color: '#c8a97e',
              fontSize: '28px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '32px',
                color: 'var(--crumb-text)',
                textDecoration: 'none',
                fontWeight: 400,
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              onPreOrderClick();
            }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              padding: '16px 40px',
              borderRadius: '2px',
              border: '1px solid #c8a97e',
              background: 'linear-gradient(135deg, rgba(200, 169, 126, 0.2), transparent)',
              color: '#c8a97e',
              cursor: 'pointer',
              marginTop: '16px',
            }}
          >
            Pre-Order Now
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
