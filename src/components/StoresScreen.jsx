import { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Clock,
  Search,
  CalendarClock,
  Sparkles,
  Navigation,
} from 'lucide-react';
import { STORES } from '../data/tumbledryData';

export function StoresScreen({ lang, onBookAtStore, onWhatsApp, onCallStore }) {
  const [cityFilter, setCityFilter] = useState('All');
  const [query, setQuery] = useState('');

  const cities = ['All', 'Saint Petersburg', 'St. Pete Beach', 'New Port Richey'];

  const filtered = STORES.filter((st) => {
    const matchesCity = cityFilter === 'All' || st.city === cityFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      st.name.toLowerCase().includes(q) ||
      st.address.toLowerCase().includes(q) ||
      st.city.toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 13 }}>
      {/* Ambient gradient glow backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-8px -10px auto',
          height: 240,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -20,
            right: -30,
            width: 160,
            height: 160,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(151, 201, 29, 0.26) 0%, transparent 70%)',
            filter: 'blur(18px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: -30,
            width: 140,
            height: 140,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(251, 176, 22, 0.2) 0%, transparent 70%)',
            filter: 'blur(18px)',
          }}
        />
      </div>

      {/* Glass Header & Search Filter Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          borderRadius: 22,
          padding: 15,
          background:
            'linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(238, 248, 214, 0.78) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(151, 201, 29, 0.3)',
          boxShadow: '0 10px 26px rgba(34, 54, 14, 0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
          <h1 style={{ margin: 0, fontSize: 18.5, fontWeight: 800, color: 'var(--td-text)' }}>
            {lang === 'en' ? 'Service Areas' : 'सेवा क्षेत्र'}
          </h1>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 10.5,
              fontWeight: 800,
              padding: '4px 9px',
              borderRadius: 99,
              background: '#FFFFFF',
              color: '#0369A1',
              border: '1px solid rgba(14, 165, 233, 0.4)',
            }}
          >
            <Sparkles size={12} />
            Open Now
          </span>
        </div>

        <div style={{ position: 'relative', marginBottom: 10 }}>
          <Search
            size={16}
            color="#5C6B57"
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'en' ? 'Search locality or city...' : 'क्षेत्र या शहर खोजें...'}
            aria-label="Search Abetterlovelaundry locations"
            style={{
              width: '100%',
              minHeight: 44,
              padding: '0 12px 0 38px',
              borderRadius: 14,
              border: '1px solid rgba(203, 213, 185, 0.9)',
              background: 'rgba(255, 255, 255, 0.94)',
              fontSize: 13.5,
              color: 'var(--td-text)',
            }}
          />
        </div>

        <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
          {cities.map((c) => {
            const active = cityFilter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCityFilter(c)}
                style={{
                  minHeight: 36,
                  padding: '0 13px',
                  borderRadius: 99,
                  border: active ? '1.5px solid var(--td-lime-dark)' : '1px solid var(--td-border)',
                  background: active
                    ? 'linear-gradient(135deg, #EEF8D6 0%, #DCF3AA 100%)'
                    : 'rgba(255, 255, 255, 0.9)',
                  color: active ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                  fontWeight: active ? 800 : 600,
                  fontSize: 12.5,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Store Cards with Photography & Glass Overlays */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 13 }}>
        {filtered.map((st) => (
          <article
            key={st.id}
            style={{
              borderRadius: 22,
              background:
                'linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 251, 242, 0.9) 100%)',
              border: '1px solid rgba(203, 213, 185, 0.85)',
              boxShadow: '0 12px 28px rgba(24, 33, 20, 0.07)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Store Hero Photo with Frosted Badges */}
            <div style={{ position: 'relative', width: '100%', height: 146, background: '#E9EFE1' }}>
              <img
                src={st.image}
                alt={st.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(15, 22, 12, 0.28) 0%, rgba(15, 22, 12, 0) 45%, rgba(15, 22, 12, 0.56) 100%)',
                }}
              />

              {/* Top Overlay Badges: Distance (left) & Rating + Open Status (right) */}
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  right: 10,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 99,
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    color: '#182114',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.14)',
                  }}
                >
                  <Navigation size={11} color="#3F6212" />
                  {st.distance} away
                </span>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 11.5,
                    fontWeight: 800,
                    padding: '4px 9px',
                    borderRadius: 99,
                    background: 'rgba(24, 33, 20, 0.78)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFFFFF',
                  }}
                >
                  <Star size={12} fill="#FBB016" color="#FBB016" />
                  {st.rating}
                </span>
              </div>

              {/* Bottom Overlay on Photo: Studio Badge + Open Now */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  right: 10,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: '0.3px',
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: '#0EA5E9',
                    color: '#FFFFFF',
                  }}
                >
                  {st.badge}
                </span>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    textShadow: '0 1px 4px rgba(0,0,0,0.45)',
                  }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: 99, background: '#4ADE80' }} />
                  Open Now
                </span>
              </div>
            </div>

            {/* Store Details Body */}
            <div style={{ padding: '12px 14px 13px', display: 'flex', flexDirection: 'column', gap: 9 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--td-text)' }}>
                  {st.name}
                </h2>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: 12,
                    color: 'var(--td-text-secondary)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 5,
                    lineHeight: 1.35,
                  }}
                >
                  <MapPin size={13} color="#0369A1" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{st.address}</span>
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                <Clock size={13} color="#0369A1" />
                <span>{st.hours}</span>
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 0.85fr 1.25fr',
                  gap: 7,
                  paddingTop: 4,
                }}
              >
                <button
                  type="button"
                  onClick={() => onWhatsApp(st)}
                  style={{
                    minHeight: 40,
                    borderRadius: 12,
                    border: '1px solid #86EFAC',
                    background: '#F0FDF4',
                    color: '#15803D',
                    fontWeight: 700,
                    fontSize: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => onCallStore(st)}
                  style={{
                    minHeight: 40,
                    borderRadius: 12,
                    border: '1px solid var(--td-border-strong)',
                    background: '#FFFFFF',
                    color: 'var(--td-text)',
                    fontWeight: 700,
                    fontSize: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Phone size={14} />
                  <span>Call</span>
                </button>

                <button
                  type="button"
                  onClick={() => onBookAtStore(st)}
                  style={{
                    minHeight: 40,
                    borderRadius: 12,
                    border: 'none',
                    background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    cursor: 'pointer',
                    boxShadow: '0 6px 14px rgba(91, 140, 17, 0.24)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <CalendarClock size={14} />
                  <span>Schedule</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
