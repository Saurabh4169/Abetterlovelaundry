import { useState } from 'react';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  PackageCheck,
  RefreshCw,
  Star,
  Truck,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { PICKUP_DAYS } from '../data/tumbledryData';

const STAGES = [
  { key: 'picked', en: 'Picked Up', hi: 'पिकअप हो गया' },
  { key: 'cleaning', en: 'Cleaning', hi: 'सफाई जारी' },
  { key: 'ready', en: 'Ready', hi: 'तैयार' },
  { key: 'delivered', en: 'Delivered', hi: 'डिलीवर' },
];

const FEEDBACK_TAGS = ['Fresh Fragrance', '99% Stain Removed', 'On-Time Pickup', 'Crisp Finish'];

export function OrdersScreen({
  lang,
  strings,
  orders,
  onAdvanceOrderStage,
  onRescheduleOrder,
  onCancelOrder,
  onSubmitFeedback,
}) {
  const [statusTab, setStatusTab] = useState('pending'); // 'pending' | 'completed'
  const [recordTab, setRecordTab] = useState('pickup'); // 'pickup' | 'dropoff'
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newDay, setNewDay] = useState(PICKUP_DAYS[1].label);
  const [newSlot, setNewSlot] = useState('6–8 PM');

  // Feedback draft state keyed by order id
  const [ratingDrafts, setRatingDrafts] = useState({});

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const completedOrders = orders.filter((o) => o.status === 'completed');
  const visibleOrders = (statusTab === 'pending' ? pendingOrders : completedOrders).filter(
    (o) => o.type === recordTab
  );

  const processingCount = pendingOrders.filter((o) => o.stage === 1).length;
  const readyCount = pendingOrders.filter((o) => o.stage === 2).length;
  const totalDue = pendingOrders.reduce((sum, o) => sum + (o.dueAmount || 0), 0);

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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--td-text)' }}>
          {strings.ordersTitle}
        </h1>
      </div>

      {/* Pending / Completed Tabs */}
      <div
        role="tablist"
        aria-label="Order status tabs"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 6,
          background: '#FFFFFF',
          padding: 5,
          borderRadius: 15,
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
                minHeight: 42,
                borderRadius: 11,
                border: 'none',
                background: active ? 'var(--td-lime-soft)' : 'transparent',
                color: active ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                fontWeight: active ? 800 : 600,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Pending Summary Counts: Orders, Processing, Due (₹0.00), Ready */}
      {statusTab === 'pending' && (
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 8,
            padding: '12px 10px',
            textAlign: 'center',
          }}
        >
          {[
            { label: lang === 'en' ? 'Orders' : 'ऑर्डर्स', value: pendingOrders.length },
            { label: lang === 'en' ? 'Processing' : 'प्रोसेसिंग', value: processingCount },
            { label: lang === 'en' ? 'Due' : 'बकाया', value: `$${totalDue.toFixed(2)}` },
            { label: lang === 'en' ? 'Ready' : 'तैयार', value: readyCount },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                background: 'var(--td-surface-alt)',
                borderRadius: 12,
                padding: '8px 4px',
                border: '1px solid var(--td-border)',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-text)' }}>{kpi.value}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pickups & Drop Offs Sub-Tabs */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { id: 'pickup', label: strings.pickups, icon: Truck },
          { id: 'dropoff', label: strings.dropOffs, icon: PackageCheck },
        ].map((sub) => {
          const Icon = sub.icon;
          const active = recordTab === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => setRecordTab(sub.id)}
              style={{
                flex: 1,
                minHeight: 42,
                borderRadius: 12,
                border: active ? '1.5px solid var(--td-lime-dark)' : '1px solid var(--td-border)',
                background: active ? '#FFFFFF' : 'var(--td-surface-alt)',
                color: active ? 'var(--td-lime-dark)' : 'var(--td-text-secondary)',
                fontWeight: 700,
                fontSize: 13,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <Icon size={15} />
              {sub.label}
            </button>
          );
        })}
      </div>

      {/* Orders List or "No records found" */}
      {visibleOrders.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '32px 16px' }}>
          <ClipboardList size={34} color="#5C6B57" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-text)' }}>
            {strings.noRecords}
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
            {recordTab === 'dropoff'
              ? lang === 'en'
                ? 'Walk-in store drop-offs will appear here once logged.'
                : 'स्टोर ड्रॉप-ऑफ यहाँ दिखाई देंगे।'
              : lang === 'en'
                ? 'Book a pickup from Home to see live tracking here.'
                : 'लाइव ट्रैकिंग देखने के लिए होम से पिकअप बुक करें।'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {visibleOrders.map((order) => {
            const draft = getDraft(order.id);
            return (
              <article key={order.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--td-text)' }}>
                        {order.id}
                      </span>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: 99,
                          background: order.status === 'completed' ? 'var(--td-success-soft)' : 'var(--td-amber-soft)',
                          color: order.status === 'completed' ? 'var(--td-success)' : 'var(--td-amber-dark)',
                        }}
                      >
                        {order.serviceName}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--td-text-secondary)', marginTop: 3 }}>
                      {order.storeName}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-lime-dark)' }}>
                      ${order.totalAmount}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--td-text-secondary)' }}>
                      {order.paymentMethod}
                    </div>
                  </div>
                </div>

                {/* Items & Slot */}
                <div
                  style={{
                    background: 'var(--td-surface-alt)',
                    borderRadius: 12,
                    padding: '9px 11px',
                    fontSize: 12.5,
                    color: 'var(--td-text)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div>
                    <strong>{lang === 'en' ? 'Items:' : 'कपड़े:'}</strong> {order.itemsSummary}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--td-text-secondary)' }}>
                    <CalendarClock size={14} color="#3F6212" />
                    <span>
                      {order.dateLabel}, {order.slot} • {order.deliverySpeed}
                    </span>
                  </div>
                </div>

                {/* 4-Step Order Tracker */}
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
                    {STAGES.map((st, idx) => {
                      const done = order.stage >= idx;
                      const current = order.stage === idx && order.status === 'pending';
                      return (
                        <div key={st.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 4 }}>
                          <div
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                            }}
                          >
                            <div
                              style={{
                                width: 26,
                                height: 26,
                                borderRadius: 99,
                                background: done ? 'var(--td-lime-dark)' : '#E2E8DF',
                                color: done ? '#FFFFFF' : '#5C6B57',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 11,
                                fontWeight: 800,
                                boxShadow: current ? '0 0 0 4px rgba(151, 201, 29, 0.28)' : 'none',
                              }}
                            >
                              {done ? <CheckCircle2 size={15} /> : idx + 1}
                            </div>
                          </div>
                          <span
                            style={{
                              fontSize: 10.5,
                              fontWeight: done ? 800 : 600,
                              color: done ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                              lineHeight: 1.2,
                            }}
                          >
                            {st[lang]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Actions for Pending Orders (Push Notification Simulator + Reschedule/Cancel) */}
                {order.status === 'pending' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onAdvanceOrderStage(order.id)}
                      style={{
                        width: '100%',
                        borderColor: 'var(--td-lime)',
                        background: 'var(--td-lime-soft)',
                        color: 'var(--td-lime-deep)',
                      }}
                    >
                      <BellRing size={15} />
                      {lang === 'en' ? 'Next Stage' : 'अगला चरण'}
                    </button>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setRescheduleTarget(order);
                          setNewDay(PICKUP_DAYS[1].label);
                          setNewSlot('6–8 PM');
                        }}
                      >
                        <RefreshCw size={14} />
                        {lang === 'en' ? 'Reschedule' : 'समय बदलें'}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => onCancelOrder(order.id)}
                        style={{ color: 'var(--td-danger)', borderColor: '#FECACA' }}
                      >
                        <XCircle size={14} />
                        {lang === 'en' ? 'Cancel' : 'रद्द करें'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Post-Delivery Rating & Feedback (Improvement #15) */}
                {order.status === 'completed' && (
                  <div
                    style={{
                      borderTop: '1px dashed var(--td-border)',
                      paddingTop: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    {order.rating > 0 ? (
                      <div
                        style={{
                          background: 'var(--td-lime-soft)',
                          borderRadius: 12,
                          padding: '10px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--td-lime-deep)' }}>
                            {lang === 'en' ? 'Thanks for your rating!' : 'आपकी रेटिंग के लिए धन्यवाद!'}
                          </div>
                          {order.feedback && (
                            <div style={{ fontSize: 12, color: 'var(--td-text-secondary)', marginTop: 2 }}>
                              “{order.feedback}”
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={15}
                              fill={s <= order.rating ? '#FBB016' : 'none'}
                              color={s <= order.rating ? '#FBB016' : '#CBD5E1'}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: 12.5, fontWeight: 800 }}>
                            {lang === 'en' ? 'Rate your experience' : 'अपना अनुभव रेट करें'}
                          </span>
                          <div style={{ display: 'flex', gap: 4 }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                aria-label={`Rate ${star} stars`}
                                onClick={() => setDraft(order.id, { rating: star })}
                                style={{
                                  width: 34,
                                  height: 34,
                                  border: 'none',
                                  background: 'transparent',
                                  cursor: 'pointer',
                                  padding: 0,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <Star
                                  size={22}
                                  fill={star <= draft.rating ? '#FBB016' : 'none'}
                                  color={star <= draft.rating ? '#FBB016' : '#94A3B8'}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        {draft.rating > 0 && (
                          <>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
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
                                      setDraft(order.id, { tags: next });
                                    }}
                                    style={{
                                      minHeight: 32,
                                      padding: '4px 10px',
                                      borderRadius: 99,
                                      border: picked ? '1.5px solid var(--td-lime-dark)' : '1px solid var(--td-border)',
                                      background: picked ? 'var(--td-lime-soft)' : '#FFFFFF',
                                      color: picked ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                                      fontSize: 11.5,
                                      fontWeight: 700,
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {tag}
                                  </button>
                                );
                              })}
                            </div>
                            <input
                              type="text"
                              value={draft.comment}
                              onChange={(e) => setDraft(order.id, { comment: e.target.value })}
                              placeholder={lang === 'en' ? 'Add a quick note (optional)...' : 'टिप्पणी लिखें (वैकल्पिक)...'}
                              style={{
                                minHeight: 40,
                                padding: '0 12px',
                                borderRadius: 10,
                                border: '1px solid var(--td-border-strong)',
                                fontSize: 13,
                              }}
                            />
                            <button
                              type="button"
                              className="btn-primary"
                              onClick={() => onSubmitFeedback(order.id, draft.rating, draft.comment, draft.tags)}
                            >
                              <Sparkles size={15} />
                              {lang === 'en' ? 'Submit Feedback' : 'फ़ीडबैक भेजें'}
                            </button>
                          </>
                        )}
                      </>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Reschedule Sheet (Improvement #9) */}
      {rescheduleTarget && (
        <div className="sheet-backdrop" onClick={() => setRescheduleTarget(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>
              Reschedule Pickup ({rescheduleTarget.id})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <label style={{ fontSize: 12.5, fontWeight: 700 }}>
                Select New Date
                <select
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  style={{
                    width: '100%',
                    minHeight: 44,
                    marginTop: 4,
                    borderRadius: 12,
                    border: '1.5px solid var(--td-border-strong)',
                    padding: '0 10px',
                    fontSize: 14,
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
                {['4–6 PM', '6–8 PM'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setNewSlot(slot)}
                    style={{
                      minHeight: 44,
                      borderRadius: 12,
                      border: newSlot === slot ? '2px solid var(--td-lime-dark)' : '1px solid var(--td-border)',
                      background: newSlot === slot ? 'var(--td-lime-soft)' : '#FFFFFF',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 6 }}>
                <button type="button" className="btn-secondary" onClick={() => setRescheduleTarget(null)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn-primary"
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
