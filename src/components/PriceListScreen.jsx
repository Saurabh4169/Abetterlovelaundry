import { useEffect, useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  WifiOff,
  RefreshCw,
  ShoppingBag,
  AlertTriangle,
  Trash2,
  X,
  ChevronUp,
} from 'lucide-react';
import { PRICE_CATALOG, SERVICES, getLocalizedPrice } from '../data/tumbledryData';

const CACHE_KEY = 'abetterlovelaundry_price_catalog_v1';
const fmt = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

export function PriceListScreen({
  lang,
  strings,
  selectedLocation,
  selectedServiceId,
  onSelectService,
  cart,
  onUpdateCart,
  onClearCart,
  onProceedToSchedule,
}) {
  const [serviceId, setServiceId] = useState(selectedServiceId || 'dry-clean');
  const [category, setCategory] = useState('men');
  const [search, setSearch] = useState('');
  const [isOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [catalog, setCatalog] = useState(PRICE_CATALOG);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(PRICE_CATALOG));
    } catch {
      // Ignore storage quota issues
    }
    const t = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(t);
  }, []);

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) setCatalog(JSON.parse(cached));
    } catch {
      setCatalog(PRICE_CATALOG);
    }
    setTimeout(() => setIsLoading(false), 200);
  };

  const handleServiceChange = (nextId) => {
    setServiceId(nextId);
    onSelectService(nextId);
  };

  const items = (catalog[serviceId]?.[category] || []).filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return item.name.toLowerCase().includes(q) || item.nameHi.includes(q);
  });

  const cartItemsList = Object.values(cart);
  const totalCount = cartItemsList.reduce((acc, entry) => acc + entry.qty, 0);
  const totalAmount = cartItemsList.reduce((acc, entry) => acc + entry.qty * entry.price, 0);
  const activeServiceObj = SERVICES.find((s) => s.id === serviceId);

  // Count bag items per service so users can clearly see mixed categories in one order
  const countByService = {};
  for (const entry of cartItemsList) {
    const sid = entry.serviceId || 'dry-clean';
    countByService[sid] = (countByService[sid] || 0) + entry.qty;
  }
  const uniqueServicesCount = Object.keys(countByService).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      {/* Top Bar: Search + Bag Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
          <Search
            size={16}
            color="#64748B"
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'en' ? 'Search items...' : 'कपड़े खोजें...'}
            aria-label="Search garments"
            style={{
              width: '100%',
              height: 40,
              padding: '0 12px 0 36px',
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              fontSize: 13,
              color: 'var(--td-text)',
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          aria-label={`Open Laundry Bag with ${totalCount} items`}
          style={{
            position: 'relative',
            height: 40,
            padding: '0 12px',
            borderRadius: 12,
            border: totalCount > 0 ? '1.5px solid #0284C7' : '1px solid var(--td-border)',
            background: totalCount > 0 ? '#E0F2FE' : '#FFFFFF',
            color: totalCount > 0 ? '#0C4A6E' : '#0F2334',
            fontSize: 12,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ShoppingBag size={16} color={totalCount > 0 ? '#0284C7' : '#475569'} />
          <span>Bag</span>
          {totalCount > 0 && (
            <span
              style={{
                minWidth: 18,
                height: 18,
                padding: '0 5px',
                borderRadius: 99,
                background: '#0284C7',
                color: '#FFFFFF',
                fontSize: 10.5,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {totalCount}
            </span>
          )}
        </button>
      </div>

      {/* Horizontal Service Pills (easy switching to mix Dry Clean + Shoe Care + Wash in one order) */}
      <div
        className="no-scrollbar"
        role="tablist"
        aria-label="Service categories"
        style={{
          display: 'flex',
          gap: 6,
          overflowX: 'auto',
          paddingBottom: 2,
        }}
      >
        {SERVICES.map((svc) => {
          const active = svc.id === serviceId;
          const svcQty = countByService[svc.id] || 0;
          return (
            <button
              key={svc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleServiceChange(svc.id)}
              style={{
                flex: '0 0 auto',
                minHeight: 34,
                padding: '0 12px',
                borderRadius: 99,
                border: active ? 'none' : '1px solid var(--td-border)',
                background: active
                  ? 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)'
                  : '#FFFFFF',
                color: active ? '#FFFFFF' : '#334155',
                fontSize: 12,
                fontWeight: active ? 700 : 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: active ? '0 3px 10px rgba(2, 132, 199, 0.25)' : 'none',
              }}
            >
              <span>{svc.shortName[lang]}</span>
              {svcQty > 0 && (
                <span
                  style={{
                    minWidth: 16,
                    height: 16,
                    padding: '0 4px',
                    borderRadius: 99,
                    background: active ? '#FFFFFF' : '#EC4899',
                    color: active ? '#0284C7' : '#FFFFFF',
                    fontSize: 10,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {svcQty}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Slim Men / Women / Kids Segmented Bar */}
      <div
        role="tablist"
        aria-label="Garment category"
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
          { id: 'men', en: 'Men', hi: 'पुरुष' },
          { id: 'women', en: 'Women', hi: 'महिला' },
          { id: 'kids', en: 'Kids', hi: 'बच्चे' },
        ].map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(tab.id)}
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
              {tab[lang]}
            </button>
          );
        })}
      </div>

      {/* Offline Banner */}
      {isOffline && (
        <div
          role="status"
          style={{
            background: '#FDF2F8',
            border: '1px solid #FBCFE8',
            borderRadius: 11,
            padding: '8px 11px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            fontWeight: 600,
            color: '#BE185D',
          }}
        >
          <WifiOff size={15} />
          <span>{strings.offlineBanner}</span>
        </div>
      )}

      {/* Error State or Item List */}
      {hasError ? (
        <div className="card" style={{ textAlign: 'center', padding: '24px 16px' }}>
          <AlertTriangle size={30} color="#DB2777" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>
            Unable to sync rates
          </div>
          <button type="button" className="btn-primary" style={{ minHeight: 38 }} onClick={handleRetry}>
            <RefreshCw size={15} /> {strings.retry}
          </button>
        </div>
      ) : isLoading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton" style={{ height: 60 }} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '24px 14px', color: '#64748B', fontSize: 13 }}>
          No matching items found.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((item) => {
            const qty = cart[item.id]?.qty || 0;
            const localizedPrice = getLocalizedPrice(item.price, selectedLocation?.multiplier ?? 1);
            const payload = {
              ...item,
              price: localizedPrice,
              basePrice: item.price,
              serviceId,
              serviceName: activeServiceObj?.name.en || 'Dry Clean',
            };

            return (
              <div
                key={item.id}
                style={{
                  background: qty > 0 ? '#F0F9FF' : '#FFFFFF',
                  border: qty > 0 ? '1.5px solid #38BDF8' : '1px solid var(--td-border)',
                  borderRadius: 14,
                  padding: '10px 13px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0F2334' }}>
                    {lang === 'hi' ? item.nameHi : item.name}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0284C7', marginTop: 2 }}>
                    {fmt(localizedPrice)}{' '}
                    <span style={{ fontWeight: 500, color: '#64748B' }}>/ {item.unit}</span>
                  </div>
                </div>

                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => onUpdateCart(payload, 1)}
                    aria-label={`Add ${item.name}`}
                    style={{
                      minWidth: 72,
                      height: 34,
                      borderRadius: 10,
                      border: '1.5px solid #0EA5E9',
                      background: '#FFFFFF',
                      color: '#0284C7',
                      fontWeight: 700,
                      fontSize: 12.5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 3,
                      cursor: 'pointer',
                    }}
                  >
                    <Plus size={14} /> Add
                  </button>
                ) : (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: '#FFFFFF',
                      borderRadius: 10,
                      padding: 2,
                      border: '1.5px solid #0EA5E9',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onUpdateCart(payload, qty - 1)}
                      aria-label={`Remove one ${item.name}`}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        border: 'none',
                        background: '#F1F5F9',
                        color: '#0F2334',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Minus size={14} />
                    </button>
                    <span style={{ minWidth: 18, textAlign: 'center', fontWeight: 800, fontSize: 13, color: '#0C4A6E' }}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateCart(payload, qty + 1)}
                      aria-label={`Add one more ${item.name}`}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        border: 'none',
                        background: '#0284C7',
                        color: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Docked Sticky Checkout Bar (Brand Navy + Sky Blue) */}
      {totalCount > 0 && (
        <div
          style={{
            position: 'sticky',
            bottom: 8,
            zIndex: 30,
            background: '#0C2A42',
            color: '#FFFFFF',
            borderRadius: 15,
            padding: '9px 11px',
            marginTop: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            boxShadow: '0 10px 24px rgba(12, 42, 66, 0.28)',
          }}
        >
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              textAlign: 'left',
              cursor: 'pointer',
              minWidth: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'rgba(56, 189, 248, 0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ShoppingBag size={17} color="#38BDF8" />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#BAE6FD', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <span>
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  {uniqueServicesCount > 1 ? ` · ${uniqueServicesCount} services` : ''}
                </span>
                <ChevronUp size={12} />
              </div>
              <div style={{ fontSize: 15.5, fontWeight: 800 }}>{fmt(totalAmount)}</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onProceedToSchedule(serviceId)}
            style={{
              minHeight: 36,
              padding: '0 14px',
              borderRadius: 10,
              border: 'none',
              background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
              color: '#FFFFFF',
              fontSize: 12.5,
              fontWeight: 800,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {strings.schedulePickup}
          </button>
        </div>
      )}

      {/* Laundry Bag Review Sheet */}
      {bagOpen && (
        <div className="sheet-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Laundry Bag</h2>
                <span style={{ fontSize: 12, color: '#64748B' }}>
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  {uniqueServicesCount > 1 ? ` across ${uniqueServicesCount} services` : ''}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {totalCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCart();
                      setBagOpen(false);
                    }}
                    style={{
                      minHeight: 32,
                      padding: '0 10px',
                      borderRadius: 9,
                      border: '1px solid #FECACA',
                      background: '#FEF2F2',
                      color: '#DC2626',
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close bag"
                  onClick={() => setBagOpen(false)}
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
            </div>

            {cartItemsList.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: '#64748B', fontSize: 13 }}>
                Your bag is empty. Add items from any service tab.
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, maxHeight: 260, overflowY: 'auto' }}>
                  {cartItemsList.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        background: '#F6FAFD',
                        border: '1px solid var(--td-border)',
                        borderRadius: 12,
                        padding: '9px 11px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F2334' }}>
                          {entry.name}
                        </div>
                        <div style={{ fontSize: 11.5, color: '#64748B', marginTop: 1 }}>
                          <span style={{ color: '#0284C7', fontWeight: 600 }}>{entry.serviceName}</span>
                          {' · '}
                          {fmt(entry.price)} × {entry.qty} = <strong>{fmt(entry.price * entry.qty)}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUpdateCart(entry, 0)}
                        aria-label={`Remove ${entry.name}`}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          border: '1px solid #FECACA',
                          background: '#FEF2F2',
                          color: '#DC2626',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0,
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 10,
                    borderTop: '1px solid #D8E5F0',
                    fontSize: 15.5,
                    fontWeight: 800,
                  }}
                >
                  <span>Subtotal</span>
                  <span style={{ color: '#0284C7' }}>{fmt(totalAmount)}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 8 }}>
                  <button type="button" className="btn-secondary" style={{ minHeight: 40 }} onClick={() => setBagOpen(false)}>
                    + Add More
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ minHeight: 40 }}
                    onClick={() => {
                      setBagOpen(false);
                      onProceedToSchedule(serviceId);
                    }}
                  >
                    Schedule Pickup
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
