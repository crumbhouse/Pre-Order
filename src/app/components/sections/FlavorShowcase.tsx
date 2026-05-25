import { useEffect, useMemo, useRef } from 'react';
import CookieBanner from '../../../assets/CookieBanner.png';
import CookieBannerAlt from '../../../assets/CookieBanner1.png';
import { FLAVORS } from '../../lib/constants';

type FlavorItem = (typeof FLAVORS)[0];

interface FlavorMood {
  eyebrow: string;
  description: string;
  panel: string;
  radial: string;
  accent: string;
  accentSoft: string;
  image: string;
  imageScale: string;
  imageRotate: string;
  imageOffsetX: string;
  imageOffsetY: string;
}

const FLAVOR_MOODS: Record<string, FlavorMood> = {
  'double-choc': {
    eyebrow: 'THIS WEEK ONLY',
    description: 'Rich dark chocolate cookie layered with indulgent cocoa flavor and built with 22g protein.',
    panel: 'linear-gradient(135deg, rgba(128, 79, 44, 0.94), rgba(179, 118, 68, 0.92))',
    radial: 'radial-gradient(circle at center, rgba(119, 63, 36, 0.16), transparent 70%)',
    accent: '#c8956a',
    accentSoft: 'rgba(200, 149, 106, 0.14)',
    image: CookieBannerAlt,
    imageScale: '1.2',
    imageRotate: '-14deg',
    imageOffsetX: '-8%',
    imageOffsetY: '-10%',
  },
  pb: {
    eyebrow: 'HIGH PROTEIN',
    description: 'Creamy peanut butter energy with a velvety finish that feels equal parts post-workout and dessert.',
    panel: 'linear-gradient(135deg, rgba(166, 118, 61, 0.92), rgba(212, 151, 89, 0.9))',
    radial: 'radial-gradient(circle at center, rgba(181, 138, 73, 0.18), transparent 70%)',
    accent: '#d4a56a',
    accentSoft: 'rgba(212, 165, 106, 0.14)',
    image: CookieBannerAlt,
    imageScale: '1.06',
    imageRotate: '10deg',
    imageOffsetX: '10%',
    imageOffsetY: '2%',
  },
  'red-velvet': {
    eyebrow: 'NEW DROP',
    description: 'A softer red velvet profile with cream-cheese energy and a premium dessert silhouette.',
    panel: 'linear-gradient(135deg, rgba(122, 42, 49, 0.92), rgba(160, 74, 83, 0.88))',
    radial: 'radial-gradient(circle at center, rgba(125, 35, 41, 0.16), transparent 70%)',
    accent: '#d4956a',
    accentSoft: 'rgba(212, 149, 106, 0.14)',
    image: CookieBannerAlt,
    imageScale: '1.12',
    imageRotate: '-10deg',
    imageOffsetX: '-4%',
    imageOffsetY: '-2%',
  },
  'choco-almond': {
    eyebrow: 'LOW SUGAR',
    description: 'Belgian chocolate depth finished with roasted almond crunch for a cleaner, nuttier indulgence.',
    panel: 'linear-gradient(135deg, rgba(146, 113, 74, 0.9), rgba(196, 160, 116, 0.84))',
    radial: 'radial-gradient(circle at center, rgba(196, 162, 119, 0.18), transparent 70%)',
    accent: '#c8b47e',
    accentSoft: 'rgba(200, 180, 126, 0.14)',
    image: CookieBannerAlt,
    imageScale: '1.08',
    imageRotate: '12deg',
    imageOffsetX: '8%',
    imageOffsetY: '0%',
  },
  'coffee-crunch': {
    eyebrow: 'PRE-WORKOUT',
    description: 'Cold brew espresso, toffee crunch, and a darker roasted profile that still lands like a treat.',
    panel: 'linear-gradient(135deg, rgba(103, 71, 46, 0.92), rgba(153, 109, 72, 0.86))',
    radial: 'radial-gradient(circle at center, rgba(104, 69, 42, 0.18), transparent 70%)',
    accent: '#b89060',
    accentSoft: 'rgba(184, 144, 96, 0.14)',
    image: CookieBannerAlt,
    imageScale: '1.14',
    imageRotate: '-12deg',
    imageOffsetX: '-6%',
    imageOffsetY: '2%',
  },
};

function animateWithAnime(
  targets: Element | Element[] | NodeListOf<Element>,
  options: Record<string, unknown>
) {
  import('animejs')
    .then((animeModule) => {
      const anime = animeModule.default || animeModule;
      const animateFn = (anime as { animate?: Function }).animate || anime;

      if (typeof animateFn === 'function' && (anime as { animate?: Function }).animate) {
        (anime as { animate: Function }).animate(targets, options);
        return;
      }

      if (typeof anime === 'function') {
        (anime as Function)({
          targets,
          ...options,
        });
      }
    })
    .catch(() => {
      const nodes =
        targets instanceof Element
          ? [targets]
          : Array.isArray(targets)
          ? targets
          : Array.from(targets);

      nodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        node.style.opacity = '1';
        node.style.filter = 'blur(0px)';
        node.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
      });
    });
}

