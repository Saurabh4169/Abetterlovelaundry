import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

const ENQUIRY_STEPS = [
  { key: 'submitted', en: 'Submitted', hi: 'सबमिट' },
  { key: 'assigned', en: 'Team Assigned', hi: 'टीम असाइन' },
  { key: 'resolved', en: 'Resolved', hi: 'समाधान' },
];

export function TrackEnquiryScreen({
  lang,
  enquiries,
  onBack,
  onAdvanceEnquiry,
  onOpenLiveChat,
  onSubmitEnquiry,
  onShowToast,
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'resolved'
  const [search, setSearch] = useState('');
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState('Bulk / Corporate Laundry');
  const [enquiryCity, setEnquiryCity] = useState('Saint Petersburg, FL');
  const [enquiryNotes, setEnquiryNotes] = useState('');

  const activeCount = enquiries.filter((e) => e.statusIndex < 2).length;
  const resolvedCount = enquiries.filter((e) => e.statusIndex >= 2).length;

  const filtered = enquiries.filter((enq) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && enq.statusIndex < 2) ||
      (filter === 'resolved' && enq.statusIndex >= 2);
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      enq.id.toLowerCase().includes(q) ||
      enq.category.toLowerCase().includes(q) ||
      enq.city.toLowerCase().includes(q) ||
      enq.notes.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!enquiryNotes.trim()) {
      onShowToast('Please enter your enquiry details.');
      return;
    }
    onSubmitEnquiry({
      category: enquiryType,
      city: enquiryCity,
      notes: enquiryNotes.trim(),
    });
    setEnquiryNotes('');
    setNewModalOpen(false);
  };

  return (
    <div
      className="profile-enter"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 13,
      }}
    >
      {/* Ambient gradient glow orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-6px -8px auto',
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
            width: 150,
            height: 150,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(151, 201, 29, 0.25) 0%, transparent 70%)',
            filter: 'blur(18px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: -30,
            width: 130,
            height: 130,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(251, 176, 22, 0.2) 0%, transparent 70%)',
            filter: 'blur(18px)',
          }}
        />
      </div>

      {/* Glass Header */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(238, 248, 214, 0.78) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(151, 201, 29, 0.28)',
          borderRadius: 22,
          padding: '13px 14px',
          boxShadow: '0 10px 26px rgba(34, 54, 14, 0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Profile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              color: 'var(--td-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ margin: 0, fontSize: 17.5, fontWeight: 800, color: 'var(--td-text)' }}>
              {lang === 'hi' ? 'पूछताछ ट्रैक करें' : 'Track Enquiry'}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setNewModalOpen(true)}
          style={{
            minHeight: 38,
            padding: '0 12px',
            borderRadius: 12,
            border: 'none',
            background: 'linear-gradient(135deg, #97C91D 0%, #63960D 100%)',
            color: '#FFFFFF',
            fontSize: 12.5,
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            cursor: 'pointer',
            boxShadow: '0 6px 14px rgba(99, 150, 13, 0.25)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <Plus size={15} />
          <span>New</span>
        </button>
      </div>

      {/* Filter Pills + Frosted Search */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          role="tablist"
          aria-label="Filter enquiries"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 6,
            padding: 4,
            borderRadius: 15,
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--td-border)',
          }}
        >
          {[
            { id: 'all', label: `All (${enquiries.length})` },
            { id: 'active', label: `Active (${activeCount})` },
            { id: 'resolved', label: `Resolved (${resolvedCount})` },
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
                  minHeight: 38,
                  borderRadius: 11,
                  border: 'none',
                  background: active
                    ? 'linear-gradient(135deg, #EEF8D6 0%, #DCF3AA 100%)'
                    : 'transparent',
                  color: active ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                  fontWeight: active ? 800 : 600,
                  fontSize: 12.5,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            color="#5C6B57"
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Ref ID (e.g., ENQ-4821) or topic..."
            aria-label="Search enquiry by reference ID"
            style={{
              width: '100%',
              minHeight: 44,
              padding: '0 14px 0 38px',
              borderRadius: 14,
              border: '1px solid rgba(203, 213, 185, 0.9)',
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(12px)',
              fontSize: 13,
              color: 'var(--td-text)',
              boxShadow: '0 4px 12px rgba(24, 33, 20, 0.04)',
            }}
          />
        </div>
      </div>

      {/* Enquiry Cards */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 ? (
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(12px)',
              borderRadius: 22,
              border: '1px solid var(--td-border)',
              padding: '30px 18px',
              textAlign: 'center',
            }}
          >
            <Sparkles size={28} color="#75A812" style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-text)' }}>
              No matching enquiries
            </div>
            <p style={{ margin: '4px 0 14px', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
              Try clearing your search or submit a new enquiry for instant assistance.
            </p>
            <button type="button" className="btn-primary" onClick={() => setNewModalOpen(true)}>
              <Plus size={16} />
              Submit New Enquiry
            </button>
          </div>
        ) : (
          filtered.map((enq) => {
            const isResolved = enq.statusIndex >= 2;
            const progressPct = enq.statusIndex === 0 ? '0%' : enq.statusIndex === 1 ? '50%' : '100%';

            return (
              <article
                key={enq.id}
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(247, 251, 238, 0.88) 100%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: isResolved
                    ? '1px solid rgba(134, 239, 172, 0.7)'
                    : '1px solid rgba(251, 176, 22, 0.42)',
                  borderRadius: 22,
                  padding: '15px',
                  boxShadow: '0 10px 26px rgba(24, 33, 20, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {/* Header Row: Ref Pill + Status Pill + Time */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: '0.2px',
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: '#182114',
                        color: '#FFFFFF',
                      }}
                    >
                      {enq.id}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 11,
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: isResolved ? '#DCFCE7' : '#FEF3C7',
                        color: isResolved ? '#15803D' : '#92400E',
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 99,
                          background: isResolved ? '#16A34A' : '#F59E0B',
                        }}
                      />
                      {ENQUIRY_STEPS[enq.statusIndex][lang === 'hi' ? 'hi' : 'en']}
                    </span>
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#64748B',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={12} />
                    {enq.createdAt}
                  </span>
                </div>

                {/* Category & Location */}
                <div>
                  <h2 style={{ margin: 0, fontSize: 14.5, fontWeight: 800, color: 'var(--td-text)' }}>
                    {enq.category}
                  </h2>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--td-lime-dark)',
                      marginTop: 3,
                    }}
                  >
                    <MapPin size={13} />
                    <span>{enq.city}</span>
                  </div>
                </div>

                {/* Notes Box */}
                <p
                  style={{
                    margin: 0,
                    padding: '10px 12px',
                    borderRadius: 13,
                    background: 'rgba(255, 255, 255, 0.85)',
                    border: '1px solid var(--td-border)',
                    fontSize: 12.5,
                    lineHeight: 1.45,
                    color: 'var(--td-text-secondary)',
                  }}
                >
                  {enq.notes}
                </p>

                {/* Connected 3-Step Horizontal Progress Stepper */}
                <div style={{ position: 'relative', padding: '4px 0 2px' }}>
                  {/* Connecting Track Line */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 16,
                      left: '16.5%',
                      right: '16.5%',
                      height: 3,
                      borderRadius: 99,
                      background: '#E2E8DF',
                      zIndex: 0,
                    }}
                  >
                    <div
                      style={{
                        width: progressPct,
                        height: '100%',
                        borderRadius: 99,
                        background: 'linear-gradient(90deg, #97C91D 0%, #3F6212 100%)',
                        transition: 'width 0.25s ease',
                      }}
                    />
                  </div>

                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 4,
                    }}
                  >
                    {ENQUIRY_STEPS.map((st, idx) => {
                      const done = enq.statusIndex >= idx;
                      const isCurrent = enq.statusIndex === idx && !isResolved;
                      return (
                        <div
                          key={st.key}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 5,
                            textAlign: 'center',
                          }}
                        >
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: 99,
                              background: done
                                ? 'linear-gradient(135deg, #75A812 0%, #3F6212 100%)'
                                : '#FFFFFF',
                              border: done ? 'none' : '2px solid #CBD5B9',
                              color: done ? '#FFFFFF' : '#64748B',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 11,
                              fontWeight: 800,
                              boxShadow: isCurrent
                                ? '0 0 0 4px rgba(151, 201, 29, 0.28)'
                                : 'none',
                            }}
                          >
                            {done ? <CheckCircle2 size={14} /> : idx + 1}
                          </div>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: done ? 800 : 600,
                              color: done ? 'var(--td-lime-deep)' : '#64748B',
                            }}
                          >
                            {st[lang === 'hi' ? 'hi' : 'en']}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer Desk + Single-Line Pill Actions */}
                <div
                  style={{
                    paddingTop: 10,
                    borderTop: '1px dashed rgba(151, 201, 29, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11.5,
                      color: 'var(--td-text-secondary)',
                      minWidth: 0,
                    }}
                  >
                    <Headphones size={13} color="#3F6212" />
                    <span style={{ fontWeight: 700, color: 'var(--td-text)' }}>{enq.assignedTo}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
                    {!isResolved && (
                      <button
                        type="button"
                        onClick={() => onAdvanceEnquiry(enq.id)}
                        style={{
                          minHeight: 34,
                          padding: '0 11px',
                          borderRadius: 10,
                          border: '1px solid rgba(151, 201, 29, 0.5)',
                          background: 'var(--td-lime-soft)',
                          color: 'var(--td-lime-deep)',
                          fontSize: 11.5,
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          whiteSpace: 'nowrap',
                          cursor: 'pointer',
                        }}
                      >
                        <RefreshCw size={12} />
                        <span>Refresh</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onOpenLiveChat}
                      style={{
                        minHeight: 34,
                        padding: '0 11px',
                        borderRadius: 10,
                        border: 'none',
                        background: 'linear-gradient(135deg, #2D4A09 0%, #4D7C0F 100%)',
                        color: '#FFFFFF',
                        fontSize: 11.5,
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                      }}
                    >
                      <MessageCircle size={12} />
                      <span>Live Chat</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Submit New Enquiry Sheet */}
      {newModalOpen && (
        <div className="sheet-backdrop" onClick={() => setNewModalOpen(false)}>
          <form
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreate}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>New Enquiry</h2>
              <button
                type="button"
                aria-label="Close New Enquiry"
                onClick={() => setNewModalOpen(false)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: '1px solid var(--td-border)',
                  background: '#FFFFFF',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Enquiry Category
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 44,
                  marginTop: 4,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                <option value="Bulk / Corporate Laundry">Bulk / Commercial Laundry</option>
                <option value="Barbershop / Salon Linen Laundry">Barbershop / Salon Linen Laundry</option>
                <option value="Curtain, Bedding & Comforters">Curtain, Bedding &amp; Comforters</option>
                <option value="Pickup & Delivery Enquiry">Pickup &amp; Delivery Enquiry</option>
              </select>
            </label>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              City / Locality
              <input
                type="text"
                required
                value={enquiryCity}
                onChange={(e) => setEnquiryCity(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 44,
                  marginTop: 4,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontSize: 13.5,
                }}
              />
            </label>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Details
              <textarea
                rows={3}
                value={enquiryNotes}
                onChange={(e) => setEnquiryNotes(e.target.value)}
                placeholder="Share garment count, pickup frequency, or service questions..."
                style={{
                  width: '100%',
                  marginTop: 4,
                  padding: 11,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  fontSize: 13.5,
                }}
              />
            </label>

            <button type="submit" className="btn-primary">
              Submit &amp; Track Enquiry
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
