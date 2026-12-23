import {
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Clock,
  CalendarClock,
  Navigation,
} from 'lucide-react';
import { STORES } from '../data/tumbledryData';

export function StoresScreen({ onBookAtStore, onOpenLiveChat, onCallStore }) {
  const st = STORES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      <article
        style={{
          borderRadius: 22,
          background: '#FFFFFF',
          border: '1px solid var(--td-border)',
          boxShadow: '0 12px 28px rgba(12, 74, 110, 0.07)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: 175, background: '#E0F2FE' }}>
          <img
            src={st.image}
            alt={st.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 32%', display: 'block' }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(12, 42, 66, 0.22) 0%, rgba(12, 42, 66, 0) 45%, rgba(12, 42, 66, 0.52) 100%)',
            }}
          />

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
                color: '#0F2334',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.14)',
              }}
            >
              <Navigation size={11} color="#0369A1" />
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
                background: 'rgba(12, 42, 66, 0.78)',
                color: '#FFFFFF',
              }}
            >
              <Star size={12} fill="#FBB016" color="#FBB016" />
              {st.rating}
            </span>
          </div>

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

        <div style={{ padding: '14px 15px 15px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 800, color: 'var(--td-text)' }}>
              {st.name}
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 12.5,
                color: 'var(--td-text-secondary)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 5,
                lineHeight: 1.35,
              }}
            >
              <MapPin size={14} color="#0369A1" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{st.address}</span>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
            <Clock size={13.5} color="#0369A1" />
            <span>{st.hours}</span>
          </div>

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
              onClick={onOpenLiveChat}
              style={{
                minHeight: 40,
                borderRadius: 12,
                border: '1px solid rgba(14, 165, 233, 0.35)',
                background: '#F0F9FF',
                color: '#0369A1',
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
              <span>Message</span>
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
                boxShadow: '0 6px 14px rgba(3, 105, 161, 0.24)',
                whiteSpace: 'nowrap',
              }}
            >
              <CalendarClock size={14} />
              <span>Schedule</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