function revealPanel(panel: HTMLElement) {
  const visual = panel.querySelector('[data-cookie-enter]');
  const textNodes = panel.querySelectorAll('[data-text-enter]');

  if (visual instanceof HTMLElement) {
    animateWithAnime(visual, {
      opacity: [0, 1],
      scale: [0.88, 1],
      translateY: [70, 0],
      rotate: [10, 0],
      filter: ['blur(18px)', 'blur(0px)'],
      duration: 1100,
      ease: 'outExpo',
      fill: 'forwards',
    });
  }

  if (textNodes.length) {
    animateWithAnime(textNodes, {
      opacity: [0, 1],
      translateY: [32, 0],
      duration: 1000,
      delay: (_el: Element, index: number) => 140 + index * 90,
      ease: 'outExpo',
      fill: 'forwards',
    });
  }
}

function FlavorVisual({ flavor, reverse }: { flavor: FlavorItem; reverse: boolean }) {
  const mood = FLAVOR_MOODS[flavor.id];

  return (
    <div
      className={`flavor-visual-shell${reverse ? ' reverse' : ''}`}
      style={
        {
          '--visual-panel': mood.panel,
          '--visual-radial': mood.radial,
          '--visual-accent': mood.accent,
          '--visual-accent-soft': mood.accentSoft,
          '--visual-image-scale': mood.imageScale,
          '--visual-image-rotate': mood.imageRotate,
          '--visual-image-offset-x': mood.imageOffsetX,
          '--visual-image-offset-y': mood.imageOffsetY,
        } as React.CSSProperties
      }
    >
      <div className="flavor-visual-radial" />
      <div data-cookie-enter className="flavor-visual-stage">
        <div className="flavor-visual-card" />
        <img className="flavor-visual-image" src={mood.image} alt={flavor.name} loading="lazy" />
      </div>
    </div>
  );
}

