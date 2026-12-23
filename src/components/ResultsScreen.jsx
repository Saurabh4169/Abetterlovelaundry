import { useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const RESULTS = [
  {
    id: 'res-shirt',
    category: 'stain',
    serviceId: 'dry-clean',
    title: 'White Shirt Stain Removal',
    serviceLabel: 'Dry Clean',
    image: '/ba-shirt.jpg',
    alt: 'Before and after white shirt coffee stain removal',
    badgeColor: '#0284C7',
    badgeBg: '#E0F2FE',
    turnaround: '48 hrs',
    priceHint: 'From $6',
    summary: 'Deep coffee spill and collar grime lifted gently while restoring bright white fibers and a crisp pressed finish.',
    highlights: ['Coffee & wine stains', 'Collar brightening', 'Crisp steam press'],
  },
  {
    id: 'res-shoes',
    category: 'shoe',
    serviceId: 'shoe-cleaning',
    title: 'White Sneaker Restoration',
    serviceLabel: 'Shoe Care',
    image: '/ba-shoes.jpg',
    alt: 'Before and after white sneaker restoration',
    badgeColor: '#BE185D',
    badgeBg: '#FCE7F3',
    turnaround: '72 hrs',
    priceHint: 'From $18',
    summary: 'Mud, scuff marks, and yellowed midsoles deep-cleaned and refreshed for a clean, like-new appearance.',
    highlights: ['Scuff & mud removal', 'Sole brightening', 'Gentle odor care'],
  },
];

export function ResultsScreen({ initialFilter = 'all', onBookService }) {
  const [filter, setFilter] = useState(initialFilter);

  const visible =
    filter === 'all'
      ? RESULTS
      : RESULTS.filter((r) => r.category === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      {/* Clean Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter results"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 3,
          background: '#FFFFFF',
          padding: 3,
          borderRadius: 11,
          border: '1px solid var(--td-border)',
        }}
      >
        {[
          { id: 'all', label: 'All' },
          { id: 'stain', label: 'Stain Care' },
          { id: 'shoe', label: 'Shoe Spa' },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              style={{
                minHeight: 32,
                borderRadius: 8,
                border: 'none',
                background: active ? '#E0F2FE' : 'transparent',
                color: active ? '#0C4A6E' : '#64748B',
                fontWeight: active ? 800 : 600,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Before & After Result Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {visible.map((item) => (
          <article
            key={item.id}
            style={{
              background: '#FFFFFF',
              borderRadius: 20,
              border: '1px solid #E2ECF5',
              boxShadow: '0 8px 24px rgba(12, 74, 110, 0.06)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Full-Width Before / After Image */}
            <div style={{ position: 'relative', width: '100%', height: 176, background: '#EEF5FA' }}>
              <img
                src={item.image}
                alt={item.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {/* Crisp Center Split Line */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  width: 2,
                  background: 'rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 0 8px rgba(0, 0, 0, 0.25)',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.5px',
                  padding: '3px 9px',
                  borderRadius: 99,
                  background: 'rgba(12, 42, 66, 0.82)',
                  color: '#FFFFFF',
                }}
              >
                BEFORE
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.5px',
                  padding: '3px 9px',
                  borderRadius: 99,
                  background: item.badgeColor,
                  color: '#FFFFFF',
                }}
              >
                AFTER
              </span>
            </div>

            {/* Card Body */}
            <div style={{ padding: '12px 14px 13px', display: 'flex', flexDirection: 'column', gap: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 99,
                      background: item.badgeBg,
                      color: item.badgeColor,
                      marginBottom: 5,
                    }}
                  >
                    {item.serviceLabel}
                  </span>
                  <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: '#0F2334', lineHeight: 1.25 }}>
                    {item.title}
                  </h2>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 800, color: '#0F2334' }}>
                    {item.priceHint}
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11, color: '#64748B', fontWeight: 600 }}>
                    <Clock size={11} />
                    {item.turnaround}
                  </div>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.4, color: '#475569' }}>
                {item.summary}
              </p>

              <button
                type="button"
                onClick={() => onBookService(item.serviceId)}
                style={{
                  width: '100%',
                  minHeight: 36,
                  borderRadius: 11,
                  border: 'none',
                  background: item.category === 'shoe'
                    ? 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)'
                    : 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                  marginTop: 2,
                }}
              >
                <span>Select {item.serviceLabel} Items</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
