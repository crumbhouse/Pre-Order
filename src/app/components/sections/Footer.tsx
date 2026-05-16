import { useState } from 'react';

export function Footer({ onPreOrderClick }: { onPreOrderClick: () => void }) {
  const [email, setEmail] = useState('');
  const [subDone, setSubDone] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /\S+@\S+\.\S+/.test(email)) {
      setSubDone(true);
    }
  };

  return (
    <footer
      style={{
        backgroundColor: '#080808',
        borderTop: '1px solid rgba(200, 169, 126, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(200, 169, 126, 0.2), transparent)',
        }}
      />

      {/* Main footer content */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: 'clamp(60px, 7vw, 100px) 32px 60px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '60px',
          }}
        >
          {/* Brand column */}
          <div style={{ gridColumn: 'span 2', maxWidth: '360px' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #c4864a, #7a4520)',
                  boxShadow: '0 0 15px rgba(196, 134, 74, 0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                {[
                  { top: '25%', left: '28%' },
                  { top: '55%', left: '55%' },
                  { top: '42%', left: '18%' },
                ].map((p, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      width: '5px',
                      height: '4px',
                      borderRadius: '50%',
                      background: '#1a0a02',
                      top: p.top,
                      left: p.left,
                    }}
                  />
                ))}
              </div>
              <div>
                <span
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 700,
                    fontSize: '18px',
                    color: '#f5f0e8',
                    letterSpacing: '1px',
                  }}
                >
                  CRUMB{' '}
                </span>
                <span
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    fontSize: '18px',
                    color: '#c8a97e',
                    letterSpacing: '1px',
                  }}
                >
                  HOUSE
                </span>
              </div>
            </div>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 300,
                color: 'rgba(245, 240, 232, 0.35)',
                lineHeight: 1.75,
                margin: '0 0 28px',
              }}
            >
              Premium protein cookies baked fresh for people who refuse to
              compromise between performance and pleasure.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { icon: '𝕏', label: 'Twitter', href: '#' },
                { icon: '📷', label: 'Instagram', href: '#' },
                { icon: '▶', label: 'YouTube', href: '#' },
                { icon: 'in', label: 'LinkedIn', href: '#' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid rgba(200, 169, 126, 0.1)',
                    background: 'rgba(200, 169, 126, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(245, 240, 232, 0.3)',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.3)';
                    e.currentTarget.style.color = '#c8a97e';
                    e.currentTarget.style.background = 'rgba(200, 169, 126, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.1)';
                    e.currentTarget.style.color = 'rgba(245, 240, 232, 0.3)';
                    e.currentTarget.style.background = 'rgba(200, 169, 126, 0.04)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'rgba(245, 240, 232, 0.3)',
                marginBottom: '20px',
              }}
            >
              Explore
            </div>
            {['Products', 'Ingredients', 'Nutrition', 'Pre-Order', 'Our Story', 'Press'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: 'block',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(245, 240, 232, 0.45)',
                  textDecoration: 'none',
                  marginBottom: '12px',
                  transition: 'color 0.2s ease',
                  letterSpacing: '0.3px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#c8a97e'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 240, 232, 0.45)'; }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'rgba(245, 240, 232, 0.3)',
                marginBottom: '20px',
              }}
            >
              Company
            </div>
            {['About Us', 'Careers', 'Blog', 'Partnerships', 'Contact', 'FAQ'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: 'block',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgba(245, 240, 232, 0.45)',
                  textDecoration: 'none',
                  marginBottom: '12px',
                  transition: 'color 0.2s ease',
                  letterSpacing: '0.3px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#c8a97e'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 240, 232, 0.45)'; }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'rgba(245, 240, 232, 0.3)',
                marginBottom: '20px',
              }}
            >
              Newsletter
            </div>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 300,
                color: 'rgba(245, 240, 232, 0.35)',
                lineHeight: 1.7,
                margin: '0 0 16px',
              }}
            >
              Get recipes, nutrition tips, and exclusive deals.
            </p>
            {subDone ? (
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  color: '#c8a97e',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid rgba(200, 169, 126, 0.2)',
                  background: 'rgba(200, 169, 126, 0.05)',
                }}
              >
                ✓ Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(200, 169, 126, 0.12)',
                    background: 'rgba(18, 14, 10, 0.8)',
                    color: '#f5f0e8',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    outline: 'none',
                    marginBottom: '10px',
                    boxSizing: 'border-box',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(200, 169, 126, 0.3)',
                    background: 'transparent',
                    color: '#c8a97e',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(200, 169, 126, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.3)';
                  }}
                >
                  Subscribe
                </button>
              </form>
            )}

            {/* Contact */}
            <div style={{ marginTop: '24px' }}>
              <a
                href="mailto:hello@crumbhouse.com"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  color: 'rgba(245, 240, 232, 0.35)',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#c8a97e'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 240, 232, 0.35)'; }}
              >
                📧 hello@crumbhouse.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(200, 169, 126, 0.1), transparent)',
            marginBottom: '32px',
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              color: 'rgba(245, 240, 232, 0.2)',
              letterSpacing: '0.3px',
            }}
          >
            © 2025 Crumb House. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: 'rgba(245, 240, 232, 0.2)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  letterSpacing: '0.3px',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(245, 240, 232, 0.5)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245, 240, 232, 0.2)'; }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Large watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(60px, 12vw, 160px)',
          fontWeight: 900,
          color: 'rgba(200, 169, 126, 0.025)',
          letterSpacing: '8px',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        CRUMB HOUSE
      </div>
    </footer>
  );
}
