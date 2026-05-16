import { useEffect, useRef, useState } from 'react';

export function EmailWaitlist() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (contentRef.current) {
              contentRef.current.animate(
                [
                  { opacity: 0, transform: 'translateY(40px) scale(0.98)' },
                  { opacity: 1, transform: 'translateY(0) scale(1)' },
                ],
                { duration: 900, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
              );
            }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: '#0a0a0a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 50% 50%, rgba(200, 169, 126, 0.06) 0%, transparent 65%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Decorative lines */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {[-30, 0, 30].map((angle, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '600px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(200, 169, 126, 0.06), transparent)',
              transform: `translate(-50%, -50%) rotate(${angle}deg)`,
            }}
          />
        ))}
      </div>

      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div
          ref={contentRef}
          style={{
            opacity: 0,
            textAlign: 'center',
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '100px',
              border: '1px solid rgba(200, 169, 126, 0.2)',
              background: 'rgba(200, 169, 126, 0.05)',
              marginBottom: '32px',
            }}
          >
            <span style={{ fontSize: '14px' }}>✨</span>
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
              Early Access
            </span>
          </div>

          {/* Heading */}
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 58px)',
              fontWeight: 700,
              color: '#f5f0e8',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Join the
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #c8a97e 0%, #d4956a 50%, #e8b880 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
              }}
            >
              Crumb House
            </span>
            <br />
            Inner Circle.
          </h2>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 300,
              color: 'rgba(245, 240, 232, 0.5)',
              lineHeight: 1.75,
              margin: '0 0 48px',
            }}
          >
            Be first to know about new flavors, exclusive drops, and member-only
            discounts. No spam. Just cookies.
          </p>

          {/* Benefits row */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '40px',
            }}
          >
            {[
              { icon: '🎁', text: 'Early access discounts' },
              { icon: '🆕', text: 'New flavor reveals' },
              { icon: '🏆', text: 'Member rewards' },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '14px' }}>{item.icon}</span>
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(245, 240, 232, 0.4)',
                    letterSpacing: '0.3px',
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Form */}
          {submitted ? (
            <div
              style={{
                padding: '32px',
                borderRadius: '16px',
                border: '1px solid rgba(200, 169, 126, 0.25)',
                background: 'rgba(200, 169, 126, 0.05)',
                animation: 'fadeUpIn 0.6s ease forwards',
              }}
            >
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>🍪</div>
              <div
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#f5f0e8',
                  marginBottom: '8px',
                }}
              >
                You're on the list!
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  color: 'rgba(245, 240, 232, 0.45)',
                  lineHeight: 1.6,
                }}
              >
                We'll be in touch with exclusive early access.
                <br />
                Something delicious is coming your way.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  maxWidth: '480px',
                  margin: '0 auto',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: '220px' }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter your email"
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '8px',
                      border: `1px solid ${error ? 'rgba(212, 112, 96, 0.4)' : 'rgba(200, 169, 126, 0.15)'}`,
                      background: 'rgba(18, 14, 10, 0.8)',
                      color: '#f5f0e8',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 300,
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'all 0.25s ease',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(200, 169, 126, 0.4)';
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(200, 169, 126, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = error
                        ? 'rgba(212, 112, 96, 0.4)'
                        : 'rgba(200, 169, 126, 0.15)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                  {error && (
                    <div
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '11px',
                        color: '#d47060',
                        marginTop: '6px',
                        textAlign: 'left',
                      }}
                    >
                      {error}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: '16px 28px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #c8a97e, #d4956a)',
                    color: '#0a0a0a',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap',
                    opacity: loading ? 0.7 : 1,
                    boxShadow: '0 0 20px rgba(200, 169, 126, 0.25)',
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 30px rgba(200, 169, 126, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(200, 169, 126, 0.25)';
                    }
                  }}
                >
                  {loading ? '...' : 'Join Now'}
                </button>
              </div>

              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  color: 'rgba(245, 240, 232, 0.2)',
                  marginTop: '16px',
                  letterSpacing: '0.3px',
                }}
              >
                No spam, ever. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeUpIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
