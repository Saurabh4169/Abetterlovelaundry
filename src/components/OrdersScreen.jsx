import { useState } from 'react';
import {
  Check,
  ChevronRight,
  ClipboardList,
  Download,
  RefreshCw,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { PICKUP_DAYS } from '../data/tumbledryData';

const STAGES = [
  { key: 'picked', en: 'Picked Up', hi: 'पिकअप' },
  { key: 'cleaning', en: 'Cleaning', hi: 'सफाई' },
  { key: 'ready', en: 'Ready', hi: 'तैयार' },
  { key: 'delivered', en: 'Delivered', hi: 'डिलीवर' },
];

const FEEDBACK_TAGS = ['Fresh Scent', 'Spotless', 'On-Time', 'Crisp Fold'];

const fmt = (n) => {
  const num = Number(n || 0);
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
};

function triggerReceiptDownload(order) {
  const receiptHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Receipt - ${order.id} | Abetterlovelaundry</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F2F8FC; color: #0F2334; margin: 0; padding: 32px 16px; }
    .card { max-width: 440px; margin: 0 auto; background: #fff; border-radius: 18px; border: 1px solid #D9E8F3; padding: 28px; box-shadow: 0 10px 28px rgba(12,74,110,0.08); }
    .brand { font-size: 20px; font-weight: 800; color: #0C4A6E; margin: 0; }
    .brand span { color: #0EA5E9; }
    .brand em { color: #EC4899; font-style: normal; }
    .sub { font-size: 11px; letter-spacing: 1.2px; color: #64748B; text-transform: uppercase; margin: 4px 0 18px; }
    .row { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; font-size: 13.5px; border-bottom: 1px solid #EEF2F6; }
    .row strong { text-align: right; }
    .total { display: flex; justify-content: space-between; font-size: 18px; font-weight: 800; color: #0284C7; padding-top: 14px; margin-top: 6px; }
    .badge { display: inline-block; background: #E0F2FE; color: #0369A1; padding: 3px 10px; border-radius: 99px; font-size: 11px; font-weight: 700; margin-bottom: 12px; }
    .footer { text-align: center; font-size: 11.5px; color: #64748B; margin-top: 22px; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="card">
    <h1 class="brand">Abetter<span>love</span><em>laundry</em></h1>
    <div class="sub">Wash &amp; Ironing • Saint Petersburg, FL</div>
    <div class="badge">PAID • COMPLETED</div>
    <div class="row"><span>Order ID</span><strong>#${order.id}</strong></div>
    <div class="row"><span>Services</span><strong>${order.serviceName}</strong></div>
    <div class="row"><span>Items</span><strong>${order.itemsSummary}</strong></div>
    <div class="row"><span>Pickup</span><strong>${order.dateLabel} • ${order.slot}</strong></div>
    <div class="row"><span>Delivery</span><strong>${order.deliverySpeed || 'Standard'}</strong></div>
    <div class="row"><span>Address</span><strong>${order.addressLabel || 'Saint Petersburg, FL'}</strong></div>
    <div class="row"><span>Payment</span><strong>${order.paymentMethod || 'Card'}</strong></div>
    <div class="total"><span>Total Paid</span><span>${fmt(order.totalAmount)}</span></div>
    <div class="footer">
      Thank you for choosing A Better Love Laundry!<br/>
      +1 727-601-2317 • Abetterlovelaundry@gmail.com
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([receiptHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Abetterlovelaundry-Receipt-${order.id}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function OrdersScreen({
  lang,
  strings,
  orders,
  onRescheduleOrder,
  onCancelOrder,
  onSubmitFeedback,
}) {
  const [statusTab, setStatusTab] = useState('pending');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newDay, setNewDay] = useState(PICKUP_DAYS[1].label);
  const [newSlot, setNewSlot] = useState('4–6 PM');
  const [ratingDrafts, setRatingDrafts] = useState({});

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const completedOrders = orders.filter((o) => o.status === 'completed');
  const visibleOrders = statusTab === 'pending' ? pendingOrders : completedOrders;
  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  const getDraft = (orderId) =>
    ratingDrafts[orderId] || { rating: 0, tags: [], comment: '' };

  const setDraft = (orderId, patch) => {
    setRatingDrafts((prev) => ({
      ...prev,
      [orderId]: { ...getDraft(orderId), ...patch },
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Clean Slim Tabs */}
      <div
        role="tablist"
        aria-label="Order status tabs"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 3,
          background: '#FFFFFF',
          padding: 3,
          borderRadius: 11,
          border: '1px solid var(--td-border)',
        }}
      >
        {[
          { id: 'pending', label: `${strings.pending} (${pendingOrders.length})` },
          { id: 'completed', label: `${strings.completed} (${completedOrders.length})` },
        ].map((tab) => {
          const active = statusTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusTab(tab.id)}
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

      {/* Ultra-Clean Minimal Orders List */}
      {visibleOrders.length === 0 ? (
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 18,
            border: '1px solid var(--td-border)',
            textAlign: 'center',
            padding: '38px 18px',
          }}
        >
          <ClipboardList size={28} color="#94A3B8" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F2334' }}>
            {strings.noRecords}
          </div>
        </div>
      ) : (
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 18,
            border: '1px solid var(--td-border)',
            boxShadow: '0 4px 16px rgba(12, 74, 110, 0.05)',
            overflow: 'hidden',
          }}
        >
          {visibleOrders.map((order, idx) => {
            const isCompleted = order.status === 'completed';
            const progressPct = Math.min(100, Math.round(((order.stage + 1) / 4) * 100));
            const stageLabel = isCompleted
              ? 'Delivered'
              : STAGES[order.stage]?.[lang] || STAGES[0][lang];

            return (
              <div
                key={order.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedOrderId(order.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedOrderId(order.id);
                  }
                }}
                style={{
                  borderBottom: idx < visibleOrders.length - 1 ? '1px solid #EEF2F6' : 'none',
                  padding: '13px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      minWidth: 0,
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 14.5,
                        fontWeight: 800,
                        color: '#0F2334',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {order.serviceName}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11,
                          fontWeight: 700,
                          color: isCompleted ? '#0284C7' : '#BE185D',
                        }}
                      >
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: 99,
                            background: isCompleted ? '#0284C7' : '#EC4899',
                          }}
                        />
                        {stageLabel}
                      </span>
                      <span style={{ fontSize: 11.5, fontWeight: 500, color: '#64748B' }}>
                        {order.dateLabel} · {order.slot}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
                    <span style={{ fontSize: 15.5, fontWeight: 800, color: '#0F2334' }}>
                      {fmt(order.totalAmount)}
                    </span>

                    {isCompleted && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerReceiptDownload(order);
                        }}
                        aria-label="Download receipt"
                        title="Download Receipt"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          border: 'none',
                          background: '#E0F2FE',
                          color: '#0284C7',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <Download size={14} />
                      </button>
                    )}

                    <ChevronRight size={17} color="#94A3B8" />
                  </div>
                </div>

                {/* Connected 4-Step Progress Stepper (matching detail sheet) */}
                {!isCompleted && (
                  <div style={{ position: 'relative', padding: '4px 0 2px' }}>
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: 14,
                        left: '12.5%',
                        right: '12.5%',
                        height: 3,
                        borderRadius: 99,
                        background: '#E2E8F0',
                        zIndex: 0,
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(100, Math.round((order.stage / 3) * 100))}%`,
                          height: '100%',
                          borderRadius: 99,
                          background: 'linear-gradient(90deg, #38BDF8 0%, #0284C7 100%)',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>

                    <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                      {STAGES.map((st, sIdx) => {
                        const done = order.stage >= sIdx;
                        const current = order.stage === sIdx;
                        return (
                          <div key={st.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                            <div
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 99,
                                background: done ? '#0284C7' : '#FFFFFF',
                                border: done ? '2px solid #0284C7' : '2px solid #CBD5E1',
                                color: done ? '#FFFFFF' : '#94A3B8',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 10,
                                fontWeight: 800,
                                boxShadow: current ? '0 0 0 4px rgba(56, 189, 248, 0.25)' : 'none',
                              }}
                            >
                              {done ? <Check size={12} strokeWidth={3} /> : sIdx + 1}
                            </div>
                            <span style={{ fontSize: 10, fontWeight: done ? 700 : 500, color: done ? '#0F2334' : '#94A3B8' }}>
                              {st[lang]}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Clean Order Details Bottom Sheet */}
      {selectedOrder && (() => {
        const isCompleted = selectedOrder.status === 'completed';
        const progressPct = Math.min(100, Math.round((selectedOrder.stage / 3) * 100));
        const draft = getDraft(selectedOrder.id);

        return (
          <div className="sheet-backdrop" onClick={() => setSelectedOrderId(null)}>
            <div
              className="sheet-panel"
              onClick={(e) => e.stopPropagation()}
              style={{ display: 'flex', flexDirection: 'column', gap: 15 }}
            >
              {/* Sheet Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 17.5, fontWeight: 800, color: '#0F2334' }}>
                    Order #{selectedOrder.id}
                  </h2>
                  <span style={{ fontSize: 12, fontWeight: 600, color: isCompleted ? '#0284C7' : '#BE185D' }}>
                    {isCompleted ? 'Completed' : STAGES[selectedOrder.stage]?.[lang]}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setSelectedOrderId(null)}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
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

              {/* 4-Step Progress Rail (Pending) */}
              {!isCompleted && (
                <div style={{ position: 'relative', padding: '4px 0 2px' }}>
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 14,
                      left: '12.5%',
                      right: '12.5%',
                      height: 3,
                      borderRadius: 99,
                      background: '#E2E8F0',
                      zIndex: 0,
                    }}
                  >
                    <div
                      style={{
                        width: `${progressPct}%`,
                        height: '100%',
                        borderRadius: 99,
                        background: 'linear-gradient(90deg, #38BDF8 0%, #0284C7 100%)',
                      }}
                    />
                  </div>
                  <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                    {STAGES.map((st, idx) => {
                      const done = selectedOrder.stage >= idx;
                      const current = selectedOrder.stage === idx;
                      return (
                        <div key={st.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: 99,
                              background: done ? '#0284C7' : '#FFFFFF',
                              border: done ? '2px solid #0284C7' : '2px solid #CBD5E1',
                              color: done ? '#FFFFFF' : '#94A3B8',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 10,
                              fontWeight: 800,
                              boxShadow: current ? '0 0 0 4px rgba(56, 189, 248, 0.25)' : 'none',
                            }}
                          >
                            {done ? <Check size={12} strokeWidth={3} /> : idx + 1}
                          </div>
                          <span style={{ fontSize: 10, fontWeight: done ? 700 : 500, color: done ? '#0F2334' : '#94A3B8' }}>
                            {st[lang]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Order Summary Details */}
              <div style={{ background: '#F6FAFD', borderRadius: 14, padding: '12px 13px', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5 }}>
                {[
                  ['Services', selectedOrder.serviceName],
                  ['Items', selectedOrder.itemsSummary],
                  ['Pickup', `${selectedOrder.dateLabel} · ${selectedOrder.slot}`],
                  ['Delivery', selectedOrder.deliverySpeed || 'Standard'],
                  ['Payment', selectedOrder.paymentMethod || 'Card'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <span style={{ color: '#64748B', flexShrink: 0 }}>{k}</span>
                    <strong style={{ color: '#0F2334', textAlign: 'right', lineHeight: 1.35 }}>{v}</strong>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px dashed #CBDCEB', fontSize: 15.5, fontWeight: 800 }}>
                  <span>Total</span>
                  <span style={{ color: '#0284C7' }}>{fmt(selectedOrder.totalAmount)}</span>
                </div>
              </div>

              {/* Actions */}
              {!isCompleted ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => {
                      setRescheduleTarget(selectedOrder);
                      setNewDay(PICKUP_DAYS[1].label);
                      setNewSlot('4–6 PM');
                      setSelectedOrderId(null);
                    }}
                    style={{
                      minHeight: 40,
                      borderRadius: 11,
                      border: 'none',
                      background: '#E0F2FE',
                      color: '#0369A1',
                      fontSize: 13,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <RefreshCw size={14} /> Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onCancelOrder(selectedOrder.id);
                      setSelectedOrderId(null);
                    }}
                    style={{
                      minHeight: 40,
                      borderRadius: 11,
                      border: '1px solid #FECACA',
                      background: '#FFFFFF',
                      color: '#DC2626',
                      fontSize: 13,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <XCircle size={14} /> Cancel
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ width: '100%', minHeight: 42, borderRadius: 12 }}
                    onClick={() => triggerReceiptDownload(selectedOrder)}
                  >
                    <Download size={16} /> Download Receipt
                  </button>

                  {selectedOrder.rating > 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#0369A1' }}>Your Rating</span>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={15}
                            fill={s <= selectedOrder.rating ? '#EC4899' : 'none'}
                            color={s <= selectedOrder.rating ? '#EC4899' : '#CBD5E1'}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: '#334155' }}>Rate experience</span>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setDraft(selectedOrder.id, { rating: star })}
                              style={{ width: 28, height: 28, border: 'none', background: 'transparent', cursor: 'pointer', padding: 0 }}
                            >
                              <Star
                                size={19}
                                fill={star <= draft.rating ? '#EC4899' : 'none'}
                                color={star <= draft.rating ? '#EC4899' : '#94A3B8'}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      {draft.rating > 0 && (
                        <>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                            {FEEDBACK_TAGS.map((tag) => {
                              const picked = draft.tags.includes(tag);
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  onClick={() => {
                                    const next = picked
                                      ? draft.tags.filter((t) => t !== tag)
                                      : [...draft.tags, tag];
                                    setDraft(selectedOrder.id, { tags: next });
                                  }}
                                  style={{
                                    minHeight: 28,
                                    padding: '2px 9px',
                                    borderRadius: 99,
                                    border: picked ? '1.5px solid #0284C7' : '1px solid var(--td-border)',
                                    background: picked ? '#E0F2FE' : '#FFFFFF',
                                    color: picked ? '#0C4A6E' : '#64748B',
                                    fontSize: 11,
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                  }}
                                >
                                  {tag}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ minHeight: 38, borderRadius: 11 }}
                            onClick={() => onSubmitFeedback(selectedOrder.id, draft.rating, draft.comment, draft.tags)}
                          >
                            Submit Rating
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Reschedule Sheet */}
      {rescheduleTarget && (
        <div className="sheet-backdrop" onClick={() => setRescheduleTarget(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 800 }}>
              Reschedule #{rescheduleTarget.id}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <label style={{ fontSize: 12, fontWeight: 700 }}>
                New Date
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  style={{
                    width: '100%',
                    minHeight: 42,
                    marginTop: 4,
                    borderRadius: 12,
                    border: '1.5px solid var(--td-border-strong)',
                    padding: '0 10px',
                    fontSize: 13.5,
                    fontWeight: 700,
                  }}
                >
                  {PICKUP_DAYS.filter((d) => !d.disabled && d.slots.length > 0).map((d) => (
                    <option key={d.id} value={d.label}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {['9–11 AM', '4–6 PM'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setNewSlot(slot)}
                    style={{
                      minHeight: 40,
                      borderRadius: 11,
                      border: newSlot === slot ? '2px solid #0284C7' : '1px solid var(--td-border)',
                      background: newSlot === slot ? '#E0F2FE' : '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
                <button type="button" className="btn-secondary" style={{ minHeight: 40 }} onClick={() => setRescheduleTarget(null)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ minHeight: 40 }}
                  onClick={() => {
                    onRescheduleOrder(rescheduleTarget.id, newDay, newSlot);
                    setRescheduleTarget(null);
                  }}
                >
                  Save Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
