import { useState } from 'react';
import {
  Package,
  Crown,
  CheckCircle2,
  Smartphone,
  CreditCard,
  Sparkles,
} from 'lucide-react';
import { PACKAGES, SUBSCRIBE_PLANS } from '../data/tumbledryData';

export function PackagesScreen({
  lang,
  initialSubTab = 'buy',
  activePackages,
  activeSubscription,
  onBuyPackage,
  onActivateSubscription,
}) {
  const [tab, setTab] = useState(initialSubTab); // 'buy' | 'active' | 'subscribe'
  const [checkoutItem, setCheckoutItem] = useState(null); // { kind: 'package' | 'subscription', data }
  const [payMethod, setPayMethod] = useState('card');
  const [digitalHandle, setDigitalHandle] = useState('Abetterlovelaundry@gmail.com');

  const handlePayNow = () => {
    if (!checkoutItem) return;
    const paidLabel =
      payMethod === 'digital' ? `Digital Pay (${digitalHandle})` : 'Debit / Credit Card';
    if (checkoutItem.kind === 'package') {
      onBuyPackage(checkoutItem.data, paidLabel);
      setTab('active');
    } else {
      onActivateSubscription(checkoutItem.data, paidLabel);
    }
    setCheckoutItem(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Packages Hero Banner (wallet removed) */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 65%, #38BDF8 100%)',
          color: '#FFFFFF',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.88)', fontWeight: 600 }}>
            {lang === 'en' ? 'Member Laundry Bundles' : 'सदस्य लॉन्ड्री पैकेज'}
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 2 }}>
            {activePackages.length} {activePackages.length === 1 ? 'Active Bundle' : 'Active Bundles'}
          </div>
          <div style={{ fontSize: 11.5, color: '#E0F2FE', marginTop: 2 }}>
            {lang === 'en' ? 'Save up to 20%' : '20% तक बचत'}
          </div>
        </div>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: 'rgba(255,255,255,0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Package size={26} color="#FFFFFF" />
        </div>
      </div>

      {/* Tabs: Buy Packages | Active | Subscribe & Save */}
      <div
        role="tablist"
        aria-label="Packages and Membership Tabs"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1.2fr',
          gap: 5,
          background: '#FFFFFF',
          padding: 4,
          borderRadius: 14,
          border: '1px solid var(--td-border)',
        }}
      >
        {[
          { id: 'buy', label: lang === 'en' ? 'Packages' : 'पैकेज' },
          { id: 'active', label: `${lang === 'en' ? 'Active' : 'सक्रिय'} (${activePackages.length})` },
          { id: 'subscribe', label: 'Subscribe & Save' },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              style={{
                minHeight: 40,
                borderRadius: 10,
                border: 'none',
                background: active ? 'var(--td-lime-soft)' : 'transparent',
                color: active ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                fontWeight: active ? 800 : 600,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Buy Packages View */}
      {tab === 'buy' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                borderColor: pkg.name === 'Family Max' ? 'var(--td-lime)' : 'var(--td-border)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 17, fontWeight: 800, color: 'var(--td-text)' }}>
                    {pkg.name}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: 99,
                      background: 'var(--td-lime-soft)',
                      color: 'var(--td-lime-deep)',
                    }}
                  >
                    {pkg.savings} Savings
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: 'var(--td-amber-dark)',
                    background: 'var(--td-amber-soft)',
                    padding: '3px 8px',
                    borderRadius: 8,
                  }}
                >
                  {lang === 'hi' ? pkg.badgeHi : pkg.badge}
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 8,
                  background: 'var(--td-surface-alt)',
                  borderRadius: 12,
                  padding: '10px 8px',
                  textAlign: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: 'var(--td-text-secondary)' }}>Pay</div>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>${pkg.pay}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--td-text-secondary)' }}>Value</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-lime-dark)' }}>
                    ${pkg.get}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--td-text-secondary)' }}>Bonus</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-amber-dark)' }}>
                    +${pkg.get - pkg.pay}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() => setCheckoutItem({ kind: 'package', data: pkg })}
              >
                {lang === 'en' ? `Buy ${pkg.name} • $${pkg.pay}` : `${pkg.name} खरीदें • $${pkg.pay}`}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Active Packages Tab */}
      {tab === 'active' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activePackages.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '26px 14px' }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>No active packages yet</div>
              <p style={{ margin: '4px 0 12px', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
                Pick a laundry bundle to save up to 20% on pickups &amp; deliveries.
              </p>
              <button type="button" className="btn-primary" onClick={() => setTab('buy')}>
                Browse Packages
              </button>
            </div>
          ) : (
            activePackages.map((ap) => (
              <div key={ap.uid} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={16} color="#0284C7" />
                    <strong style={{ fontSize: 15 }}>{ap.name} Package</strong>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--td-text-secondary)', marginTop: 3 }}>
                    Service value ${ap.get} • {ap.purchasedOn}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--td-lime-dark)', fontWeight: 700, marginTop: 2 }}>
                    Active Bundle • Paid via {ap.paidVia}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    background: 'var(--td-success-soft)',
                    color: 'var(--td-success)',
                    padding: '4px 9px',
                    borderRadius: 99,
                  }}
                >
                  ACTIVE
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* Subscribe & Save Dedicated Screen */}
      {tab === 'subscribe' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #FCE7F3 0%, #FFFFFF 100%)',
              border: '1.5px solid #F472B6',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Crown size={22} color="#BE185D" style={{ flexShrink: 0 }} />
            <div>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>Subscribe &amp; Save</h2>
              <div style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                Member-only savings on every pickup
              </div>
            </div>
          </div>

          {SUBSCRIBE_PLANS.map((plan) => {
            const isCurrent = activeSubscription?.id === plan.id;
            return (
              <div
                key={plan.id}
                className="card"
                style={{
                  borderColor: isCurrent ? 'var(--td-lime-dark)' : 'var(--td-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 800 }}>
                      {lang === 'hi' ? plan.titleHi : plan.title}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--td-lime-dark)', marginTop: 2 }}>
                      {lang === 'hi' ? plan.discountHi : plan.discount}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 18, fontWeight: 800 }}>${plan.price}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--td-text-secondary)' }}>One-time</div>
                  </div>
                </div>

                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--td-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {plan.perks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                {isCurrent ? (
                  <div
                    style={{
                      minHeight: 42,
                      borderRadius: 12,
                      background: 'var(--td-lime-soft)',
                      color: 'var(--td-lime-deep)',
                      fontWeight: 800,
                      fontSize: 13,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                    }}
                  >
                    <Sparkles size={16} />
                    Active Member Pass
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn-amber"
                    onClick={() => setCheckoutItem({ kind: 'subscription', data: plan })}
                  >
                    Activate for ${plan.price}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Card / Digital Pay Checkout Modal */}
      {checkoutItem && (
        <div className="sheet-backdrop" onClick={() => setCheckoutItem(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800 }}>
              {checkoutItem.kind === 'package'
                ? `Buy ${checkoutItem.data.name}`
                : `Activate ${checkoutItem.data.title}`}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--td-text-secondary)' }}>
              Amount payable:{' '}
              <strong>
                $
                {checkoutItem.kind === 'package'
                  ? checkoutItem.data.pay
                  : checkoutItem.data.price}
              </strong>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
              {[
                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                { id: 'digital', label: 'Apple / Google Pay', icon: Smartphone },
              ].map((m) => {
                const Icon = m.icon;
                const active = payMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayMethod(m.id)}
                    style={{
                      minHeight: 46,
                      borderRadius: 12,
                      border: active ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                      background: active ? 'var(--td-lime-soft)' : '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 12.5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <Icon size={16} />
                    {m.label}
                  </button>
                );
              })}
            </div>

            {payMethod === 'digital' ? (
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 14 }}>
                Receipt Email / Handle
                <input
                  type="text"
                  value={digitalHandle}
                  onChange={(e) => setDigitalHandle(e.target.value)}
                  style={{
                    width: '100%',
                    minHeight: 44,
                    marginTop: 4,
                    borderRadius: 12,
                    border: '1.5px solid var(--td-border-strong)',
                    padding: '0 12px',
                    fontSize: 14,
                  }}
                />
              </label>
            ) : (
              <div
                style={{
                  background: 'var(--td-surface-alt)',
                  border: '1px solid var(--td-border)',
                  borderRadius: 12,
                  padding: 12,
                  fontSize: 12.5,
                  color: 'var(--td-text-secondary)',
                  marginBottom: 14,
                }}
              >
                Visa / Mastercard / Amex •••• 4821 (Saved Card)
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 8 }}>
              <button type="button" className="btn-secondary" onClick={() => setCheckoutItem(null)}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={handlePayNow}>
                Pay &amp; Activate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
