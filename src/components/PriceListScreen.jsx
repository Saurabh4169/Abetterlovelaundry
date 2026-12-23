import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  Minus,
  WifiOff,
  RefreshCw,
  ShoppingBag,
  AlertTriangle,
  MapPin,
  Trash2,
  X,
  ChevronUp,
} from 'lucide-react';
import { PRICE_CATALOG, SERVICES, getLocalizedPrice } from '../data/tumbledryData';

const CACHE_KEY = 'abetterlovelaundry_price_catalog_v1';

export function PriceListScreen({
  lang,
  strings,
  selectedLocation,
  onOpenLocationPicker,
  selectedServiceId,
  onSelectService,
  cart,
  onUpdateCart,
  onClearCart,
  onBack,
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
    // Save to localStorage for offline access (Improvement #14)
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(PRICE_CATALOG));
    } catch {
      // Ignore storage quota issues
    }
    const t = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onOnline = () => {};
    const onOffline = () => {};
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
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
    setTimeout(() => setIsLoading(false), 300);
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Sub-header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={19} />
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: 'var(--td-text)' }}>
              {strings.priceList}
            </h1>
          </div>
        </div>

        {/* Tumble Bag (Cart) Trigger Button */}
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          aria-label={`Open Tumble Bag with ${totalCount} items`}
          style={{
            position: 'relative',
            minHeight: 40,
            padding: '0 12px',
            borderRadius: 12,
            border: totalCount > 0 ? '1.5px solid var(--td-lime-dark)' : '1px solid var(--td-border)',
            background: totalCount > 0 ? 'var(--td-lime-soft)' : '#FFFFFF',
            color: totalCount > 0 ? 'var(--td-lime-deep)' : 'var(--td-text)',
            fontSize: 12,
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ShoppingBag size={16} color={totalCount > 0 ? '#3F6212' : '#475544'} />
          <span>{lang === 'hi' ? 'लॉन्ड्री बैग' : 'Laundry Bag'}</span>
          {totalCount > 0 && (
            <span
              style={{
                minWidth: 18,
                height: 18,
                padding: '0 5px',
                borderRadius: 99,
                background: '#3F6212',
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

      {/* Active Location Pricing Bar */}
      {selectedLocation && (
        <button
          type="button"
          onClick={onOpenLocationPicker}
          style={{
            width: '100%',
            padding: '10px 13px',
            borderRadius: 14,
            border: '1px solid rgba(151, 201, 29, 0.45)',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #EEF8D6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700, color: 'var(--td-text)' }}>
            <MapPin size={15} color="#3F6212" />
            <span>
              {selectedLocation.area}, {selectedLocation.cityLine}
            </span>
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              padding: '3px 8px',
              borderRadius: 99,
              background: '#FFFFFF',
              color: '#3F6212',
              border: '1px solid var(--td-lime)',
              whiteSpace: 'nowrap',
            }}
          >
            {selectedLocation.rateBadge} • Change
          </span>
        </button>
      )}

      {/* Offline Banner */}
      {isOffline && (
        <div
          role="status"
          style={{
            background: 'var(--td-amber-soft)',
            border: '1px solid #FCD34D',
            borderRadius: 12,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--td-amber-dark)',
          }}
        >
          <WifiOff size={16} />
          <span>{strings.offlineBanner}</span>
        </div>
      )}

      {/* Error State with Retry (Improvement #14) */}
      {hasError ? (
        <div className="card" style={{ textAlign: 'center', padding: '28px 18px' }}>
          <AlertTriangle size={34} color="#D97706" style={{ marginBottom: 8 }} />
          <h2 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 800 }}>
            {lang === 'en' ? 'Unable to sync latest rates' : 'ताज़ा दरें लोड नहीं हो सकीं'}
          </h2>
          <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--td-text-secondary)' }}>
            {lang === 'en'
              ? 'Check your internet connection or load the offline cached price list.'
              : 'अपना इंटरनेट जांचें या ऑफ़लाइन सहेजी गई सूची लोड करें।'}
          </p>
          <button type="button" className="btn-primary" onClick={handleRetry}>
            <RefreshCw size={16} />
            {strings.retry}
          </button>
        </div>
      ) : (
        <>
          {/* Service Dropdown + Search Box */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--td-text-secondary)' }}>
                {lang === 'en' ? 'Select Service' : 'सेवा चुनें'}
              </span>
              <select
                value={serviceId}
                onChange={(e) => handleServiceChange(e.target.value)}
                aria-label="Select service for price list"
                style={{
                  minHeight: 44,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontSize: 14,
                  fontWeight: 700,
                  background: 'var(--td-surface-alt)',
                  color: 'var(--td-text)',
                }}
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.name[lang]}
                  </option>
                ))}
              </select>
            </label>

            <div style={{ position: 'relative' }}>
              <Search
                size={17}
                color="#5C6B57"
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === 'en' ? 'Search Shirt, Coat, Kurta, Jeans...' : 'शर्ट, कोट, कुर्ता, जींस खोजें...'}
                aria-label="Search garments"
                style={{
                  width: '100%',
                  minHeight: 44,
                  padding: '0 12px 0 38px',
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border)',
                  background: '#FFFFFF',
                  fontSize: 13.5,
                  color: 'var(--td-text)',
                }}
              />
            </div>

            {/* Men / Women / Kids Tabs */}
            <div
              role="tablist"
              aria-label="Garment category"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 6,
                background: 'var(--td-surface-alt)',
                padding: 4,
                borderRadius: 12,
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
                      minHeight: 40,
                      borderRadius: 9,
                      border: 'none',
                      background: active ? '#FFFFFF' : 'transparent',
                      boxShadow: active ? 'var(--td-shadow-sm)' : 'none',
                      color: active ? 'var(--td-lime-dark)' : 'var(--td-text-secondary)',
                      fontWeight: active ? 800 : 600,
                      fontSize: 13.5,
                      cursor: 'pointer',
                    }}
                  >
                    {tab[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skeleton loader or Garment list with interactive +/- Cart Picker (Improvement #3) */}
          {isLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton" style={{ height: 68 }} />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '26px 14px', color: 'var(--td-text-secondary)' }}>
              {lang === 'en' ? 'No matching garments found.' : 'कोई मेल खाता कपड़ा नहीं मिला।'}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {items.map((item) => {
                const qty = cart[item.id]?.qty || 0;
                const localizedPrice = getLocalizedPrice(
                  item.price,
                  selectedLocation?.multiplier ?? 1
                );
                return (
                  <div
                    key={item.id}
                    className="card"
                    style={{
                      padding: '11px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      borderColor: qty > 0 ? 'var(--td-lime)' : 'var(--td-border)',
                      background: qty > 0 ? '#FAFDF4' : '#FFFFFF',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--td-text)' }}>
                        {lang === 'hi' ? item.nameHi : item.name}
                      </div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--td-lime-dark)', marginTop: 2 }}>
                        ${localizedPrice}{' '}
                        <span style={{ fontWeight: 500, color: 'var(--td-text-secondary)' }}>
                          / {item.unit}
                        </span>
                      </div>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCart(
                            {
                              ...item,
                              price: localizedPrice,
                              basePrice: item.price,
                              serviceId,
                              serviceName: activeServiceObj?.name.en || 'Dry Clean',
                            },
                            1
                          )
                        }
                        aria-label={`Add ${item.name} to basket`}
                        style={{
                          minWidth: 78,
                          minHeight: 40,
                          borderRadius: 11,
                          border: '1.5px solid var(--td-lime)',
                          background: '#FFFFFF',
                          color: 'var(--td-lime-dark)',
                          fontWeight: 800,
                          fontSize: 13,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4,
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={15} />
                        {lang === 'en' ? 'Add' : 'जोड़ें'}
                      </button>
                    ) : (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          background: 'var(--td-lime-soft)',
                          borderRadius: 11,
                          padding: 3,
                          border: '1px solid var(--td-lime)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCart(
                              {
                                ...item,
                                price: localizedPrice,
                                basePrice: item.price,
                                serviceId,
                                serviceName: activeServiceObj?.name.en || 'Dry Clean',
                              },
                              qty - 1
                            )
                          }
                          aria-label={`Remove one ${item.name}`}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 8,
                            border: 'none',
                            background: '#FFFFFF',
                            color: 'var(--td-text)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <Minus size={15} />
                        </button>
                        <span
                          style={{
                            minWidth: 20,
                            textAlign: 'center',
                            fontWeight: 800,
                            fontSize: 13.5,
                            color: 'var(--td-lime-deep)',
                          }}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCart(
                              {
                                ...item,
                                price: localizedPrice,
                                basePrice: item.price,
                                serviceId,
                                serviceName: activeServiceObj?.name.en || 'Dry Clean',
                              },
                              qty + 1
                            )
                          }
                          aria-label={`Add one more ${item.name}`}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 8,
                            border: 'none',
                            background: 'var(--td-lime-dark)',
                            color: '#FFFFFF',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Running Tumble Bag Bar (tap left side to review & remove items) */}
          {totalCount > 0 && (
            <div
              style={{
                position: 'sticky',
                bottom: 94,
                zIndex: 30,
                background: '#1C2717',
                color: '#FFFFFF',
                borderRadius: 16,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                boxShadow: '0 10px 26px rgba(24, 33, 20, 0.25)',
              }}
            >
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                aria-label="Review Tumble Bag items"
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  textAlign: 'left',
                  cursor: 'pointer',
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: 'rgba(164, 214, 38, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ShoppingBag size={18} color="#A4D626" />
                </div>
                <div>
                  <div style={{ fontSize: 11.5, color: '#D9F2A1', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <span>
                      Laundry Bag ({totalCount})
                    </span>
                    <ChevronUp size={13} />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>${totalAmount.toFixed(2)}</div>
                </div>
              </button>

              <button
                type="button"
                className="btn-amber"
                onClick={() => onProceedToSchedule(serviceId)}
                style={{ minHeight: 40, padding: '6px 14px', fontSize: 13, flexShrink: 0 }}
              >
                {strings.schedulePickup}
              </button>
            </div>
          )}
        </>
      )}

      {/* Tumble Bag Review & Remove Sheet */}
      {bagOpen && (
        <div className="sheet-backdrop" onClick={() => setBagOpen(false)}>
          <div
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: 'var(--td-lime-soft)',
                    color: '#3F6212',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ShoppingBag size={19} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: 17.5, fontWeight: 800 }}>
                    {lang === 'hi' ? 'लॉन्ड्री बैग' : 'Laundry Bag'}
                  </h2>
                  <span style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                    {totalCount} {lang === 'hi' ? 'कपड़े' : 'items'}
                  </span>
                </div>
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
                      minHeight: 34,
                      padding: '0 10px',
                      borderRadius: 10,
                      border: '1px solid #FECACA',
                      background: '#FEF2F2',
                      color: '#DC2626',
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Clear Bag
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close Tumble Bag"
                  onClick={() => setBagOpen(false)}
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
            </div>

            {cartItemsList.length === 0 ? (
              <div
                style={{
                  padding: '26px 14px',
                  textAlign: 'center',
                  background: 'var(--td-surface-alt)',
                  borderRadius: 14,
                  border: '1px solid var(--td-border)',
                }}
              >
                <div style={{ fontSize: 14.5, fontWeight: 800 }}>Your Tumble Bag is empty</div>
                <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
                  Add garments from the rate card to estimate &amp; book your pickup.
                </p>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 280, overflowY: 'auto' }}>
                  {cartItemsList.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        background: 'var(--td-surface-alt)',
                        border: '1px solid var(--td-border)',
                        borderRadius: 13,
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--td-text)' }}>
                          {lang === 'hi' ? entry.nameHi || entry.name : entry.name}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--td-text-secondary)', marginTop: 2 }}>
                          {entry.serviceName || 'Dry Clean'} • ${entry.price} × {entry.qty} ={' '}
                          <strong style={{ color: 'var(--td-lime-dark)' }}>
                            ${(entry.price * entry.qty).toFixed(2)}
                          </strong>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            background: '#FFFFFF',
                            border: '1px solid var(--td-border-strong)',
                            borderRadius: 10,
                            padding: 2,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => onUpdateCart(entry, entry.qty - 1)}
                            aria-label={`Decrease ${entry.name}`}
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 7,
                              border: 'none',
                              background: 'var(--td-surface-alt)',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ minWidth: 18, textAlign: 'center', fontSize: 12.5, fontWeight: 800 }}>
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCart(entry, entry.qty + 1)}
                            aria-label={`Increase ${entry.name}`}
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 7,
                              border: 'none',
                              background: 'var(--td-lime-soft)',
                              color: '#3F6212',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onUpdateCart(entry, 0)}
                          aria-label={`Remove ${entry.name} from Tumble Bag`}
                          title="Remove item"
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            border: '1px solid #FECACA',
                            background: '#FEF2F2',
                            color: '#DC2626',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--td-lime-soft)',
                    border: '1px solid var(--td-lime)',
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--td-lime-deep)' }}>
                    Estimated Subtotal ({selectedLocation?.area || 'Saint Petersburg'})
                  </span>
                  <strong style={{ fontSize: 17, fontWeight: 800, color: 'var(--td-lime-deep)' }}>
                    ${totalAmount.toFixed(2)}
                  </strong>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: 8 }}>
                  <button type="button" className="btn-secondary" onClick={() => setBagOpen(false)}>
                    + Add More
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setBagOpen(false);
                      onProceedToSchedule(serviceId);
                    }}
                  >
                    Schedule &amp; Pay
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
