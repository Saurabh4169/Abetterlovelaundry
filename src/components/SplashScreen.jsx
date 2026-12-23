import { useEffect, useState } from 'react';

export function SplashScreen({ onFinish }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1250);
    const doneTimer = setTimeout(() => onFinish?.(), 1650);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      aria-label="Abetterlovelaundry"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.4s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          animation: 'splashFadeUp 0.55s ease-out',
        }}
      >
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(24px, 7vw, 31px)',
            letterSpacing: '-0.8px',
            lineHeight: 1.1,
            color: '#0C4A6E',
          }}
        >
          Abetter<span style={{ color: '#0EA5E9' }}>love</span>
          <span style={{ color: '#EC4899' }}>laundry</span>
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: '2.6px',
            color: '#64748B',
            marginTop: 8,
            textTransform: 'uppercase',
          }}
        >
          Wash &amp; Ironing
        </div>

        <div
          style={{
            width: 84,
            height: 3,
            borderRadius: 99,
            background: '#E2E8F0',
            marginTop: 22,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              borderRadius: 99,
              background: 'linear-gradient(90deg, #0EA5E9 0%, #EC4899 100%)',
              animation: 'splashBar 1.2s ease-out forwards',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splashFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes splashBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