function FlavorPanel({
  flavor,
  index,
  register,
}: {
  flavor: FlavorItem;
  index: number;
  register: (node: HTMLDivElement | null, index: number) => void;
}) {
  const reverse = index % 2 === 1;
  const mood = FLAVOR_MOODS[flavor.id];

  return (
    <div
      ref={(node) => register(node, index)}
      className={`flavor-panel${reverse ? ' reverse' : ''}`}
      style={{
        '--panel-radial': mood.radial,
        '--panel-accent': mood.accent,
        '--panel-accent-soft': mood.accentSoft,
      } as React.CSSProperties}
    >
      <div className="flavor-panel-grid">
        <div className="flavor-panel-visual">
          <FlavorVisual flavor={flavor} reverse={reverse} />
        </div>

        <div className="flavor-panel-copy">
          <div data-text-enter className="flavor-pill">
            {mood.eyebrow}
          </div>

          <h3 data-text-enter className="flavor-title">
            {flavor.name}
          </h3>

          <p data-text-enter className="flavor-description">
            {mood.description}
          </p>

          <div data-text-enter className="flavor-metrics">
            <div>
              <span className="flavor-metric-value">{flavor.protein}</span>
              <span className="flavor-metric-label">Protein</span>
            </div>
            <div>
              <span className="flavor-metric-value">{flavor.calories} kcal</span>
              <span className="flavor-metric-label">Energy</span>
            </div>
          </div>

          <div data-text-enter className="flavor-actions">
            <a href="#ingredients" className="flavor-button flavor-button-secondary">
              Learn More
            </a>
            <a href="#preorder" className="flavor-button flavor-button-primary">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlavorShowcase() {
  const headerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flavors = useMemo(() => FLAVORS.slice(0, 5), []);

  useEffect(() => {
    const headerNode = headerRef.current;
    const panelNodes = panelRefs.current.filter(Boolean) as HTMLDivElement[];

    const headerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !headerNode) return;

          animateWithAnime(headerNode.querySelectorAll('[data-header-enter]'), {
            opacity: [0, 1],
            translateY: [26, 0],
            duration: 850,
            delay: (_el: Element, index: number) => index * 80,
            ease: 'outExpo',
            fill: 'forwards',
          });

          headerObserver.disconnect();
        });
      },
      { threshold: 0.25 }
    );

    const panelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const panel = entry.target as HTMLDivElement;
          if (panel.dataset.animated === 'true') return;
          panel.dataset.animated = 'true';
          revealPanel(panel);
          panelObserver.unobserve(panel);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
    );

    if (headerNode) headerObserver.observe(headerNode);
    panelNodes.forEach((panel) => panelObserver.observe(panel));

    return () => {
      headerObserver.disconnect();
      panelObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="flavors"
      className="flavor-showcase"
      style={{
        padding: 'clamp(120px, 14vw, 180px) 0 clamp(90px, 10vw, 130px)',
        backgroundColor: 'var(--crumb-bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        ref={headerRef}
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          paddingInline: 'clamp(24px, 6vw, 100px)',
          marginBottom: 'clamp(60px, 8vw, 96px)',
        }}
      >
        <div className="flavor-header">
          <div>
            <div data-header-enter className="flavor-header-kicker">
              THE COLLECTION
            </div>
            <h2 data-header-enter className="flavor-header-title">
              <span className="flavor-header-title-main">Five Flavors.</span>
              <br />
              <span className="flavor-header-title-accent">Zero Guilt.</span>
            </h2>
          </div>

          <div data-header-enter className="flavor-header-side">
            Scroll to Explore →
          </div>
        </div>
      </div>

      {flavors.map((flavor, index) => (
        <FlavorPanel
          key={flavor.id}
          flavor={flavor}
          index={index}
          register={(node, panelIndex) => {
            panelRefs.current[panelIndex] = node;
          }}
        />
      ))}

      <style>{`
        .flavor-showcase {
          font-family: 'Inter, sans-serif';
        }

        .flavor-header-kicker,
        .flavor-header-title,
        .flavor-header-side,
        [data-text-enter],
        [data-cookie-enter] {
          opacity: 0;
        }

        .flavor-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 32px;
        }

        .flavor-header-kicker {
          font-family: 'Inter, sans-serif';
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          color: #c8a97e;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .flavor-header-title {
          font-family: 'Inter, sans-serif';
          font-size: clamp(46px, 7vw, 84px);
          font-weight: 800;
          line-height: 0.94;
          color: var(--crumb-text);
          margin: 0;
          letter-spacing: -0.04em;
        }

        .flavor-header-title-main {
          color: var(--crumb-text);
        }

        .flavor-header-title-accent {
          background: linear-gradient(135deg, #c8a97e 0%, #d4956a 50%, #e8b880 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
        }

        .flavor-header-side {
          font-family: 'Inter, sans-serif';
          font-size: 13px;
          letter-spacing: 0.8px;
          color: var(--crumb-text-muted);
          padding-top: 8px;
          white-space: nowrap;
        }

        .flavor-panel {
          position: relative;
          min-height: 78vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .flavor-panel::before {
          content: '';
          position: absolute;
          inset: 10% 0;
          background: var(--panel-radial);
          pointer-events: none;
          z-index: 0;
          opacity: 0.45;
          transition: opacity 0.45s ease, transform 0.45s ease;
          transform: scale(0.98);
        }

        .flavor-panel-grid {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding-inline: clamp(24px, 6vw, 100px);
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: clamp(20px, 4vw, 56px);
          position: relative;
          z-index: 1;
        }

        .flavor-panel.reverse .flavor-panel-grid {
          grid-template-columns: 0.85fr 1.15fr;
        }

        .flavor-panel.reverse .flavor-panel-visual {
          order: 2;
        }

        .flavor-panel.reverse .flavor-panel-copy {
          order: 1;
        }

        .flavor-panel-visual {
          position: relative;
          min-height: 560px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flavor-panel:hover::before,
        .flavor-panel:focus-within::before {
          opacity: 0.82;
          transform: scale(1);
        }

        .flavor-visual-shell {
          position: relative;
          width: min(100%, 820px);
          height: min(72vh, 620px);
        }

        .flavor-visual-radial {
          position: absolute;
          inset: 6% 8%;
          background: var(--visual-radial);
          filter: blur(32px);
          transform: scale(1.08);
          opacity: 0.4;
          transition: opacity 0.45s ease, transform 0.45s ease;
        }

        .flavor-visual-stage {
          position: absolute;
          inset: 0;
          will-change: transform, opacity, filter;
        }

        .flavor-visual-card {
          position: absolute;
          top: 50%;
          left: 50%;
          width: min(92%, 760px);
          height: min(54%, 280px);
          border-radius: 32px;
          background: var(--visual-panel);
          transform: translate(-50%, -50%);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.12);
          opacity: 0;
          transition: opacity 0.45s ease, transform 0.45s ease, box-shadow 0.45s ease;
        }

        .flavor-visual-image {
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(92%, 680px);
          height: auto;
          transform:
            translate(calc(-50% + var(--visual-image-offset-x)), calc(-50% + var(--visual-image-offset-y)))
            rotate(var(--visual-image-rotate))
            scale(var(--visual-image-scale));
          transform-origin: center;
          filter: drop-shadow(0 40px 80px rgba(0, 0, 0, 0.18));
          object-fit: contain;
          pointer-events: none;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.45s ease;
        }

        .flavor-visual-shell.reverse .flavor-visual-image {
          transform:
            translate(calc(-50% + var(--visual-image-offset-x)), calc(-50% + var(--visual-image-offset-y)))
            rotate(var(--visual-image-rotate))
            scale(var(--visual-image-scale));
        }

        .flavor-panel-copy {
          max-width: 470px;
          justify-self: center;
        }

        .flavor-pill {
          display: inline-flex;
          align-items: center;
          min-height: 34px;
          padding: 0 16px;
          border-radius: 999px;
          border: 1px solid var(--panel-accent-soft);
          background: rgba(200, 169, 126, 0.06);
          color: var(--panel-accent);
          font-family: 'Inter, sans-serif';
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .flavor-title {
          font-family: 'Inter';
          font-size: clamp(44px, 5.6vw, 76px);
          font-weight: 800;
          line-height: 0.94;
          color: var(--crumb-text);
          margin: 0 0 16px;
          letter-spacing: -0.04em;
        }

        .flavor-description {
          font-family: 'Inter';
          font-size: 17px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--crumb-text-muted);
          max-width: 34ch;
          margin: 0 0 30px;
        }

        .flavor-metrics {
          display: flex;
          gap: 40px;
          margin-bottom: 28px;
        }

        .flavor-metric-value {
          display: block;
          font-family: 'Inter, sans-serif';
          font-size: 28px;
          font-weight: 700;
          color: var(--panel-accent);
          margin-bottom: 4px;
          letter-spacing: -0.03em;
        }

        .flavor-metric-label {
          display: block;
          font-family: 'Inter, sans-serif';
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--crumb-text-muted);
        }

        .flavor-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .flavor-button {
          text-decoration: none;
          min-height: 56px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0 32px;
          font-family: 'Inter';
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease, color 0.3s ease;
          will-change: transform;
        }

        .flavor-button:hover {
          transform: translateY(-2px);
        }

        .flavor-button-primary {
          border-radius: 999px;
          background: linear-gradient(135deg, #c8a97e, #d4956a);
          color: #0a0a0a;
          box-shadow: 0 16px 32px rgba(200, 169, 126, 0.18);
        }

        .flavor-button-secondary {
          border-radius: 999px;
          border: 1px solid var(--glass-border);
          color: var(--crumb-text-muted);
          background: transparent;
        }

        .flavor-button-secondary:hover {
          border-color: rgba(245, 240, 232, 0.26);
          color: var(--crumb-text);
        }

        .flavor-panel:hover .flavor-visual-card,
        .flavor-panel:focus-within .flavor-visual-card {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1.01);
          box-shadow: 0 34px 90px rgba(0, 0, 0, 0.16);
        }

        .flavor-panel:hover .flavor-visual-radial,
        .flavor-panel:focus-within .flavor-visual-radial {
          opacity: 0.9;
          transform: scale(1.12);
        }

        .flavor-panel:hover .flavor-visual-image,
        .flavor-panel:focus-within .flavor-visual-image {
          filter: drop-shadow(0 48px 90px rgba(0, 0, 0, 0.22));
        }

        @media (max-width: 1100px) {
          .flavor-panel-grid,
          .flavor-panel.reverse .flavor-panel-grid {
            grid-template-columns: 1fr 1fr;
          }

          .flavor-title {
            font-size: clamp(42px, 5vw, 64px);
          }

          .flavor-panel-visual {
            min-height: 500px;
          }
        }

        @media (max-width: 900px) {
          .flavor-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .flavor-panel {
            min-height: auto;
            padding: 18px 0 32px;
          }

          .flavor-panel-grid,
          .flavor-panel.reverse .flavor-panel-grid {
            grid-template-columns: 1fr;
          }

          .flavor-panel.reverse .flavor-panel-visual,
          .flavor-panel.reverse .flavor-panel-copy {
            order: initial;
          }

          .flavor-panel-visual {
            min-height: 420px;
          }

          .flavor-visual-shell {
            width: min(100%, 760px);
            height: 420px;
          }

          .flavor-panel-copy {
            justify-self: start;
            max-width: 560px;
          }
        }

        @media (max-width: 640px) {
          .flavor-header-title {
            font-size: clamp(38px, 12vw, 58px);
          }

          .flavor-panel-visual {
            min-height: 320px;
          }

          .flavor-visual-shell {
            height: 320px;
          }

          .flavor-visual-card {
            height: 54%;
            border-radius: 24px;
          }

          .flavor-visual-card {
            opacity: 0.72;
          }

          .flavor-visual-radial {
            opacity: 0.78;
          }

          .flavor-visual-image {
            width: min(96%, 480px);
          }

          .flavor-description {
            font-size: 16px;
          }

          .flavor-metrics {
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
}
