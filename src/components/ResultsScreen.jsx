import { useState } from 'react';
import { ArrowRight, Clock, LayoutGrid, List } from 'lucide-react';

const RESULTS = [
  {
    id: 'res-shirt',
    category: 'stain',
    serviceId: 'dry-clean',
    title: 'Shirt Stain Removal',
    serviceLabel: 'Dry Clean',
    image: '/ba-shirt.jpg',
    alt: 'Before and after white shirt coffee stain removal',
    badgeColor: '#0284C7',
    badgeBg: '#E0F2FE',
    turnaround: '48 hrs',
    priceHint: 'From $6',
    summary: 'Coffee spill & collar grime lifted gently with a crisp press.',
  },
  {
    id: 'res-shoes',
    category: 'shoe',
    serviceId: 'shoe-cleaning',
    title: 'Sneaker Restoration',
    serviceLabel: 'Shoe Care',
    image: '/ba-shoes.jpg',
    alt: 'Before and after white sneaker restoration',
    badgeColor: '#BE185D',
    badgeBg: '#FCE7F3',
    turnaround: '72 hrs',
    priceHint: 'From $18',
    summary: 'Mud, scuffs & yellowed soles deep-cleaned to fresh white.',
  },
];

export function ResultsScreen({ initialFilter = 'all', onBookService }) {
  const [filter, setFilter] = useState(initialFilter);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  const visible =
    filter === 'all'
      ? RESULTS
      : RESULTS.filter((r) => r.category === filter);

  const isGrid = viewMode === 'grid';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Filter Pills + Grid/List Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          role="tablist"
          aria-label="Filter results"
          style={{
            flex: 1,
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
            { id: 'stain', label: 'Stain' },
            { id: 'shoe', label: 'Shoes' },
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
                  minHeight: 30,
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

        {/* View Toggle: Grid / List */}
        <div
          style={{
            display: 'inline-flex',
            background: '#FFFFFF',
            padding: 3,
            borderRadius: 11,
            border: '1px solid var(--td-border)',
            gap: 2,
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              border: 'none',
              background: isGrid ? '#0284C7' : 'transparent',
              color: isGrid ? '#FFFFFF' : '#64748B',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="List view"
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              border: 'none',
              background: !isGrid ? '#0284C7' : 'transparent',
              color: !isGrid ? '#FFFFFF' : '#64748B',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Results Cards (both fit comfortably on one screen without scrolling) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isGrid ? '1fr 1fr' : '1fr',
          gap: 10,
        }}
      >
        {visible.map((item) => (
          <article
            key={item.id}
            style={{
              background: '#FFFFFF',
              borderRadius: 18,
              border: '1px solid #E2ECF5',
              boxShadow: '0 4px 16px rgba(12, 74, 110, 0.05)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Before / After Image */}
            <div style={{ position: 'relative', width: '100%', height: isGrid ? 120 : 138, background: '#EEF5FA' }}>
              <img
                src={item.image}
                alt={item.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  width: 1.5,
                  background: 'rgba(255, 255, 255, 0.95)',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: 7,
                  left: 7,
                  fontSize: isGrid ? 8 : 9,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: 'rgba(12, 42, 66, 0.8)',
                  color: '#FFFFFF',
                }}
              >
                BEFORE
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 7,
                  right: 7,
                  fontSize: isGrid ? 8 : 9,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: item.badgeColor,
                  color: '#FFFFFF',
                }}
              >
                AFTER
              </span>
            </div>

            {/* Card Body */}
            <div style={{ padding: isGrid ? '9px 9px 10px' : '10px 12px 11px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                <div style={{ minWidth: 0 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 9.5,
                      fontWeight: 700,
                      padding: '1px 7px',
                      borderRadius: 99,
                      background: item.badgeBg,
                      color: item.badgeColor,
                      marginBottom: 3,
                    }}
                  >
                    {item.serviceLabel}
                  </span>
                  <h2 style={{ margin: 0, fontSize: isGrid ? 12.5 : 14.5, fontWeight: 800, color: '#0F2334', lineHeight: 1.2 }}>
                    {item.title}
                  </h2>
                </div>

                {!isGrid && (
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0F2334' }}>
                      {item.priceHint}
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, color: '#64748B', fontWeight: 600 }}>
                      <Clock size={10} />
                      {item.turnaround}
                    </div>
                  </div>
                )}
              </div>

              {isGrid ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, fontWeight: 700, color: '#475569' }}>
                  <span>{item.priceHint}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: '#64748B', fontWeight: 600 }}>
                    <Clock size={10} />
                    {item.turnaround}
                  </span>
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: 11.5, lineHeight: 1.35, color: '#475569' }}>
                  {item.summary}
                </p>
              )}

              <button
                type="button"
                onClick={() => onBookService(item.serviceId)}
                style={{
                  width: '100%',
                  minHeight: isGrid ? 30 : 34,
                  borderRadius: 10,
                  border: 'none',
                  marginTop: 'auto',
                  background: item.category === 'shoe'
                    ? 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)'
                    : 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                  color: '#FFFFFF',
                  fontSize: isGrid ? 11.5 : 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                <span>{isGrid ? 'Book' : `Select ${item.serviceLabel} Items`}</span>
                <ArrowRight size={isGrid ? 12 : 14} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
