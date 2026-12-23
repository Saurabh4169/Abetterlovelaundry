import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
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
  ShoppingBag,
} from 'lucide-react';
import { PICKUP_DAYS, SERVICES } from '../data/tumbledryData';
import { ServiceIcon } from './BrandAssets';

export function SchedulePickupScreen({
  lang,
  strings,
  selectedServiceId,
  onSelectService,
  addresses,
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
  const [selectedDayId, setSelectedDayId] = useState(PICKUP_DAYS[0].id);
  const [selectedSlot, setSelectedSlot] = useState('4–6 PM');
  const [deliveryMode, setDeliveryMode] = useState('standard'); // 'standard' | 'express'
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || '');
  const [applyFirstOrder, setApplyFirstOrder] = useState(isFirstOrderEligible);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const dayObj = PICKUP_DAYS.find((d) => d.id === selectedDayId) || PICKUP_DAYS[0];
  const cartItems = Object.values(cart);
  const cartSubtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Aggregate distinct services present in Tumble Bag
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
  // Also include the explicitly selected service if it isn't already represented in the bag
  const selectedNotInBag =
    hasBagItems && selectedServiceId && !serviceSummaryMap[selectedServiceId]
      ? SERVICES.find((s) => s.id === selectedServiceId)
      : null;
  const displayServiceEntries = selectedNotInBag
    ? [
        ...cartServiceEntries,
        { service: selectedNotInBag, qty: 0, amount: 0, selectedOnly: true },
      ]
    : cartServiceEntries;
  // Base estimate uses cart total or a realistic minimum pickup estimate when basket is empty
  const baseSubtotal = cartSubtotal > 0 ? cartSubtotal : 35;
  const expressCharge = deliveryMode === 'express' ? Math.round(baseSubtotal * 0.66) : 0;
  const firstOrderDiscount = applyFirstOrder ? Math.round(baseSubtotal * 0.1 * 100) / 100 : 0;
  const subDiscount =
    !applyFirstOrder && activeSubscription
      ? Math.round(baseSubtotal * (activeSubscription.id === 'sub-platinum' ? 0.2 : 0.1) * 100) / 100
      : 0;
  const finalTotal = Math.max(0, baseSubtotal + expressCharge - firstOrderDiscount - subDiscount);

  const handleDaySelect = (day) => {
    if (day.disabled) return;
    setSelectedDayId(day.id);
    if (day.slots.length > 0) {
      setSelectedSlot(day.slots[0]);
    } else {
      setSelectedSlot('');
    }
  };

  const handleConfirm = () => {
    if (!dayObj.slots.length || !selectedSlot) return;
    const addr = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
    const itemsSummary =
      cartItems.length > 0
        ? cartItems.map((i) => `${i.qty}× ${i.name}`).join(', ')
        : `${service.name.en} (Estimated Bag)`;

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
      deliverySpeed:
        deliveryMode === 'express' ? 'Express Delivery (+66%)' : 'Standard delivery',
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

  // Confirmation Screen (Improvement #9)
  if (confirmedOrder) {
    return (
      <div className="card" style={{ padding: '22px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 99,
              background: 'var(--td-lime-soft)',
              color: 'var(--td-lime-dark)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}
          >
            <CheckCircle2 size={32} />
          </div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--td-text)' }}>
            {lang === 'en' ? 'Pickup Scheduled!' : 'पिकअप शेड्यूल हो गया!'}
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--td-text-secondary)' }}>
            {lang === 'en' ? 'Order ID:' : 'ऑर्डर आईडी:'} <strong>{confirmedOrder.id}</strong>
          </p>
        </div>

        <div
          style={{
            background: 'var(--td-surface-alt)',
            border: '1px solid var(--td-border)',
            borderRadius: 14,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: 13,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Service</span>
            <strong>{confirmedOrder.serviceName}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Pickup Slot</span>
            <strong>
              {confirmedOrder.dateLabel}, {confirmedOrder.slot}
            </strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Delivery</span>
            <strong>{confirmedOrder.deliverySpeed}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Estimated Total</span>
            <strong style={{ color: 'var(--td-lime-dark)' }}>${confirmedOrder.totalAmount}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Payment</span>
            <strong style={{ textAlign: 'right' }}>{confirmedOrder.paymentMethod}</strong>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              onRescheduleOrder(confirmedOrder.id);
              setConfirmedOrder(null);
            }}
          >
            <RefreshCw size={15} />
            {lang === 'en' ? 'Reschedule' : 'समय बदलें'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ color: 'var(--td-danger)', borderColor: '#FECACA' }}
            onClick={() => {
              onCancelOrder(confirmedOrder.id);
              setConfirmedOrder(null);
              onBack();
            }}
          >
            <CalendarX size={15} />
            {lang === 'en' ? 'Cancel Pickup' : 'पिकअप रद्द करें'}
          </button>
        </div>

        <button type="button" className="btn-primary" onClick={onViewOrders} style={{ width: '100%' }}>
          {lang === 'en' ? 'Track Order in Orders' : 'ऑर्डर्स में ट्रैक करें'}
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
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
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>{strings.schedulePickup}</h1>
        </div>
      </div>

      {/* Service Selection — dynamically shows all services in Tumble Bag */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--td-text-secondary)' }}>
            {hasBagItems
              ? lang === 'en'
                ? `Services Selected (${displayServiceEntries.length})`
                : `चयनित सेवाएं (${displayServiceEntries.length})`
              : lang === 'en'
                ? 'Service Type'
                : 'सेवा प्रकार'}
          </span>
          {hasBagItems && (
            <button
              type="button"
              onClick={onOpenPriceList}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--td-lime-dark)',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              + Add Services
            </button>
          )}
        </div>

        {hasBagItems ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {displayServiceEntries.map(({ service: svc, qty, amount, selectedOnly }) => (
              <div
                key={svc.id}
                style={{
                  flex: '1 1 140px',
                  padding: '9px 10px',
                  borderRadius: 13,
                  border: '1.5px solid var(--td-lime)',
                  background: 'var(--td-lime-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ServiceIcon serviceId={svc.id} active size={22} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--td-lime-deep)' }}>
                    {svc.name[lang]}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                    {selectedOnly
                      ? `Selected • ${svc.turnaround[lang]}`
                      : `${qty} ${qty === 1 ? 'item' : 'items'} • $${amount} • ${svc.turnaround[lang]}`}
                  </div>
                </div>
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
              minHeight: 44,
              borderRadius: 12,
              border: '1.5px solid var(--td-border-strong)',
              padding: '0 12px',
              fontWeight: 700,
              fontSize: 14,
              background: 'var(--td-surface-alt)',
              color: 'var(--td-text)',
            }}
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name[lang]} ({svc.turnaround[lang]})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Date Tabs (Improvement #8: disabled days clearly marked) */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800 }}>
          <Calendar size={16} color="#3F6212" />
          <span>{lang === 'en' ? 'Pickup Date' : 'पिकअप की तारीख'}</span>
        </div>

        <div className="no-scrollbar" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {PICKUP_DAYS.map((day) => {
            const isActive = day.id === selectedDayId;
            return (
              <button
                key={day.id}
                type="button"
                disabled={day.disabled}
                onClick={() => handleDaySelect(day)}
                style={{
                  flex: '0 0 auto',
                  minWidth: 96,
                  minHeight: 54,
                  padding: '8px 10px',
                  borderRadius: 13,
                  border: isActive
                    ? '2px solid var(--td-lime-dark)'
                    : '1.5px solid var(--td-border)',
                  background: day.disabled
                    ? '#F1F5F0'
                    : isActive
                      ? 'var(--td-lime-soft)'
                      : '#FFFFFF',
                  color: day.disabled
                    ? '#64748B'
                    : isActive
                      ? 'var(--td-lime-deep)'
                      : 'var(--td-text)',
                  opacity: day.disabled ? 0.65 : 1,
                  cursor: day.disabled ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 800 }}>
                  {lang === 'hi' ? day.labelHi : day.label}
                </span>
                <span style={{ fontSize: 10, fontWeight: 700, color: day.disabled ? '#DC2626' : 'var(--td-text-secondary)' }}>
                  {day.disabled
                    ? strings.unavailableDay
                    : day.slots.length === 0
                      ? '0 slots'
                      : `${day.slots.length} slots`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Time Slots or "No slots available" (Improvement #8) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800, marginTop: 4 }}>
          <Clock size={16} color="#3F6212" />
          <span>{lang === 'en' ? 'Time Slot' : 'समय स्लॉट'}</span>
        </div>

        {dayObj.slots.length === 0 ? (
          <div
            role="status"
            style={{
              padding: '12px',
              borderRadius: 12,
              background: 'var(--td-amber-soft)',
              border: '1px solid #FDE68A',
              color: 'var(--td-amber-dark)',
              fontSize: 13,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <AlertCircle size={16} />
            <span>{strings.noSlots}</span>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {dayObj.slots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  style={{
                    minHeight: 46,
                    borderRadius: 12,
                    border: active ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                    background: active ? 'var(--td-lime-soft)' : '#FFFFFF',
                    color: active ? 'var(--td-lime-deep)' : 'var(--td-text)',
                    fontWeight: 800,
                    fontSize: 13.5,
                    cursor: 'pointer',
                  }}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        )}

        {/* Delivery Speed: "Standard delivery" instead of "NA" (Improvement #8) */}
        <div style={{ fontSize: 13.5, fontWeight: 800, marginTop: 4 }}>
          {lang === 'en' ? 'Delivery Speed' : 'डिलीवरी विकल्प'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            onClick={() => setDeliveryMode('standard')}
            style={{
              minHeight: 54,
              padding: '8px 10px',
              borderRadius: 13,
              border: deliveryMode === 'standard' ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
              background: deliveryMode === 'standard' ? 'var(--td-lime-soft)' : '#FFFFFF',
              color: 'var(--td-text)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              gap: 2,
              cursor: 'pointer',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 800 }}>
              <Truck size={14} color="#3F6212" />
              {strings.standardDelivery}
            </span>
            <span style={{ fontSize: 11, color: 'var(--td-text-secondary)' }}>48 hrs • Free</span>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMode('express')}
            style={{
              minHeight: 54,
              padding: '8px 10px',
              borderRadius: 13,
              border: deliveryMode === 'express' ? '2px solid #D97706' : '1.5px solid var(--td-border)',
              background: deliveryMode === 'express' ? 'var(--td-amber-soft)' : '#FFFFFF',
              color: 'var(--td-text)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              gap: 2,
              cursor: 'pointer',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 800 }}>
              <Zap size={14} color="#B45309" />
              {strings.expressDelivery}
            </span>
            <span style={{ fontSize: 11, color: 'var(--td-amber-dark)', fontWeight: 600 }}>
              Priority +${Math.round(baseSubtotal * 0.66)}
            </span>
          </button>
        </div>
      </div>

      {/* Pickup Address */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800 }}>
          <MapPin size={16} color="#3F6212" />
          <span>{lang === 'en' ? 'Pickup Address' : 'पिकअप पता'}</span>
        </div>
        {addresses.map((addr) => {
          const active = addr.id === selectedAddressId;
          return (
            <button
              key={addr.id}
              type="button"
              onClick={() => setSelectedAddressId(addr.id)}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 12,
                border: active ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                background: active ? 'var(--td-lime-soft)' : '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--td-text)' }}>{addr.label}</div>
              <div style={{ fontSize: 12, color: 'var(--td-text-secondary)', marginTop: 2 }}>
                {addr.line1}, {addr.city}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tumble Bag & Price Estimate (review/remove items before final payment) */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 800 }}>
            <ShoppingBag size={16} color="#3F6212" />
            <span>{lang === 'en' ? 'Tumble Bag & Estimate' : 'टम्बल बैग व अनुमान'}</span>
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {cartItems.length > 0 && onClearCart && (
              <button
                type="button"
                onClick={onClearCart}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#DC2626',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onOpenPriceList}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--td-lime-dark)',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {cartItems.length > 0 ? '+ Add More' : '+ Add Specific Items'}
            </button>
          </div>
        </div>

        {cartItems.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  background: 'var(--td-surface-alt)',
                  border: '1px solid var(--td-border)',
                  borderRadius: 11,
                  padding: '8px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--td-text)' }}>
                      {item.name}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '1px 7px',
                        borderRadius: 99,
                        background: 'var(--td-lime-soft)',
                        color: 'var(--td-lime-deep)',
                      }}
                    >
                      {item.serviceName || SERVICES.find((s) => s.id === item.serviceId)?.shortName.en || 'Dry Clean'}
                    </span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--td-text-secondary)', marginTop: 2 }}>
                    ${item.price} × {item.qty} = <strong>${item.price * item.qty}</strong>
                  </div>
                </div>

                {onUpdateCart && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name}`}
                      onClick={() => onUpdateCart(item, item.qty - 1)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        border: '1px solid var(--td-border-strong)',
                        background: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 16, textAlign: 'center', fontSize: 12.5, fontWeight: 800 }}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name}`}
                      onClick={() => onUpdateCart(item, item.qty + 1)}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        border: '1px solid var(--td-lime)',
                        background: 'var(--td-lime-soft)',
                        color: '#3F6212',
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
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onUpdateCart(item, 0)}
                      style={{
                        width: 30,
                        height: 28,
                        borderRadius: 8,
                        border: '1px solid #FECACA',
                        background: '#FEF2F2',
                        color: '#DC2626',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: 12.5, color: 'var(--td-text-secondary)' }}>
            {lang === 'en'
              ? 'Sample estimate — final bill confirmed at pickup.'
              : 'अनुमानित बैग राशि दिख रही है।'}
          </div>
        )}

        {isFirstOrderEligible && (
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 11px',
              borderRadius: 11,
              background: 'var(--td-lime-soft)',
              border: '1px solid var(--td-lime)',
              cursor: 'pointer',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 800, color: 'var(--td-lime-deep)' }}>
              <Tag size={14} />
              MEMBER10 (10% OFF — Member Only)
            </span>
            <input
              type="checkbox"
              checked={applyFirstOrder}
              onChange={(e) => setApplyFirstOrder(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: '#3F6212' }}
            />
          </label>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--td-text-secondary)' }}>Garment Subtotal</span>
            <strong>${baseSubtotal}</strong>
          </div>
          {expressCharge > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--td-amber-dark)' }}>
              <span>Express Delivery (+66%)</span>
              <strong>+${expressCharge}</strong>
            </div>
          )}
          {firstOrderDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--td-success)' }}>
              <span>Member Discount (10%)</span>
              <strong>-${firstOrderDiscount}</strong>
            </div>
          )}
          {subDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--td-success)' }}>
              <span>Subscribe &amp; Save Discount</span>
              <strong>-${subDiscount}</strong>
            </div>
          )}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: 8,
              borderTop: '1px solid var(--td-border)',
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            <span>{lang === 'en' ? 'Estimated Payable' : 'अनुमानित देय राशि'}</span>
            <span style={{ color: 'var(--td-lime-dark)' }}>${finalTotal}</span>
          </div>
        </div>
      </div>

      {/* Payment Method (Improvement #5) */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 13.5, fontWeight: 800 }}>
          {lang === 'en' ? 'Payment Method' : 'भुगतान का तरीका'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
            { id: 'digital', label: 'Apple / Google Pay', icon: Smartphone },
            { id: 'cod', label: 'Pay on Delivery', icon: Banknote },
          ].map((pm) => {
            const Icon = pm.icon;
            const active = paymentMethod === pm.id;
            return (
              <button
                key={pm.id}
                type="button"
                onClick={() => setPaymentMethod(pm.id)}
                style={{
                  minHeight: 46,
                  padding: '8px 10px',
                  borderRadius: 12,
                  border: active ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                  background: active ? 'var(--td-lime-soft)' : '#FFFFFF',
                  color: 'var(--td-text)',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Icon size={16} color={active ? '#0369A1' : '#435A6E'} />
                <span>{pm.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="btn-primary"
        disabled={!dayObj.slots.length || !selectedSlot}
        onClick={handleConfirm}
        style={{ width: '100%' }}
      >
        {lang === 'en' ? `Confirm Pickup • $${finalTotal}` : `पिकअप कन्फर्म करें • $${finalTotal}`}
      </button>
    </div>
  );
}
