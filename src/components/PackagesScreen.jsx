import { useState } from 'react';
import {
  Crown,
  Check,
  Smartphone,
  CreditCard,
} from 'lucide-react';
import { SUBSCRIBE_PLANS } from '../data/tumbledryData';

export function PackagesScreen({
  lang,
  activeSubscription,
  onActivateSubscription,
}) {
  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const [payMethod, setPayMethod] = useState('card');
  const [digitalHandle, setDigitalHandle] = useState('Abetterlovelaundry@gmail.com');

  const handlePayNow = () => {
    if (!checkoutPlan) return;
    const paidLabel =
      payMethod === 'digital' ? `Apple / Google Pay (${digitalHandle})` : 'Debit / Credit Card';
    onActivateSubscription(checkoutPlan, paidLabel);
    setCheckoutPlan(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Clean Membership Hero */}
      <div
        style={{
          background: activeSubscription
            ? 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 65%, #38BDF8 100%)'
            : 'linear-gradient(135deg, #831843 0%, #BE185D 55%, #EC4899 100%)',
          color: '#FFFFFF',
          borderRadius: 20,
          padding: '18px 16px',
          boxShadow: activeSubscription
            ? '0 10px 24px rgba(12, 74, 110, 0.22)'
            : '0 10px 24px rgba(190, 24, 93, 0.22)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.88)' }}>
            {activeSubscription ? 'Active Member' : 'Member Only Offer'}
          </div>
          <div style={{ fontSize: 21, fontWeight: 800, marginTop: 2, lineHeight: 1.2 }}>
            {activeSubscription ? activeSubscription.title : '10% OFF Every Order'}
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', marginTop: 4 }}>
            {activeSubscription
              ? activeSubscription.discount
              : 'Wash, Ironing & Dry Clean · Saint Petersburg, FL'}
          </div>
        </div>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Crown size={24} color="#FFFFFF" />
        </div>
      </div>

      {/* Membership Plans */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {SUBSCRIBE_PLANS.map((plan, idx) => {
          const isCurrent = activeSubscription?.id === plan.id;
          const isRecommended = idx === 0;
          return (
            <div
              key={plan.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 20,
                border: isCurrent
                  ? '1.5px solid #0284C7'
                  : isRecommended
                    ? '1.5px solid rgba(236, 72, 153, 0.35)'
                    : '1px solid var(--td-border)',
                boxShadow: '0 6px 20px rgba(12, 74, 110, 0.05)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: '#0F2334' }}>
                      {lang === 'hi' ? plan.titleHi : plan.title}
                    </span>
                    {isRecommended && !isCurrent && (
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: 99,
                          background: '#FCE7F3',
                          color: '#BE185D',
                        }}
                      >
                        POPULAR
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0284C7', marginTop: 2 }}>
                    {lang === 'hi' ? plan.discountHi : plan.discount}
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#0F2334' }}>${plan.price}</div>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: '#64748B' }}>One-time</div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #EEF2F6', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {plan.perks.map((perk) => (
                  <div key={perk} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: '#334155' }}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 99,
                        background: isRecommended ? '#FCE7F3' : '#E0F2FE',
                        color: isRecommended ? '#BE185D' : '#0284C7',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              {isCurrent ? (
                <div
                  style={{
                    minHeight: 40,
                    borderRadius: 12,
                    background: '#E0F2FE',
                    color: '#0369A1',
                    fontWeight: 800,
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <Check size={15} strokeWidth={2.8} />
                  Active Membership
                </div>
              ) : (
                <button
                  type="button"
                  className={isRecommended ? 'btn-amber' : 'btn-primary'}
                  onClick={() => setCheckoutPlan(plan)}
                  style={{
                    width: '100%',
                    minHeight: 40,
                    borderRadius: 12,
                    fontSize: 13.5,
                  }}
                >
                  Join Membership · ${plan.price}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Checkout Modal */}
      {checkoutPlan && (
        <div className="sheet-backdrop" onClick={() => setCheckoutPlan(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 4px', fontSize: 17.5, fontWeight: 800 }}>
              {checkoutPlan.title}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: '#64748B' }}>
              One-time fee: <strong style={{ color: '#0F2334' }}>${checkoutPlan.price}</strong>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
              {[
                { id: 'card', label: 'Card', icon: CreditCard },
                { id: 'digital', label: 'Apple / GPay', icon: Smartphone },
              ].map((m) => {
                const Icon = m.icon;
                const active = payMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayMethod(m.id)}
                    style={{
                      minHeight: 42,
                      borderRadius: 11,
                      border: active ? '1.5px solid #0284C7' : '1px solid var(--td-border)',
                      background: active ? '#E0F2FE' : '#FFFFFF',
                      color: active ? '#0C4A6E' : '#334155',
                      fontWeight: 700,
                      fontSize: 12.5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <Icon size={15} />
                    {m.label}
                  </button>
                );
              })}
            </div>

            {payMethod === 'digital' ? (
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 14 }}>
                Receipt Email
                <input
                  type="email"
                  value={digitalHandle}
                  onChange={(e) => setDigitalHandle(e.target.value)}
                  style={{
                    width: '100%',
                    minHeight: 42,
                    marginTop: 4,
                    borderRadius: 11,
                    border: '1.5px solid var(--td-border-strong)',
                    padding: '0 12px',
                    fontSize: 13.5,
                  }}
                />
              </label>
            ) : (
              <div
                style={{
                  background: '#F6FAFD',
                  border: '1px solid var(--td-border)',
                  borderRadius: 11,
                  padding: '10px 12px',
                  fontSize: 12.5,
                  color: '#64748B',
                  marginBottom: 14,
                }}
              >
                Visa / Mastercard / Amex •••• 4821
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 8 }}>
              <button type="button" className="btn-secondary" style={{ minHeight: 40 }} onClick={() => setCheckoutPlan(null)}>
                Cancel
              </button>
              <button type="button" className="btn-primary" style={{ minHeight: 40 }} onClick={handlePayNow}>
                Pay &amp; Activate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
