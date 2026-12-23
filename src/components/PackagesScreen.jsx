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
          gap: 3,
          background: '#FFFFFF',
          padding: 3,
          borderRadius: 11,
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
                minHeight: 32,
                borderRadius: 8,
                border: 'none',
                background: active ? 'var(--td-lime-soft)' : 'transparent',
                color: active ? 'var(--td-lime-deep)' : 'var(--td-text-secondary)',
                fontWeight: active ? 800 : 600,
                fontSize: 11.5,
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
                style={{
                  minHeight: 38,
                  padding: '6px 14px',
                  fontSize: 13,
                  borderRadius: 11,
                }}
              >
                {lang === 'en' ? `Buy ${pkg.name} • $${pkg.pay}` : `${pkg.name} खरीदें • $${pkg.pay}`}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Active Packages Tab — Premium Card Design */}
      {tab === 'active' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {activePackages.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '28px 16px' }}>
              <Package size={32} color="#0EA5E9" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 15, fontWeight: 800 }}>No active packages yet</div>
              <p style={{ margin: '4px 0 14px', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
                Pick a laundry bundle to save up to 20%.
              </p>
              <button type="button" className="btn-primary" onClick={() => setTab('buy')}>
                Browse Packages
              </button>
            </div>
          ) : (
            <>
              {/* Quick Summary KPI Row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--td-border)',
                    borderRadius: 16,
                    padding: '10px 8px',
                    textAlign: 'center',
                    boxShadow: 'var(--td-shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#0369A1' }}>
                    ${activePackages.reduce((s, a) => s + a.get, 0)}
                  </div>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                    Total Value
                  </div>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--td-border)',
                    borderRadius: 16,
                    padding: '10px 8px',
                    textAlign: 'center',
                    boxShadow: 'var(--td-shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#BE185D' }}>
                    +${activePackages.reduce((s, a) => s + Math.max(0, a.get - a.pay), 0)}
                  </div>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                    Bonus Saved
                  </div>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--td-border)',
                    borderRadius: 16,
                    padding: '10px 8px',
                    textAlign: 'center',
                    boxShadow: 'var(--td-shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--td-text)' }}>
                    {activePackages.length}
                  </div>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                    Bundles
                  </div>
                </div>
              </div>

              {/* Premium Active Bundle Cards */}
              {activePackages.map((ap, idx) => {
                const bonus = Math.max(0, ap.get - ap.pay);
                const isPrimary = idx === 0;
                return (
                  <div
                    key={ap.uid}
                    style={{
                      position: 'relative',
                      background: isPrimary
                        ? 'linear-gradient(145deg, #FFFFFF 0%, #F0F9FF 100%)'
                        : 'linear-gradient(145deg, #FFFFFF 0%, #FDF2F8 100%)',
                      border: isPrimary
                        ? '1.5px solid rgba(14, 165, 233, 0.38)'
                        : '1.5px solid rgba(236, 72, 153, 0.32)',
                      borderRadius: 20,
                      padding: 15,
                      boxShadow: '0 10px 24px rgba(12, 74, 110, 0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                      overflow: 'hidden',
                    }}
                  >
                    {/* Header row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: 13,
                            background: isPrimary
                              ? 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)'
                              : 'linear-gradient(135deg, #F472B6 0%, #BE185D 100%)',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: isPrimary
                              ? '0 6px 14px rgba(2, 132, 199, 0.25)'
                              : '0 6px 14px rgba(190, 24, 93, 0.22)',
                          }}
                        >
                          {isPrimary ? <Crown size={20} /> : <Package size={20} />}
                        </div>
                        <div>
                          <div style={{ fontSize: 15.5, fontWeight: 800, color: 'var(--td-text)' }}>
                            {ap.name}
                          </div>
                          <div style={{ fontSize: 11.5, color: 'var(--td-text-secondary)', fontWeight: 600 }}>
                            {ap.purchasedOn}
                          </div>
                        </div>
                      </div>

                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontSize: 10.5,
                          fontWeight: 800,
                          letterSpacing: '0.4px',
                          background: '#FFFFFF',
                          color: isPrimary ? '#0369A1' : '#BE185D',
                          border: isPrimary
                            ? '1px solid rgba(14, 165, 233, 0.35)'
                            : '1px solid rgba(236, 72, 153, 0.35)',
                          padding: '4px 10px',
                          borderRadius: 99,
                        }}
                      >
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: 99,
                            background: isPrimary ? '#0EA5E9' : '#EC4899',
                          }}
                        />
                        ACTIVE
                      </span>
                    </div>

                    {/* Value & Progress Bar */}
                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.85)',
                        border: '1px solid rgba(185, 212, 232, 0.55)',
                        borderRadius: 14,
                        padding: '10px 12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 7,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--td-text-secondary)' }}>
                          Available Value
                        </span>
                        <span style={{ fontSize: 18, fontWeight: 800, color: isPrimary ? '#0369A1' : '#BE185D' }}>
                          ${ap.get}
                        </span>
                      </div>

                      <div
                        style={{
                          width: '100%',
                          height: 7,
                          borderRadius: 99,
                          background: '#E2E8F0',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 99,
                            background: isPrimary
                              ? 'linear-gradient(90deg, #38BDF8 0%, #0284C7 100%)'
                              : 'linear-gradient(90deg, #F472B6 0%, #DB2777 100%)',
                          }}
                        />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 600, color: '#64748B' }}>
                        <span>Paid: ${ap.pay}</span>
                        <span style={{ color: isPrimary ? '#0284C7' : '#BE185D', fontWeight: 700 }}>
                          +${bonus} Bonus
                        </span>
                      </div>
                    </div>

                    {/* Footer info */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: 'var(--td-text-secondary)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <CheckCircle2 size={14} color={isPrimary ? '#0284C7' : '#BE185D'} />
                        Paid via {ap.paidVia}
                      </span>
                      <span style={{ fontWeight: 700, color: 'var(--td-text)' }}>Ready to use</span>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                className="btn-secondary"
                onClick={() => setTab('buy')}
                style={{
                  width: '100%',
                  borderStyle: 'dashed',
                  borderColor: 'var(--td-lime)',
                  color: '#0369A1',
                  fontWeight: 700,
                }}
              >
                + Add Another Bundle
              </button>
            </>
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
                    style={{
                      minHeight: 38,
                      padding: '6px 14px',
                      fontSize: 13,
                      borderRadius: 11,
                    }}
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
