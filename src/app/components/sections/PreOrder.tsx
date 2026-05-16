import { useEffect, useRef, useState } from 'react';
import { FLAVORS, PREORDER_BATCH } from '../../lib/constants';

interface FormData {
  name: string;
  email: string;
  phone: string;
  quantity: number;
  flavors: string[];
}

export function PreOrder() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
    flavors: [],
  });

  const [errors, setErrors] = useState<Partial<FormData & { flavors: string }>>({});

  const claimed = PREORDER_BATCH.claimed;
  const total = PREORDER_BATCH.total;
  const percentage = Math.round((claimed / total) * 100);
  const remaining = total - claimed;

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
            if (formRef.current) {
              formRef.current.animate(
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

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (formData.flavors.length === 0) newErrors.flavors = 'Select at least one flavor';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  const toggleFlavor = (flavorId: string) => {
    setFormData((prev) => ({
      ...prev,
      flavors: prev.flavors.includes(flavorId)
        ? prev.flavors.filter((f) => f !== flavorId)
        : [...prev.flavors, flavorId],
    }));
    if (errors.flavors) {
      setErrors((prev) => ({ ...prev, flavors: undefined }));
    }
  };

  return (
    <section
      id="preorder"
      ref={sectionRef}
      style={{
        padding: 'clamp(80px, 10vw, 140px) 32px',
        backgroundColor: 'var(--crumb-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >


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
            🔥 Limited First Batch
          </div>
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(36px, 5vw, 60px)',
              fontWeight: 700,
              color: 'var(--crumb-text)',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Secure Your Spot.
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
              Before They're Gone.
            </span>
          </h2>

          {/* Urgency badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '100px',
              background: 'rgba(212, 100, 80, 0.1)',
              border: '1px solid rgba(212, 100, 80, 0.3)',
              marginBottom: '32px',
            }}
          >
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#d46450',
                animation: 'urgencyPulse 1.5s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: '#d47060',
                letterSpacing: '1px',
              }}
            >
              Only {remaining} boxes remaining in Batch #001
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: 'var(--crumb-text-muted)',
                  letterSpacing: '0.5px',
                }}
              >
                {claimed} claimed
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#c8a97e',
                  letterSpacing: '0.5px',
                }}
              >
                {percentage}% Full
              </span>
            </div>
            <div
              style={{
                height: '6px',
                background: 'rgba(200, 169, 126, 0.1)',
                borderRadius: '6px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${percentage}%`,
                  background: 'linear-gradient(90deg, #c8a97e, #d4956a, #e8a060)',
                  borderRadius: '6px',
                  boxShadow: '0 0 12px rgba(200, 169, 126, 0.5)',
                  animation: 'progressGlow 2s ease-in-out infinite alternate',
                }}
              />
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                color: 'var(--crumb-text-muted)',
                marginTop: '8px',
                letterSpacing: '0.3px',
              }}
            >
              Of {total} total boxes in first batch
            </div>
          </div>
        </div>

        {/* Form */}
        <div
          ref={formRef}
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            opacity: 0,
          }}
        >
          {submitted ? (
            <SuccessState formData={formData} />
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ position: 'relative' }}>
              {/* Shadow Layer */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '20px',
                  boxShadow: 'var(--card-shadow-hover)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  padding: 'clamp(32px, 4vw, 56px)',
                  borderRadius: '20px',
                  border: '1px solid var(--glass-border)',
                  background: 'rgba(var(--crumb-bg-rgb), 0.9)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  zIndex: 1,
                }}
              >
                {/* Form grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px',
                    marginBottom: '24px',
                  }}
                >
                  <FormField
                    label="Full Name"
                    placeholder="Your name"
                    value={formData.name}
                    error={errors.name as string}
                    onChange={(v) => {
                      setFormData((p) => ({ ...p, name: v }));
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    type="text"
                    autoComplete="name"
                  />
                  <FormField
                    label="Email Address"
                    placeholder="you@example.com"
                    value={formData.email}
                    error={errors.email as string}
                    onChange={(v) => {
                      setFormData((p) => ({ ...p, email: v }));
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    type="email"
                    autoComplete="email"
                  />
                  <FormField
                    label="Phone Number"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    error={errors.phone as string}
                    onChange={(v) => {
                      setFormData((p) => ({ ...p, phone: v }));
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    type="tel"
                    autoComplete="tel"
                  />
                </div>

                {/* Quantity */}
                <div style={{ marginBottom: '28px' }}>
                  <label
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: 'var(--crumb-text-muted)',
                      display: 'block',
                      marginBottom: '12px',
                    }}
                  >
                    Quantity (Boxes of 6)
                  </label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {[1, 2, 3, 4, 5].map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setFormData((p) => ({ ...p, quantity: qty }))}
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '10px',
                          border: `1px solid ${formData.quantity === qty ? 'rgba(200, 169, 126, 0.6)' : 'var(--glass-border)'}`,
                          background: formData.quantity === qty
                            ? 'var(--glass-bg)'
                            : 'rgba(var(--crumb-bg-rgb), 0.8)',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '2px',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'Playfair Display, serif',
                            fontSize: '20px',
                            fontWeight: 700,
                            color: formData.quantity === qty ? 'var(--crumb-accent)' : 'var(--crumb-text-muted)',
                            transition: 'color 0.25s ease',
                            lineHeight: 1,
                          }}
                        >
                          {qty}
                        </span>
                        <span
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '8px',
                            fontWeight: 500,
                            color: formData.quantity === qty ? 'var(--crumb-accent)' : 'var(--crumb-muted)',
                            letterSpacing: '1px',
                            transition: 'color 0.25s ease',
                          }}
                        >
                          BOX
                        </span>
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px',
                      color: 'var(--crumb-text-muted)',
                      marginTop: '10px',
                    }}
                  >
                    ${(formData.quantity * PREORDER_BATCH.price).toFixed(2)} total · 6 cookies per box
                  </div>
                </div>

                {/* Flavor selection */}
                <div style={{ marginBottom: '36px' }}>
                  <label
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: errors.flavors ? '#d47060' : 'var(--crumb-text-muted)',
                      display: 'block',
                      marginBottom: '12px',
                    }}
                  >
                    Choose Your Flavors {errors.flavors && `— ${errors.flavors}`}
                  </label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {FLAVORS.map((flavor) => {
                      const selected = formData.flavors.includes(flavor.id);
                      return (
                        <button
                          key={flavor.id}
                          type="button"
                          onClick={() => toggleFlavor(flavor.id)}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '10px',
                            border: `1px solid ${selected ? `${flavor.accent}60` : 'var(--glass-border)'}`,
                            background: selected
                              ? `${flavor.accent}12`
                              : 'rgba(var(--crumb-bg-rgb), 0.7)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'all 0.25s ease',
                          }}
                        >
                          <div style={{ fontSize: '18px', marginBottom: '4px' }}>
                            {flavor.emoji}
                          </div>
                          <div
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '11px',
                              fontWeight: selected ? 600 : 400,
                              color: selected ? 'var(--crumb-text)' : 'var(--crumb-text-muted)',
                              lineHeight: 1.3,
                              transition: 'color 0.25s ease',
                            }}
                          >
                            {flavor.name}
                          </div>
                          {selected && (
                            <div
                              style={{
                                marginTop: '4px',
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '9px',
                                fontWeight: 700,
                                color: flavor.accent,
                                letterSpacing: '1px',
                              }}
                            >
                              ✓ SELECTED
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '20px 32px',
                    borderRadius: '10px',
                    border: 'none',
                    background: loading
                      ? 'rgba(200, 169, 126, 0.3)'
                      : 'linear-gradient(135deg, #c8a97e 0%, #d4956a 50%, #c8a97e 100%)',
                    backgroundSize: '200% 100%',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    color: '#0a0a0a',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 700,
                    letterSpacing: '2.5px',
                    textTransform: 'uppercase',
                    boxShadow: loading ? 'none' : '0 0 30px rgba(200, 169, 126, 0.3)',
                    animation: loading ? 'none' : 'shimmer 2s ease-in-out infinite',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 40px rgba(200, 169, 126, 0.45)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(200, 169, 126, 0.3)';
                    }
                  }}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                      <span style={{
                        width: '16px', height: '16px', borderRadius: '50%',
                        border: '2px solid rgba(10,10,10,0.3)', borderTopColor: '#0a0a0a',
                        animation: 'spin 0.8s linear infinite', display: 'block',
                      }} />
                      Processing...
                    </span>
                  ) : (
                    `Reserve ${formData.quantity} Box${formData.quantity > 1 ? 'es' : ''} — $${(formData.quantity * PREORDER_BATCH.price).toFixed(2)}`
                  )}
                </button>

                {/* Trust badges */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '24px',
                    flexWrap: 'wrap',
                    marginTop: '20px',
                  }}
                >
                  {['🔒 Secure', '📦 Ships Nov 2025', '↩️ Free Returns'].map((badge) => (
                    <span
                      key={badge}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '11px',
                        color: 'var(--crumb-muted)',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes urgencyPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        @keyframes progressGlow {
          from { box-shadow: 0 0 8px rgba(200, 169, 126, 0.4); }
          to { box-shadow: 0 0 20px rgba(200, 169, 126, 0.7); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}

function FormField({
  label,
  placeholder,
  value,
  error,
  onChange,
  type,
  autoComplete,
}: {
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  type: string;
  autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: error ? '#d47060' : 'var(--crumb-text-muted)',
          display: 'block',
          marginBottom: '8px',
          transition: 'color 0.2s ease',
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          padding: '14px 16px',
          borderRadius: '8px',
          border: `1px solid ${
            error
              ? 'rgba(212, 112, 96, 0.5)'
              : focused
              ? 'rgba(200, 169, 126, 0.5)'
              : 'var(--glass-border)'
          }`,
          background: 'rgba(var(--crumb-bg-rgb), 0.8)',
          color: 'var(--crumb-text)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          fontWeight: 300,
          outline: 'none',
          transition: 'all 0.25s ease',
          boxSizing: 'border-box',
          boxShadow: focused ? '0 0 0 3px rgba(200, 169, 126, 0.06)' : 'none',
        }}
      />
      {error && (
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: '#d47060',
            marginTop: '6px',
            letterSpacing: '0.3px',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}

function SuccessState({ formData }: { formData: FormData }) {
  return (
    <div style={{ position: 'relative' }}>
      {/* Shadow Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '20px',
          boxShadow: 'var(--card-shadow-hover)',
          zIndex: 0,
          pointerEvents: 'none',
          animation: 'fadeUpIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      />
      <div
        style={{
          position: 'relative',
          padding: 'clamp(40px, 5vw, 72px)',
          borderRadius: '20px',
          border: '1px solid var(--glass-border)',
          background: 'rgba(var(--crumb-bg-rgb), 0.95)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          textAlign: 'center',
          animation: 'fadeUpIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          zIndex: 1,
        }}
      >
      {/* Success icon */}
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(200, 169, 126, 0.2), rgba(212, 149, 106, 0.1))',
          border: '1px solid rgba(200, 169, 126, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 28px',
          fontSize: '36px',
          boxShadow: '0 0 40px rgba(200, 169, 126, 0.15)',
        }}
      >
        🍪
      </div>

      <h3
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 700,
          color: 'var(--crumb-text)',
          margin: '0 0 16px',
          lineHeight: 1.2,
        }}
      >
        You're In,{' '}
        <span
          style={{
            background: 'linear-gradient(135deg, #c8a97e, #d4956a)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {formData.name.split(' ')[0]}!
        </span>
      </h3>

      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '16px',
          fontWeight: 300,
          color: 'var(--crumb-text-muted)',
          lineHeight: 1.75,
          margin: '0 0 32px',
          maxWidth: '400px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        Your pre-order for {formData.quantity} box{formData.quantity > 1 ? 'es' : ''} has been reserved.
        We'll send confirmation to <strong style={{ color: '#c8a97e' }}>{formData.email}</strong>.
      </p>

      <div
        style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '32px',
        }}
      >
        {formData.flavors.map((flavorId) => {
          const flavor = FLAVORS.find((f) => f.id === flavorId);
          if (!flavor) return null;
          return (
            <span
              key={flavorId}
              style={{
                padding: '6px 14px',
                borderRadius: '100px',
                border: `1px solid ${flavor.accent}40`,
                background: `${flavor.accent}12`,
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                color: flavor.accent,
                fontWeight: 500,
              }}
            >
              {flavor.emoji} {flavor.name}
            </span>
          );
        })}
      </div>

      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          color: 'var(--crumb-text-muted)',
          lineHeight: 1.6,
        }}
      >
        Expected delivery: November 2025 · Batch #001
      </div>
      </div>
    </div>
  );
}
