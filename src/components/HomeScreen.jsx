import { useEffect, useState } from 'react';
import {
  Sparkles,
  CalendarClock,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ShoppingBag,
  ShieldCheck,
  Star,
  MapPin,
  Users,
  Download,
  Crown,
  ArrowUpRight,
  Search,
  MoreHorizontal,
  LocateFixed,
} from 'lucide-react';
import { BANNERS, SERVICES, SPECIALTY_TAGS, getLocalizedPrice } from '../data/tumbledryData';
import { ServiceIcon } from './BrandAssets';

function formatServiceHint(baseHint, multiplier) {
  const match = baseHint.match(/^\$(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return baseHint;
  const localized = getLocalizedPrice(Number(match[1]), multiplier);
  const formatted = Number.isInteger(localized) ? localized : localized.toFixed(2);
  return `$${formatted}${match[2]}`;
}

export function HomeScreen({
  lang,
  strings,
  selectedLocation,
  onOpenLocationPicker,
  onDetectCurrentLocation,
  activeSubscription,
  selectedServiceId,
  onSelectService,
  onSchedulePickup,
  onOpenPriceList,
  onOpenSubscribe,
  cartCount,
  cartTotal,
  isFirstOrderEligible,
  isLoading,
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentBanner = BANNERS[slideIdx];
  const selectedService = SERVICES.find((s) => s.id === selectedServiceId);

  const handleBannerAction = (action) => {
    if (action === 'prices') onOpenPriceList();
    else if (action === 'subscribe') onOpenSubscribe();
    else {
      if (!selectedServiceId) onSelectService('dry-clean');
      onSchedulePickup('dry-clean');
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} aria-busy="true" aria-label="Loading Home">
        <div className="skeleton" style={{ height: 220, borderRadius: 20 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="skeleton" style={{ height: 82, borderRadius: 18 }} />
          ))}
        </div>
        <div className="skeleton" style={{ height: 50, borderRadius: 16 }} />
        <div className="skeleton" style={{ height: 150, borderRadius: 22 }} />
      </div>
    );
  }

  const bannerStyles = {
    blue: {
      bg: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 52%, #38BDF8 100%)',
      orb1: 'rgba(244, 114, 182, 0.34)',
      orb2: 'rgba(255, 255, 255, 0.2)',
      badgeBg: 'rgba(255, 255, 255, 0.94)',
      badgeText: '#0C4A6E',
    },
    pink: {
      bg: 'linear-gradient(135deg, #831843 0%, #BE185D 50%, #F472B6 100%)',
      orb1: 'rgba(224, 242, 254, 0.28)',
      orb2: 'rgba(255, 255, 255, 0.18)',
      badgeBg: 'rgba(255, 255, 255, 0.94)',
      badgeText: '#9D174D',
    },
    'deep-blue': {
      bg: 'linear-gradient(135deg, #0F172A 0%, #0C4A6E 55%, #0284C7 100%)',
      orb1: 'rgba(56, 189, 248, 0.28)',
      orb2: 'rgba(244, 114, 182, 0.22)',
      badgeBg: 'rgba(56, 189, 248, 0.95)',
      badgeText: '#0F172A',
    },
    slate: {
      bg: 'linear-gradient(135deg, #1E293B 0%, #334155 55%, #0284C7 100%)',
      orb1: 'rgba(244, 114, 182, 0.26)',
      orb2: 'rgba(56, 189, 248, 0.24)',
      badgeBg: 'rgba(255, 255, 255, 0.95)',
      badgeText: '#0C4A6E',
    },
  };
  const bTheme = bannerStyles[currentBanner.theme] || bannerStyles.blue;

  const glassCardStyle = {
    background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(240, 249, 255, 0.85) 100%)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(185, 212, 232, 0.78)',
    borderRadius: 22,
    boxShadow: '0 10px 28px rgba(12, 74, 110, 0.07)',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Editorial Hero Banner with Location Bar & Overlapping Rounded Service Sheet */}
      <div style={{ margin: '-12px -14px 0' }}>
        <section
          aria-label="Location and Hero Header"
          style={{
            position: 'relative',
            minHeight: 232,
            padding: '14px 14px 44px',
            background: 'linear-gradient(145deg, #21360A 0%, #3F6212 60%, #659B14 100%)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Editorial Background Photo */}
          <img
            src="/welcome-hero.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 35%',
            }}
          />

          {/* Rich Olive-Dark Scrim for Legible Text */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(16, 24, 12, 0.56) 0%, rgba(16, 24, 12, 0.44) 48%, rgba(16, 24, 12, 0.76) 100%)',
            }}
          />

          {/* Top Row inside Hero: Location Picker Pill (Left) + Circular Search Button (Right) */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <button
              type="button"
              onClick={onOpenLocationPicker}
              aria-label={`Current location ${selectedLocation.area}, ${selectedLocation.cityLine}. Tap to change location`}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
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
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  background: '#FFFFFF',
                  color: '#0369A1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
                  flexShrink: 0,
                }}
              >
                <MapPin size={16} strokeWidth={2.2} />
              </div>

              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 13.5,
                    fontWeight: 800,
                    letterSpacing: '0.4px',
                    color: '#FFFFFF',
                    textShadow: '0 1px 4px rgba(0,0,0,0.35)',
                  }}
                >
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {selectedLocation.area}
                  </span>
                  <ChevronDown size={15} />
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.88)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {selectedLocation.cityLine}
                </div>
              </div>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
              <button
                type="button"
                onClick={onDetectCurrentLocation}
                aria-label="Use current GPS location"
                title="Use Current Location"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <LocateFixed size={15} />
              </button>

              <button
                type="button"
                onClick={onOpenPriceList}
                aria-label="Search services and prices"
                title="Search Price List"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: 'none',
                  background: '#FFFFFF',
                  color: '#0F2334',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.18)',
                  cursor: 'pointer',
                }}
              >
                <Search size={16} />
              </button>
            </div>
          </div>

          {/* Editorial Headline + Live Location Pricing Pill */}
          <div style={{ position: 'relative', zIndex: 2, marginTop: 18 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 25,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.5px',
                color: '#FFFFFF',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.35)',
              }}
            >
              {lang === 'hi' ? (
                <>
                  पिकअप, वॉश, ड्राई,
                  <br />
                  फोल्ड और डिलीवरी।
                </>
              ) : (
                <>
                  Pick Up, Wash, Dry,
                  <br />
                  Fold &amp; Deliver.
                </>
              )}
            </h1>

            {activeSubscription && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 9, flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: '#EC4899',
                    color: '#FFFFFF',
                  }}
                >
                  {activeSubscription.discount}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Overlapping Rounded White Sheet: Service Categories 4x2 Circular Grid */}
        <section
          aria-label="Service Categories"
          style={{
            position: 'relative',
            zIndex: 3,
            marginTop: -26,
            borderRadius: '28px 28px 22px 22px',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F9FE 100%)',
            padding: '18px 14px 16px',
            boxShadow: '0 -6px 24px rgba(24, 33, 20, 0.08), 0 8px 24px rgba(24, 33, 20, 0.05)',
            borderBottom: '1px solid var(--td-border)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
              gap: 8,
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 800, color: 'var(--td-text)' }}>
                {lang === 'hi' ? 'सेवा श्रेणियां' : 'Service Categories'}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 11.5, color: 'var(--td-text-secondary)' }}>
                {selectedService
                  ? `${lang === 'en' ? 'Selected:' : 'चयनित:'} ${selectedService.name[lang]} • ${formatServiceHint(selectedService.basePriceHint, selectedLocation.multiplier)}`
                  : `${lang === 'en' ? 'Prices shown for' : 'दरें लागू:'} ${selectedLocation.cityLine}`}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenPriceList}
              style={{
                minHeight: 34,
                padding: '0 10px',
                borderRadius: 10,
                border: '1px solid rgba(14, 165, 233, 0.4)',
                background: 'var(--td-lime-soft)',
                color: 'var(--td-lime-deep)',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {strings.viewRates}
            </button>
          </div>

          {/* 4x2 Circular Service Grid matching reference screenshot */}
          <div
            role="radiogroup"
            aria-label={strings.ourServices}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '14px 8px',
              marginBottom: 16,
            }}
          >
            {SERVICES.map((svc) => {
              const isSelected = svc.id === selectedServiceId;
              const localizedHint = formatServiceHint(svc.basePriceHint, selectedLocation.multiplier);
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectService(isSelected ? null : svc.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 999,
                      border: isSelected
                        ? '2px solid var(--td-lime-dark)'
                        : '1px solid rgba(203, 213, 185, 0.55)',
                      background: isSelected
                        ? 'linear-gradient(145deg, #E0F2FE 0%, #BAE6FD 100%)'
                        : '#F3F8FC',
                      boxShadow: isSelected
                        ? '0 6px 16px rgba(3, 105, 161, 0.2)'
                        : 'inset 0 1px 0 rgba(255,255,255,0.9)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <ServiceIcon serviceId={svc.id} active={isSelected} size={28} />
                  </div>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: isSelected ? 800 : 600,
                      lineHeight: 1.2,
                      color: isSelected ? 'var(--td-lime-deep)' : 'var(--td-text)',
                    }}
                  >
                    {svc.shortName[lang]}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: isSelected ? 'var(--td-lime-dark)' : '#64748B',
                      marginTop: -3,
                    }}
                  >
                    {localizedHint}
                  </span>
                </button>
              );
            })}

            {/* 8th Circular Tile: More -> opens Price List & Specialty Cleaning */}
            <button
              type="button"
              onClick={onOpenPriceList}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 999,
                  border: '1px solid rgba(203, 213, 185, 0.55)',
                  background: '#F6F7F4',
                  color: '#475544',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MoreHorizontal size={24} />
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--td-text)' }}>
                {lang === 'hi' ? 'अधिक' : 'More'}
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#64748B', marginTop: -3 }}>
                Rates
              </span>
            </button>
          </div>

          {/* Smart CTA: Select Items first when bag is empty, Schedule Pickup once items are added */}
          {(selectedServiceId || cartCount > 0) && (
            <button
              type="button"
              className="btn-primary profile-enter"
              onClick={() => onSchedulePickup(selectedServiceId || 'dry-clean')}
              style={{
                width: '100%',
                borderRadius: 16,
                background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
              }}
            >
              {cartCount > 0 ? <CalendarClock size={18} /> : <ShoppingBag size={18} />}
              <span>
                {cartCount > 0
                  ? `${strings.schedulePickup} • Bag (${cartCount} • $${cartTotal})`
                  : selectedService
                    ? `Select Items • ${selectedService.shortName[lang]}`
                    : strings.schedulePickup}
              </span>
            </button>
          )}

          {/* Specialty Care Single-Line Right-to-Left Marquee */}
          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: '1px dashed rgba(151, 201, 29, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'nowrap',
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--td-text-secondary)',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {lang === 'en' ? 'Also Cleaning:' : 'अन्य सफाई:'}
            </span>
            <div className="marquee-viewport" aria-label="Additional cleaning services">
              <div className="marquee-track">
                {[...SPECIALTY_TAGS, ...SPECIALTY_TAGS].map((t, idx) => (
                  <span
                    key={`${t.en}-${idx}`}
                    aria-hidden={idx >= SPECIALTY_TAGS.length ? 'true' : undefined}
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: 99,
                      background: '#F6F8F3',
                      border: '1px solid var(--td-border)',
                      color: 'var(--td-text-secondary)',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    {t[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 5-Slide Glass & Gradient Banner Carousel */}
      <section aria-label="Promotions Carousel" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 18,
            padding: '13px 14px 12px',
            background: bTheme.bg,
            color: '#FFFFFF',
            minHeight: 124,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 8px 20px rgba(12, 74, 110, 0.14)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: -34,
              right: -24,
              width: 110,
              height: 110,
              borderRadius: 999,
              background: bTheme.orb1,
              filter: 'blur(4px)',
              pointerEvents: 'none',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: -42,
              left: 40,
              width: 90,
              height: 90,
              borderRadius: 999,
              background: bTheme.orb2,
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 9.5,
                fontWeight: 800,
                letterSpacing: '0.6px',
                padding: '3px 8px',
                borderRadius: 99,
                background: bTheme.badgeBg,
                color: bTheme.badgeText,
                marginBottom: 6,
              }}
            >
              {currentBanner.badge[lang]}
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: 15.5,
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#FFFFFF',
              }}
            >
              {currentBanner.title[lang]}
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 11.5,
                lineHeight: 1.35,
                color: 'rgba(255, 255, 255, 0.9)',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {currentBanner.subtitle[lang]}
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <button
              type="button"
              onClick={() => handleBannerAction(currentBanner.action)}
              style={{
                minHeight: 32,
                padding: '4px 12px',
                borderRadius: 10,
                border: '1px solid rgba(255, 255, 255, 0.65)',
                background: 'rgba(255, 255, 255, 0.94)',
                color: '#0F2334',
                fontWeight: 800,
                fontSize: 11.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
                cursor: 'pointer',
              }}
            >
              {currentBanner.cta[lang]}
              <ChevronRight size={14} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <button
                type="button"
                aria-label="Previous offer slide"
                onClick={() => setSlideIdx((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  border: '1px solid rgba(255,255,255,0.38)',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                aria-label="Next offer slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % BANNERS.length)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  border: '1px solid rgba(255,255,255,0.38)',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 5 Carousel Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 6,
            marginTop: 9,
          }}
        >
          {BANNERS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}: ${b.title[lang]}`}
              onClick={() => setSlideIdx(idx)}
              style={{
                width: idx === slideIdx ? 22 : 8,
                height: 7,
                borderRadius: 99,
                border: 'none',
                padding: 0,
                background:
                  idx === slideIdx
                    ? 'linear-gradient(90deg, #0369A1 0%, #0EA5E9 100%)'
                    : '#CBD5E1',
                cursor: 'pointer',
                transition: 'width 0.22s ease, background 0.22s ease',
              }}
            />
          ))}
        </div>
      </section>

      {/* 4 Cards Grid (2 cards per row): Row 1 = Before/After Results, Row 2 = Rate Card & Subscribe & Save */}
      <section aria-label="Results and Quick Highlights" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2px' }}>
          <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 800, color: 'var(--td-text)' }}>
            {lang === 'hi' ? 'परिणाम और ऑफ़र' : 'Real Results & Highlights'}
          </h2>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--td-lime-dark)' }}>
            {lang === 'hi' ? '99% दाग हटाने का वादा' : '99% Stain Promise'}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {/* Card 1: Before / After Shirt Stain Removal */}
          <button
            type="button"
            onClick={() => {
              onSelectService('dry-clean');
              onSchedulePickup('dry-clean');
            }}
            style={{
              ...glassCardStyle,
              padding: 9,
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              border: '1px solid rgba(151, 201, 29, 0.35)',
              background: 'linear-gradient(155deg, #FFFFFF 0%, #F5FAE9 100%)',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 112,
                borderRadius: 14,
                overflow: 'hidden',
                background: '#EEF2E8',
              }}
            >
              <img
                src="/ba-shirt.jpg"
                alt="Before and after white shirt dry clean stain removal"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {/* Center split line */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  width: 1.5,
                  background: 'rgba(255, 255, 255, 0.9)',
                  boxShadow: '0 0 6px rgba(0,0,0,0.25)',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  left: 6,
                  fontSize: 9,
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: 'rgba(24, 33, 20, 0.72)',
                  color: '#FFFFFF',
                  letterSpacing: '0.4px',
                }}
              >
                BEFORE
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  fontSize: 9,
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: '#8EC31B',
                  color: '#182114',
                  letterSpacing: '0.4px',
                }}
              >
                AFTER
              </span>
            </div>

            <div style={{ padding: '0 2px' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--td-text)', lineHeight: 1.25 }}>
                {lang === 'hi' ? '99% दाग सफाई' : '99% Stain Care'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--td-text-secondary)', marginTop: 2, lineHeight: 1.3 }}>
                {lang === 'hi' ? 'शर्ट और सूट ड्राई क्लीन' : 'Coffee & collar marks gone'}
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 11,
                  fontWeight: 800,
                  color: 'var(--td-lime-dark)',
                }}
              >
                <span>Dry Clean</span>
                <ArrowUpRight size={13} />
              </div>
            </div>
          </button>

          {/* Card 2: Before / After Sneaker Spa */}
          <button
            type="button"
            onClick={() => {
              onSelectService('shoe-cleaning');
              onSchedulePickup('shoe-cleaning');
            }}
            style={{
              ...glassCardStyle,
              padding: 9,
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              border: '1px solid rgba(251, 176, 22, 0.4)',
              background: 'linear-gradient(155deg, #FFFFFF 0%, #FFF9EB 100%)',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 112,
                borderRadius: 14,
                overflow: 'hidden',
                background: '#F3EFE6',
              }}
            >
              <img
                src="/ba-shoes.jpg"
                alt="Before and after white sneaker cleaning restoration"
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
                  background: 'rgba(255, 255, 255, 0.9)',
                  boxShadow: '0 0 6px rgba(0,0,0,0.25)',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  left: 6,
                  fontSize: 9,
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: 'rgba(24, 33, 20, 0.72)',
                  color: '#FFFFFF',
                  letterSpacing: '0.4px',
                }}
              >
                BEFORE
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  fontSize: 9,
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: 99,
                  background: '#FBB016',
                  color: '#1F1600',
                  letterSpacing: '0.4px',
                }}
              >
                AFTER
              </span>
            </div>

            <div style={{ padding: '0 2px' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--td-text)', lineHeight: 1.25 }}>
                {lang === 'hi' ? 'स्नीकर और शू स्पा' : 'Sneaker & Shoe Spa'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--td-text-secondary)', marginTop: 2, lineHeight: 1.3 }}>
                {lang === 'hi' ? 'धूल व दाग से नया लुक' : 'Scuffs restored to fresh'}
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 11,
                  fontWeight: 800,
                  color: 'var(--td-amber-dark)',
                }}
              >
                <span>Shoe Care</span>
                <ArrowUpRight size={13} />
              </div>
            </div>
          </button>

          {/* Card 3: Price List & Estimator */}
          <button
            type="button"
            onClick={onOpenPriceList}
            style={{
              ...glassCardStyle,
              padding: 12,
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
              border: '1px solid rgba(251, 176, 22, 0.36)',
              background:
                'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(254, 249, 232, 0.85) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #FBB016 0%, #F59E0B 100%)',
                  color: '#1F1600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShoppingBag size={18} />
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 99,
                  background: '#FFFFFF',
                  border: '1px solid #FDE68A',
                  color: '#92400E',
                }}
              >
                {selectedLocation.rateBadge}
              </span>
            </div>

            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--td-text)', lineHeight: 1.25 }}>
                {lang === 'hi' ? 'रेट कार्ड व बास्केट' : 'Rate Card & Cart'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--td-text-secondary)', marginTop: 3, lineHeight: 1.35 }}>
                {cartCount > 0
                  ? `${cartCount} items • $${cartTotal}`
                  : lang === 'hi'
                    ? 'कपड़े जोड़ें और अनुमान देखें'
                    : 'Estimate garments & wash loads'}
              </div>
            </div>
          </button>

          {/* Card 4: Subscribe & Save */}
          <button
            type="button"
            onClick={onOpenSubscribe}
            style={{
              ...glassCardStyle,
              padding: 12,
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
              border: '1px solid rgba(151, 201, 29, 0.45)',
              background:
                'linear-gradient(145deg, rgba(255, 253, 244, 0.95) 0%, rgba(238, 248, 214, 0.88) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #97C91D 0%, #5B8C11 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Crown size={18} />
              </div>
              <span
                style={{
                  fontSize: 9.5,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 99,
                  background: '#FFFFFF',
                  border: '1px solid var(--td-lime)',
                  color: 'var(--td-lime-deep)',
                }}
              >
                LIFETIME
              </span>
            </div>

            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--td-text)', lineHeight: 1.25 }}>
                Subscribe &amp; Save
              </div>
              <div style={{ fontSize: 11, color: 'var(--td-text-secondary)', marginTop: 3, lineHeight: 1.35 }}>
                {isFirstOrderEligible
                  ? '10% OFF • Member only'
                  : 'Member savings pass'}
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Local Service Trust & Contact Card (from Facebook Page) */}
      <section aria-label="Abetterlovelaundry Local Service Info" style={{ ...glassCardStyle, padding: 15 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 11,
            color: 'var(--td-lime-deep)',
            fontWeight: 800,
            fontSize: 13,
          }}
        >
          <ShieldCheck size={17} color="#0369A1" />
          <span>
            {lang === 'en'
              ? 'Abetterlovelaundry • Local Service'
              : 'Abetterlovelaundry • स्थानीय सेवा'}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 11 }}>
          {[
            { icon: MapPin, val: 'St. Pete', lbl: lang === 'en' ? 'Florida, US' : 'फ्लोरिडा, US' },
            { icon: Sparkles, val: 'Open', lbl: lang === 'en' ? 'Now' : 'अभी खुला' },
            { icon: Users, val: '24-48h', lbl: lang === 'en' ? 'Turnaround' : 'डिलीवरी' },
          ].map((stat) => (
            <div
              key={stat.lbl}
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(224,242,254,0.65) 100%)',
                border: '1px solid rgba(14, 165, 233, 0.25)',
                borderRadius: 14,
                padding: '10px 6px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--td-text)' }}>{stat.val}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                {stat.lbl}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            fontSize: 11.5,
            fontWeight: 600,
            color: 'var(--td-text-secondary)',
            paddingTop: 9,
            borderTop: '1px solid rgba(185, 212, 232, 0.65)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Star size={14} fill="#EC4899" color="#EC4899" />
            +1 727-601-2317
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Download size={14} color="#0369A1" />
            Abetterlovelaundry@gmail.com
          </span>
        </div>
      </section>
    </div>
  );
}
