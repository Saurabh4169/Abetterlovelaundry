import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  CalendarClock,
} from 'lucide-react';
import { STORES } from '../data/tumbledryData';

const SERVICE_AREAS = [
  'Saint Petersburg',
  'St. Pete Beach',
  'Clearwater',
  'Pinellas Park',
  'Largo',
  'New Port Richey',
];

export function StoresScreen({ onBookAtStore, onWhatsApp, onCallStore }) {
  const store = STORES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Single Flagship Store Card */}
      <article
        style={{
          background: '#FFFFFF',
          borderRadius: 22,
          border: '1px solid rgba(185, 212, 232, 0.7)',
          boxShadow: '0 10px 28px rgba(12, 74, 110, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Hero Storefront Photo — framed so the sign is fully visible */}
        <div style={{ position: 'relative', width: '100%', height: 220, background: '#E0F2FE' }}>
          <img
            src="/storefront-hero.jpg"
            alt="A Better Love Laundry storefront"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 32%',
              display: 'block',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(12, 74, 110, 0.05) 0%, rgba(12, 74, 110, 0) 55%, rgba(12, 74, 110, 0.35) 100%)',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11,
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: 99,
              background: 'rgba(255, 255, 255, 0.94)',
              color: '#0369A1',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: 99, background: '#0EA5E9' }} />
            Open Now
          </span>
        </div>

        {/* Store Details Body */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: '#0C4A6E' }}>
              Abetter<span style={{ color: '#0EA5E9' }}>love</span>
              <span style={{ color: '#EC4899' }}>laundry</span>
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, fontWeight: 500, color: '#64748B' }}>
              Wash &amp; Ironing · Pick up, dry, fold &amp; deliver
            </p>
          </div>

          {/* Contact & Hours Rows */}
          <div style={{ borderTop: '1px solid #EEF2F6', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: MapPin, label: 'Address', value: 'Saint Petersburg, FL, United States' },
              { icon: Clock, label: 'Hours', value: 'Open Daily · 8:00 AM – 8:00 PM' },
              { icon: Phone, label: 'Phone', value: '+1 727-601-2317' },
              { icon: Mail, label: 'Email', value: 'Abetterlovelaundry@gmail.com' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: '#F0F9FF',
                      color: '#0284C7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {row.label}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0F2334', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {row.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 2 }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onBookAtStore(store)}
              style={{ width: '100%', minHeight: 42, borderRadius: 13, fontSize: 13.5 }}
            >
              <CalendarClock size={16} />
              Schedule Pickup
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                onClick={() => onCallStore(store)}
                style={{
                  minHeight: 38,
                  borderRadius: 11,
                  border: '1px solid var(--td-border-strong)',
                  background: '#FFFFFF',
                  color: '#0F2334',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <Phone size={14} color="#0284C7" />
                Call Us
              </button>

              <button
                type="button"
                onClick={() => onWhatsApp(store)}
                style={{
                  minHeight: 38,
                  borderRadius: 11,
                  border: '1px solid rgba(14, 165, 233, 0.35)',
                  background: '#F0F9FF',
                  color: '#0369A1',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <MessageCircle size={14} />
                Message
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Pickup Areas Covered */}
      <section
        style={{
          background: '#FFFFFF',
          borderRadius: 18,
          border: '1px solid var(--td-border)',
          padding: '13px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#64748B' }}>
          Pickup &amp; Delivery Areas
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {SERVICE_AREAS.map((area) => (
            <span
              key={area}
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: 99,
                background: '#F6FAFD',
                border: '1px solid var(--td-border)',
                color: '#334155',
              }}
            >
              {area}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
