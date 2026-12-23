import { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Zap,
  Truck,
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle2,
  AlertCircle,
  Tag,
  CalendarX,
  RefreshCw,
  Minus,
  Plus,
  Trash2,
  Check,
} from 'lucide-react';
import { PICKUP_DAYS, SERVICES } from '../data/tumbledryData';
import { ServiceIcon } from './BrandAssets';

const fmt = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function toIsoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getDayMeta(iso) {
  const preset = PICKUP_DAYS.find((d) => d.id === iso);
  if (preset) return preset;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const label = `${SHORT_DAYS[dt.getDay()]} ${d} ${SHORT_MONTHS[m - 1]}`;
  return {
    id: iso,
    label,
    labelHi: label,
    slots: ['9–11 AM', '4–6 PM'],
    disabled: false,
  };
}

export function SchedulePickupScreen({
  lang,
  strings,
  selectedServiceId,
  onSelectService,
  addresses,
  onAddAddress,
  cart,
  onUpdateCart,
  onClearCart,
  activeSubscription,
  isFirstOrderEligible,
  onBack,
  onOpenPriceList,
  onConfirmBooking,
  onRescheduleOrder,
  onCancelOrder,
  onViewOrders,
}) {
  const [serviceId, setServiceId] = useState(selectedServiceId || 'dry-clean');
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDayId, setSelectedDayId] = useState('2026-12-23');
  const [selectedSlot, setSelectedSlot] = useState('9–11 AM');
  const [deliveryMode, setDeliveryMode] = useState('standard');
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || '');
  const [addAddrOpen, setAddAddrOpen] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: 'Home', line1: '', city: 'Saint Petersburg, FL 33701' });
  const [applyFirstOrder, setApplyFirstOrder] = useState(isFirstOrderEligible);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [pickupNote, setPickupNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const dayObj = getDayMeta(selectedDayId);
  const minIso = '2026-12-23';

  const firstWeekday = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const calendarCells = [];
  for (let i = 0; i < firstWeekday; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);

  const goPrevMonth = () => {
    if (calYear === 2026 && calMonth <= 11) return;
    if (calMonth === 0) {
      setCalYear((y) => y - 1);
      setCalMonth(11);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (calMonth === 11) {
      setCalYear((y) => y + 1);
      setCalMonth(0);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const cartItems = Object.values(cart);
  const cartSubtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const serviceSummaryMap = {};
  for (const item of cartItems) {
    const sid = item.serviceId || service.id;
    const svcObj = SERVICES.find((s) => s.id === sid) || service;
    if (!serviceSummaryMap[sid]) {
      serviceSummaryMap[sid] = { service: svcObj, qty: 0, amount: 0 };
    }
    serviceSummaryMap[sid].qty += item.qty;
    serviceSummaryMap[sid].amount += item.price * item.qty;
  }
  const cartServiceEntries = Object.values(serviceSummaryMap);
  const hasBagItems = cartItems.length > 0;
  const selectedNotInBag =
    hasBagItems && selectedServiceId && !serviceSummaryMap[selectedServiceId]
      ? SERVICES.find((s) => s.id === selectedServiceId)
      : null;
  const displayServiceEntries = selectedNotInBag
    ? [...cartServiceEntries, { service: selectedNotInBag, qty: 0, amount: 0, selectedOnly: true }]
    : cartServiceEntries;

  const baseSubtotal = cartSubtotal > 0 ? Math.round(cartSubtotal * 100) / 100 : 35;
  const expressCharge = deliveryMode === 'express' ? Math.round(baseSubtotal * 0.66) : 0;
  const firstOrderDiscount = applyFirstOrder ? Math.round(baseSubtotal * 0.1 * 100) / 100 : 0;
  const subDiscount =
    !applyFirstOrder && activeSubscription
      ? Math.round(baseSubtotal * (activeSubscription.id === 'sub-platinum' ? 0.2 : 0.1) * 100) / 100
      : 0;
  const finalTotal = Math.max(
    0,
    Math.round((baseSubtotal + expressCharge - firstOrderDiscount - subDiscount) * 100) / 100
  );

  const handleDaySelect = (day) => {
    if (day.disabled) return;
    setSelectedDayId(day.id);
    setSelectedSlot(day.slots.length > 0 ? day.slots[0] : '');
    setCalendarOpen(false);
  };

  const handleConfirm = () => {
    if (!dayObj.slots.length || !selectedSlot) return;
    if (!hasBagItems && !pickupNote.trim()) return;
    const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
    const itemsSummary =
      cartItems.length > 0
        ? [
            cartItems.map((i) => `${i.qty}× ${i.name}`).join(', '),
            pickupNote.trim() ? `Note: ${pickupNote.trim()}` : '',
          ]
            .filter(Boolean)
            .join(' • ')
        : pickupNote.trim();

    const combinedServiceNames =
      displayServiceEntries.length > 1
        ? displayServiceEntries.map((e) => e.service.shortName.en).join(' + ')
        : displayServiceEntries.length === 1
          ? displayServiceEntries[0].service.name.en
          : service.name.en;

    const created = onConfirmBooking({
      serviceId: displayServiceEntries[0]?.service.id || service.id,
      serviceName: combinedServiceNames,
      itemsSummary,
      dateLabel: dayObj.label,
      slot: selectedSlot,
      deliverySpeed: deliveryMode === 'express' ? 'Express (24 hrs)' : 'Standard (48 hrs)',
      addressLabel: addr ? `${addr.label} • ${addr.line1}` : 'Default Address',
      totalAmount: finalTotal,
      paymentMethod:
        paymentMethod === 'digital'
          ? 'Apple / Google Pay'
          : paymentMethod === 'card'
            ? 'Debit / Credit Card'
            : 'Pay on Delivery',
      usedFirstOrder: applyFirstOrder,
    });
    setConfirmedOrder(created);
  };

  const labelStyle = {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: '#64748B',
  };

  const sectionDivider = {
    padding: '15px 0',
    borderBottom: '1.5px solid #D8E5F0',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  };

  // Confirmation View — Clean Receipt-Style Success Screen
  if (confirmedOrder) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          paddingTop: 6,
        }}
      >
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 22,
            padding: '26px 18px 20px',
            boxShadow: '0 10px 30px rgba(12, 74, 110, 0.08)',
            border: '1px solid rgba(185, 212, 232, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {/* Success Icon & Title */}
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 99,
                background: 'rgba(14, 165, 233, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 99,
                  background: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 16px rgba(2, 132, 199, 0.35)',
                }}
              >
                <Check size={26} strokeWidth={3} />
              </div>
            </div>

            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#0F2334' }}>
              Pickup Confirmed!
            </h2>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#0369A1',
                background: '#E0F2FE',
                padding: '3px 11px',
                borderRadius: 99,
              }}
            >
              Order #{confirmedOrder.id}
            </span>
          </div>

          {/* Receipt Summary Box */}
          <div
            style={{
              background: '#F6FAFD',
              borderRadius: 16,
              border: '1px solid #E2ECF5',
              padding: '14px 14px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
              fontSize: 12.5,
            }}
          >
            {[
              ['Service', confirmedOrder.serviceName],
              ['Items', confirmedOrder.itemsSummary],
              ['Pickup', `${confirmedOrder.dateLabel} · ${confirmedOrder.slot}`],
              ['Delivery', confirmedOrder.deliverySpeed],
              ['Payment', confirmedOrder.paymentMethod],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14 }}>
                <span style={{ color: '#64748B', fontWeight: 500, flexShrink: 0 }}>{k}</span>
                <strong style={{ color: '#0F2334', textAlign: 'right', lineHeight: 1.35 }}>{v}</strong>
              </div>
            ))}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 10,
                marginTop: 2,
                borderTop: '1.5px dashed #CBDCEB',
              }}
            >
              <span style={{ fontSize: 13.5, fontWeight: 800, color: '#0F2334' }}>Total</span>
              <span style={{ fontSize: 19, fontWeight: 800, color: '#0284C7' }}>
                {fmt(confirmedOrder.totalAmount)}
              </span>
            </div>
          </div>

          {/* Primary Action First, Clean Secondary Row Below */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="button"
              className="btn-primary"
              onClick={onViewOrders}
              style={{ width: '100%', minHeight: 44, borderRadius: 13, fontSize: 14 }}
            >
              Track in Orders
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                onClick={() => {
                  onRescheduleOrder(confirmedOrder.id);
                  setConfirmedOrder(null);
                }}
                style={{
                  minHeight: 38,
                  borderRadius: 11,
                  border: '1px solid #D8E5F0',
                  background: '#FFFFFF',
                  color: '#0F2334',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <RefreshCw size={13.5} /> Reschedule
              </button>
              <button
                type="button"
                onClick={() => {
                  onCancelOrder(confirmedOrder.id);
                  setConfirmedOrder(null);
                  onBack();
                }}
                style={{
                  minHeight: 38,
                  borderRadius: 11,
                  border: '1px solid #FECACA',
                  background: '#FFFFFF',
                  color: '#DC2626',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <CalendarX size={13.5} /> Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 22,
        padding: '4px 16px 18px',
        boxShadow: '0 8px 26px rgba(12, 74, 110, 0.06)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 1. Service */}
      <section style={sectionDivider}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={labelStyle}>{hasBagItems ? `Services (${displayServiceEntries.length})` : 'Service'}</span>
          <button
            type="button"
            onClick={onOpenPriceList}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#0284C7',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            + Add Items
          </button>
        </div>

        {hasBagItems ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {displayServiceEntries.map(({ service: svc, qty, amount, selectedOnly }) => (
              <div
                key={svc.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: '#F0F9FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ServiceIcon serviceId={svc.id} active size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0F2334' }}>{svc.name[lang]}</div>
                    <div style={{ fontSize: 11.5, color: '#64748B' }}>
                      {selectedOnly ? svc.turnaround[lang] : `${qty} ${qty === 1 ? 'item' : 'items'}`}
                    </div>
                  </div>
                </div>
                {!selectedOnly && <strong style={{ fontSize: 13.5, color: '#0F2334' }}>{fmt(amount)}</strong>}
              </div>
            ))}
          </div>
        ) : (
          <select
            value={serviceId}
            onChange={(e) => {
              setServiceId(e.target.value);
              onSelectService(e.target.value);
            }}
            style={{
              minHeight: 42,
              borderRadius: 12,
              border: 'none',
              background: '#F3F7FB',
              padding: '0 12px',
              fontWeight: 700,
              fontSize: 13.5,
              color: '#0F2334',
              cursor: 'pointer',
            }}
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name[lang]} · {svc.turnaround[lang]}
              </option>
            ))}
          </select>
        )}

        {/* Pickup Item Notes (always helpful for shop owner; required if bag is empty) */}
        <input
          type="text"
          value={pickupNote}
          onChange={(e) => setPickupNote(e.target.value)}
          placeholder={
            hasBagItems
              ? 'Note for pickup (e.g., delicate fabric, gate code)'
              : 'List items to pick up (e.g., 2 shirts, 1 coat) or tap + Add Items'
          }
          aria-label="Items note for shop owner"
          style={{
            width: '100%',
            minHeight: 38,
            padding: '0 12px',
            borderRadius: 11,
            border: !hasBagItems && !pickupNote.trim() ? '1.5px solid #F472B6' : 'none',
            background: !hasBagItems && !pickupNote.trim() ? '#FDF2F8' : '#F3F7FB',
            fontSize: 12.5,
            color: '#0F2334',
          }}
        />
      </section>

      {/* 2. Date & Time */}
      <section style={sectionDivider}>
        <span style={labelStyle}>When</span>

        <button
          type="button"
          onClick={() => setCalendarOpen((v) => !v)}
          aria-expanded={calendarOpen}
          style={{
            width: '100%',
            minHeight: 42,
            padding: '0 12px',
            borderRadius: 12,
            border: calendarOpen ? '1.5px solid #0284C7' : 'none',
            background: calendarOpen ? '#F0F9FF' : '#F3F7FB',
            color: '#0F2334',
            fontSize: 13.5,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Calendar size={15} color="#0284C7" />
            <span>{dayObj.label}, {calYear}</span>
          </span>
          <ChevronDown
            size={17}
            color="#64748B"
            style={{
              transform: calendarOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.18s ease',
            }}
          />
        </button>

        {calendarOpen && (
          <div style={{ padding: '6px 2px 4px', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <button
                type="button"
                onClick={goPrevMonth}
                disabled={calYear === 2026 && calMonth <= 11}
                aria-label="Previous month"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  border: 'none',
                  background: '#F3F7FB',
                  color: calYear === 2026 && calMonth <= 11 ? '#CBD5E1' : '#0F2334',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: calYear === 2026 && calMonth <= 11 ? 'not-allowed' : 'pointer',
                  padding: 0,
                }}
              >
                <ChevronLeft size={15} />
              </button>

              <span style={{ fontSize: 13, fontWeight: 800, color: '#0F2334' }}>
                {MONTH_NAMES[calMonth]} {calYear}
              </span>

              <button
                type="button"
                onClick={goNextMonth}
                aria-label="Next month"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 99,
                  border: 'none',
                  background: '#F3F7FB',
                  color: '#0F2334',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <ChevronRight size={15} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 4 }}>
              {DAY_HEADERS.map((wd, idx) => (
                <div key={`${wd}-${idx}`} style={{ textAlign: 'center', fontSize: 10.5, fontWeight: 700, color: '#94A3B8', padding: '2px 0' }}>
                  {wd}
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px 0' }}>
              {calendarCells.map((dayNum, idx) => {
                if (!dayNum) return <div key={`e-${idx}`} />;
                const iso = toIsoDate(calYear, calMonth, dayNum);
                const meta = getDayMeta(iso);
                const isPast = iso < minIso;
                const isDisabled = isPast || meta.disabled;
                const isFull = !isDisabled && meta.slots.length === 0;
                const isSelected = iso === selectedDayId;

                return (
                  <div key={iso} style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleDaySelect(meta)}
                      style={{
                        position: 'relative',
                        width: 32,
                        height: 32,
                        borderRadius: 99,
                        border: 'none',
                        background: isSelected ? '#0284C7' : 'transparent',
                        color: isSelected
                          ? '#FFFFFF'
                          : isDisabled
                            ? '#CBD5E1'
                            : isFull
                              ? '#BE185D'
                              : '#0F2334',
                        fontSize: 12.5,
                        fontWeight: isSelected ? 800 : 600,
                        cursor: isDisabled ? 'not-allowed' : 'pointer',
                        padding: 0,
                      }}
                    >
                      {dayNum}
                      {isFull && !isSelected && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 3,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 3.5,
                            height: 3.5,
                            borderRadius: 99,
                            background: '#EC4899',
                          }}
                        />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Time Slot Segmented Pills */}
        {dayObj.slots.length === 0 ? (
          <div
            role="status"
            style={{
              padding: '9px 12px',
              borderRadius: 11,
              background: '#FDF2F8',
              color: '#BE185D',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <AlertCircle size={14} />
            <span>{strings.noSlots}</span>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 4,
              padding: 4,
              borderRadius: 12,
              background: '#F3F7FB',
            }}
          >
            {dayObj.slots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  style={{
                    minHeight: 34,
                    borderRadius: 9,
                    border: 'none',
                    background: active ? '#FFFFFF' : 'transparent',
                    color: active ? '#0284C7' : '#64748B',
                    fontWeight: active ? 800 : 600,
                    fontSize: 12.5,
                    boxShadow: active ? '0 2px 8px rgba(12, 74, 110, 0.08)' : 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    cursor: 'pointer',
                  }}
                >
                  <Clock size={13} />
                  {slot}
                </button>
              );
            })}
          </div>
        )}

        {/* Delivery Speed Segmented */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
            padding: 4,
            borderRadius: 12,
            background: '#F3F7FB',
          }}
        >
          <button
            type="button"
            onClick={() => setDeliveryMode('standard')}
            style={{
              minHeight: 36,
              borderRadius: 9,
              border: 'none',
              background: deliveryMode === 'standard' ? '#FFFFFF' : 'transparent',
              color: deliveryMode === 'standard' ? '#0F2334' : '#64748B',
              boxShadow: deliveryMode === 'standard' ? '0 2px 8px rgba(12, 74, 110, 0.08)' : 'none',
              fontSize: 12,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <Truck size={13} color={deliveryMode === 'standard' ? '#0284C7' : '#64748B'} />
            Standard · Free
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMode('express')}
            style={{
              minHeight: 36,
              borderRadius: 9,
              border: 'none',
              background: deliveryMode === 'express' ? '#FFFFFF' : 'transparent',
              color: deliveryMode === 'express' ? '#BE185D' : '#64748B',
              boxShadow: deliveryMode === 'express' ? '0 2px 8px rgba(190, 24, 93, 0.1)' : 'none',
              fontSize: 12,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <Zap size={13} color={deliveryMode === 'express' ? '#DB2777' : '#64748B'} />
            Express · +{fmt(Math.round(baseSubtotal * 0.66))}
          </button>
        </div>
      </section>

      {/* 3. Address */}
      <section style={sectionDivider}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={labelStyle}>Pickup Address</span>
          {onAddAddress && (
            <button
              type="button"
              onClick={() => setAddAddrOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#0284C7',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              + Add Address
            </button>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {addresses.map((addr) => {
            const active = addr.id === selectedAddressId;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => setSelectedAddressId(addr.id)}
                style={{
                  textAlign: 'left',
                  padding: '9px 10px',
                  borderRadius: 12,
                  border: 'none',
                  background: active ? '#F0F9FF' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <MapPin size={16} color={active ? '#0284C7' : '#94A3B8'} style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0F2334' }}>{addr.label}</div>
                    <div
                      style={{
                        fontSize: 11.5,
                        color: '#64748B',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {addr.line1}, {addr.city}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 99,
                    border: active ? 'none' : '1.5px solid #CBD5E1',
                    background: active ? '#0284C7' : 'transparent',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {active && <Check size={11} strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Bag Items (only if added) + Promo + Receipt Summary */}
      <section style={sectionDivider}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={labelStyle}>Summary</span>
          {cartItems.length > 0 && onClearCart && (
            <button
              type="button"
              onClick={onClearCart}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#DC2626',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Clear bag
            </button>
          )}
        </div>

        {cartItems.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '6px 0',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#0F2334' }}>{item.name}</div>
                  <div style={{ fontSize: 11.5, color: '#64748B' }}>
                    {fmt(item.price)} × {item.qty}
                  </div>
                </div>
                {onUpdateCart && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={() => onUpdateCart(item, item.qty - 1)}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        border: 'none',
                        background: '#F3F7FB',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 16, textAlign: 'center', fontSize: 12, fontWeight: 800 }}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateCart(item, item.qty + 1)}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        border: 'none',
                        background: '#E0F2FE',
                        color: '#0369A1',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateCart(item, 0)}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        border: 'none',
                        background: '#FEF2F2',
                        color: '#DC2626',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {isFirstOrderEligible && (
          <button
            type="button"
            onClick={() => setApplyFirstOrder((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 11px',
              borderRadius: 11,
              border: 'none',
              background: applyFirstOrder ? '#FDF2F8' : '#F3F7FB',
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: applyFirstOrder ? '#BE185D' : '#475569' }}>
              <Tag size={13} /> MEMBER10 · 10% OFF
            </span>
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 6,
                background: applyFirstOrder ? '#DB2777' : '#CBD5E1',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {applyFirstOrder && <Check size={11} strokeWidth={3} />}
            </span>
          </button>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#64748B' }}>Subtotal</span>
            <span style={{ fontWeight: 700, color: '#0F2334' }}>{fmt(baseSubtotal)}</span>
          </div>
          {expressCharge > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#BE185D' }}>
              <span>Express (24 hrs)</span>
              <span style={{ fontWeight: 700 }}>+{fmt(expressCharge)}</span>
            </div>
          )}
          {firstOrderDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0284C7' }}>
              <span>Member 10% Off</span>
              <span style={{ fontWeight: 700 }}>-{fmt(firstOrderDiscount)}</span>
            </div>
          )}
          {subDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0284C7' }}>
              <span>Member Pass</span>
              <span style={{ fontWeight: 700 }}>-{fmt(subDiscount)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #D8E5F0', fontSize: 15.5, fontWeight: 800 }}>
            <span>Total</span>
            <span style={{ color: '#0284C7' }}>{fmt(finalTotal)}</span>
          </div>
        </div>
      </section>

      {/* 5. Payment Method */}
      <section style={{ ...sectionDivider, borderBottom: 'none', paddingBottom: 14 }}>
        <span style={labelStyle}>Payment</span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 4,
            padding: 4,
            borderRadius: 12,
            background: '#F3F7FB',
          }}
        >
          {[
            { id: 'card', label: 'Card', icon: CreditCard },
            { id: 'digital', label: 'Pay', icon: Smartphone },
            { id: 'cod', label: 'Cash', icon: Banknote },
          ].map((pm) => {
            const Icon = pm.icon;
            const active = paymentMethod === pm.id;
            return (
              <button
                key={pm.id}
                type="button"
                onClick={() => setPaymentMethod(pm.id)}
                style={{
                  minHeight: 36,
                  borderRadius: 9,
                  border: 'none',
                  background: active ? '#FFFFFF' : 'transparent',
                  color: active ? '#0284C7' : '#64748B',
                  boxShadow: active ? '0 2px 8px rgba(12, 74, 110, 0.08)' : 'none',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                <Icon size={14} />
                {pm.label}
              </button>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        className="btn-primary"
        disabled={!dayObj.slots.length || !selectedSlot || (!hasBagItems && !pickupNote.trim())}
        onClick={handleConfirm}
        style={{ width: '100%', minHeight: 46, borderRadius: 14, fontSize: 14.5 }}
      >
        {!hasBagItems && !pickupNote.trim()
          ? 'Add Items or Enter Note'
          : `Confirm Pickup · ${fmt(finalTotal)}`}
      </button>

      {/* Add Address Bottom Sheet */}
      {addAddrOpen && (
        <div className="sheet-backdrop" onClick={() => setAddAddrOpen(false)}>
          <form
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (!newAddr.line1.trim() || !newAddr.city.trim()) return;
              const created = onAddAddress({
                label: newAddr.label.trim() || 'Other',
                line1: newAddr.line1.trim(),
                city: newAddr.city.trim(),
              });
              if (created?.id) setSelectedAddressId(created.id);
              setNewAddr({ label: 'Home', line1: '', city: 'Saint Petersburg, FL 33701' });
              setAddAddrOpen(false);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <h2 style={{ margin: '0 0 2px', fontSize: 17, fontWeight: 800 }}>Add Pickup Address</h2>
            <input
              type="text"
              required
              value={newAddr.label}
              onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
              placeholder="Label (e.g., Home, Work, Condo)"
              style={{ minHeight: 42, padding: '0 12px', borderRadius: 11, border: '1.5px solid var(--td-border-strong)', fontSize: 13.5 }}
            />
            <input
              type="text"
              required
              value={newAddr.line1}
              onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
              placeholder="Street address / Apt"
              style={{ minHeight: 42, padding: '0 12px', borderRadius: 11, border: '1.5px solid var(--td-border-strong)', fontSize: 13.5 }}
            />
            <input
              type="text"
              required
              value={newAddr.city}
              onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
              placeholder="City, State ZIP"
              style={{ minHeight: 42, padding: '0 12px', borderRadius: 11, border: '1.5px solid var(--td-border-strong)', fontSize: 13.5 }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 8, marginTop: 4 }}>
              <button type="button" className="btn-secondary" style={{ minHeight: 40 }} onClick={() => setAddAddrOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" style={{ minHeight: 40 }}>
                Save &amp; Select
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
