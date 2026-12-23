import { useState } from 'react';
import {
  ArrowLeft,
  X,
  Camera,
  ShieldCheck,
  Pencil,
  Phone,
  Mail,
  Home,
  Tag,
  CalendarPlus,
  Clock,
  ClipboardList,
  ReceiptText,
  Globe,
  MessageSquare,
  MessageCircle,
  HelpCircle,
  Search,
  Settings,
  LogOut,
  ChevronRight,
  MapPin,
  Plus,
  Trash2,
  Gift,
  Copy,
  Share2,
  Info,
  AlertTriangle,
  Send,
  ImagePlus,
  Check,
  CreditCard,
  Crown,
} from 'lucide-react';

const INFO_DOCS = {
  terms: {
    title: 'Terms & Conditions',
    body: 'Abetterlovelaundry inspects garments prior to washing, ironing, and folding. Delicate trims and specialty items are handled with extra care. For questions call +1 727-601-2317.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'Your phone number, email (Abetterlovelaundry@gmail.com), pickup addresses, and order history are used solely for scheduling pickups, delivery updates, and customer support.',
  },
  about: {
    title: 'About Abetterlovelaundry',
    body: 'Abetterlovelaundry is a local laundry service in Saint Petersburg, FL. We pick up, wash, dry, fold and deliver with genuine care for homes, families, and local businesses.',
  },
  faqs: {
    title: 'Frequently Asked Questions',
    body: '• Services: Pick up, wash, dry, fold, ironing, and dry clean.\n• Turnaround: Standard delivery is 24–48 hrs; Express (+66%) priority available.\n• Contact: Call +1 727-601-2317 or email Abetterlovelaundry@gmail.com.',
  },
};

export function ProfileScreen({
  lang,
  onSetLang,
  openedFromHeader,
  onCloseFromHeader,
  profile,
  onUpdateProfile,
  activeSubscription,
  ordersCount,
  enquiries = [],
  onSubmitEnquiry,
  addresses,
  onAddAddress,
  onEditAddress,
  onDeleteAddress,
  onNavigateHome,
  onNavigateOffers,
  onNavigateRequestPickup,
  onNavigateMyRequests,
  onNavigateMyOrders,
  onNavigatePayNow,
  onNavigatePriceList,
  onOpenLiveChat,
  onOpenTrackEnquiry,
  onCallSupport,
  onShowToast,
  onLogout,
  onDeleteAccount,
}) {
  const [activeSheet, setActiveSheet] = useState(null); // null | 'editProfile' | 'membership' | 'language' | 'enquiry' | 'contact' | 'settings' | 'logout' | 'deleteAccount'
  const [profileDraft, setProfileDraft] = useState(profile);
  const [avatarUrl, setAvatarUrl] = useState(null);

  // Saved address form inside Settings
  const [addrModal, setAddrModal] = useState(null);
  const [addrForm, setAddrForm] = useState({ label: 'Home', line1: '', city: '', landmark: '' });

  // Enquiry state
  const [enquiryType, setEnquiryType] = useState('Bulk / Commercial Laundry');
  const [enquiryCity, setEnquiryCity] = useState('Saint Petersburg, FL');
  const [enquiryNotes, setEnquiryNotes] = useState('');

  // Contact Us state
  const [queryType, setQueryType] = useState('Order Status');
  const [message, setMessage] = useState('');
  const [photoName, setPhotoName] = useState('');

  // About Us doc modal inside Settings
  const [docKey, setDocKey] = useState(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const initial = (profile.name || 'A').trim().charAt(0).toUpperCase();
  const primaryAddressText =
    profile.addressSubtitle ||
    (addresses[0]
      ? `${addresses[0].line1}, ${addresses[0].city}`
      : '420 Central Ave, Apt 3B, Saint Petersburg, FL 33701');

  const activityRows = [
    {
      id: 'offers',
      title: lang === 'en' ? 'Promotion & Offers' : 'प्रमोशन और ऑफ़र',
      icon: Tag,
      tileBg: '#FCE7F3',
      iconColor: '#BE185D',
      onClick: onNavigateOffers,
    },
    {
      id: 'request-pickup',
      title: lang === 'en' ? 'Request Pickup' : 'पिकअप अनुरोध',
      icon: CalendarPlus,
      tileBg: '#DBEAFE',
      iconColor: '#1D4ED8',
      onClick: onNavigateRequestPickup,
    },
    {
      id: 'my-orders',
      title: lang === 'en' ? 'My Orders' : 'मेरे ऑर्डर्स',
      icon: ClipboardList,
      tileBg: '#DCFCE7',
      iconColor: '#15803D',
      count: ordersCount,
      onClick: onNavigateMyOrders,
    },
    {
      id: 'price-list',
      title: lang === 'en' ? 'Price List' : 'रेट सूची',
      icon: ReceiptText,
      tileBg: '#E0F2FE',
      iconColor: '#0369A1',
      onClick: onNavigatePriceList,
    },
  ];

  const preferenceRows = [
    {
      id: 'live-chat',
      title: lang === 'en' ? 'Live Chat Support' : 'लाइव चैट सहायता',
      icon: MessageCircle,
      tileBg: '#DCFCE7',
      iconColor: '#15803D',
      rightText: lang === 'en' ? 'Online' : 'ऑनलाइन',
      onClick: onOpenLiveChat,
    },
    {
      id: 'call-support',
      title: lang === 'en' ? 'Call Support' : 'कॉल सहायता',
      icon: Phone,
      tileBg: '#FFEDD5',
      iconColor: '#C2410C',
      rightText: '+1 727-601-2317',
      onClick: onCallSupport,
    },
    {
      id: 'enquiry',
      title: lang === 'en' ? 'Enquiry' : 'पूछताछ (Enquiry)',
      icon: HelpCircle,
      tileBg: '#E0F2FE',
      iconColor: '#0369A1',
      onClick: () => setActiveSheet('enquiry'),
    },
    {
      id: 'track-enquiry',
      title: lang === 'en' ? 'Track Enquiry' : 'पूछताछ ट्रैक करें',
      icon: Search,
      tileBg: '#ECFCCB',
      iconColor: '#3F6212',
      count: enquiries.length,
      onClick: onOpenTrackEnquiry,
    },
    {
      id: 'language',
      title: lang === 'en' ? 'Language' : 'भाषा',
      icon: Globe,
      tileBg: '#DBEAFE',
      iconColor: '#1D4ED8',
      rightText: lang === 'en' ? 'English' : 'हिन्दी',
      onClick: () => setActiveSheet('language'),
    },
    {
      id: 'contact',
      title: lang === 'en' ? 'Contact Us' : 'संपर्क करें',
      icon: MessageSquare,
      tileBg: '#ECFCCB',
      iconColor: '#3F6212',
      onClick: () => setActiveSheet('contact'),
    },
    {
      id: 'settings',
      title: lang === 'en' ? 'Settings' : 'सेटिंग्स',
      icon: Settings,
      tileBg: '#F3E8FF',
      iconColor: '#7E22CE',
      onClick: () => setActiveSheet('settings'),
    },
    {
      id: 'logout',
      title: lang === 'en' ? 'Logout' : 'लॉग आउट',
      icon: LogOut,
      tileBg: '#FEE2E2',
      iconColor: '#DC2626',
      isDanger: true,
      onClick: () => setActiveSheet('logout'),
    },
  ];

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!addrForm.line1.trim() || !addrForm.city.trim()) return;
    if (addrModal.mode === 'add') {
      onAddAddress(addrForm);
    } else {
      onEditAddress(addrModal.id, addrForm);
    }
    setAddrModal(null);
  };

  const handleSubmitEnquiry = (e) => {
    e.preventDefault();
    if (!enquiryNotes.trim()) {
      onShowToast('Please enter your enquiry details.');
      return;
    }
    onSubmitEnquiry({
      category: enquiryType,
      city: enquiryCity,
      notes: enquiryNotes.trim(),
    });
    setEnquiryNotes('');
    setActiveSheet(null);
    onOpenTrackEnquiry();
  };

  const handleSendQuery = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      onShowToast('Please write a message before sending.');
      return;
    }
    onShowToast(`Query sent (${queryType}). Ticket #ABL-${Math.floor(1000 + Math.random() * 9000)}`);
    setMessage('');
    setPhotoName('');
    setActiveSheet(null);
  };

  const handleCopyReferral = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('BETTERLOVE10').catch(() => { });
    }
    onShowToast('Referral code BETTERLOVE10 copied! Share to earn $10 off.');
  };

  const sectionLabelStyle = {
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#64748B',
    margin: '4px 4px 0',
  };

  const listCardStyle = {
    background: '#FFFFFF',
    borderRadius: 22,
    border: '1px solid var(--td-border)',
    boxShadow: 'var(--td-shadow-sm)',
    overflow: 'hidden',
  };

  return (
    <div className="profile-enter" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Back / Close Bar when opened from the header avatar */}
      {openedFromHeader && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={onCloseFromHeader}
            aria-label="Back to previous screen"
            style={{
              minHeight: 40,
              padding: '0 12px',
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              color: 'var(--td-text)',
              fontSize: 13,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={16} />
            <span>{lang === 'en' ? 'Back' : 'वापस'}</span>
          </button>

          <button
            type="button"
            onClick={onCloseFromHeader}
            aria-label="Close Profile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              color: 'var(--td-text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Top Profile Card — Flagship Brand Gradient Hero */}
      <section
        aria-label="User Profile Summary"
        style={{
          background: 'linear-gradient(135deg, #0C4A6E 0%, #0284C7 65%, #38BDF8 100%)',
          borderRadius: 20,
          boxShadow: '0 10px 26px rgba(12, 74, 110, 0.2)',
          padding: '15px 15px 13px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Circular Avatar with crisp white ring */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 99,
                background: 'rgba(255, 255, 255, 0.22)',
                border: '2px solid rgba(255, 255, 255, 0.78)',
                color: '#FFFFFF',
                fontSize: 21,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt={profile.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                initial
              )}
            </div>
            <label
              aria-label="Update profile photo"
              title="Change photo"
              style={{
                position: 'absolute',
                right: -2,
                bottom: -2,
                width: 20,
                height: 20,
                borderRadius: 99,
                background: '#FFFFFF',
                color: '#0284C7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }}
            >
              <Camera size={11} />
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatarUrl(URL.createObjectURL(file));
                    onShowToast('Profile photo updated.');
                  }
                }}
              />
            </label>
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <h1 style={{ margin: 0, fontSize: 16.5, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2 }}>
                {profile.name}
              </h1>
              <ShieldCheck size={15} color="#BAE6FD" aria-label="Verified customer" />
            </div>
            <p
              style={{
                margin: '3px 0 0',
                fontSize: 11.5,
                lineHeight: 1.3,
                color: 'rgba(255, 255, 255, 0.85)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {primaryAddressText}
            </p>
            {activeSubscription && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 99,
                  marginTop: 5,
                  background: '#EC4899',
                  color: '#FFFFFF',
                }}
              >
                Member Pass Active
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setProfileDraft(profile);
              setActiveSheet('editProfile');
            }}
            aria-label="Edit profile"
            title="Edit Profile"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: '1px solid rgba(255, 255, 255, 0.3)',
              background: 'rgba(255, 255, 255, 0.16)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Pencil size={15} />
          </button>
        </div>

        {/* Frosted Phone & Email Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.18)',
            paddingTop: 10,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '5px 14px',
            fontSize: 11.5,
            color: 'rgba(255, 255, 255, 0.94)',
            fontWeight: 600,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Phone size={12.5} color="#BAE6FD" />
            {profile.phone}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <Mail size={12.5} color="#BAE6FD" />
            {profile.email}
          </span>
        </div>
      </section>

      {/* Section: QUICK ACTIONS — Compact 2x2 Grid (exact preferred size) */}
      <div style={sectionLabelStyle}>QUICK ACTIONS</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {activityRows.map((row) => {
          const Icon = row.icon;
          const shortTitle =
            row.id === 'offers' ? 'Offers'
            : row.id === 'request-pickup' ? 'Book Pickup'
            : row.id === 'my-orders' ? 'My Orders'
            : 'Price List';
          return (
            <button
              key={row.id}
              type="button"
              onClick={row.onClick}
              style={{
                background: '#FFFFFF',
                border: '1px solid var(--td-border)',
                borderRadius: 14,
                padding: '10px 11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: '0 2px 8px rgba(12, 74, 110, 0.04)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9,
                    background: row.id === 'offers' ? '#FCE7F3' : '#E0F2FE',
                    color: row.id === 'offers' ? '#BE185D' : '#0284C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={16} strokeWidth={2.1} />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: '#0F2334', whiteSpace: 'nowrap' }}>
                  {shortTitle}
                </span>
              </div>
              {typeof row.count === 'number' && (
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    color: '#0284C7',
                    background: '#E0F2FE',
                    padding: '1px 6px',
                    borderRadius: 99,
                    flexShrink: 0,
                  }}
                >
                  {row.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Section: SUPPORT */}
      <div style={sectionLabelStyle}>SUPPORT</div>
      <div style={{ ...listCardStyle, borderRadius: 18 }}>
        <button
          type="button"
          onClick={() => setActiveSheet('membership')}
          className="profile-row"
          style={{
            padding: '11.5px 14px',
            borderBottom: '1px solid #EEF2F6',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: '#FCE7F3',
                color: '#BE185D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Crown size={17} strokeWidth={2} />
            </div>
            <span className="profile-row-title" style={{ fontSize: 13.5, fontWeight: 600 }}>
              {lang === 'hi' ? 'मेरी सदस्यता' : 'My Membership'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: activeSubscription ? '#BE185D' : '#64748B',
                background: activeSubscription ? '#FCE7F3' : '#F1F5F9',
                padding: '2px 8px',
                borderRadius: 99,
              }}
            >
              {activeSubscription
                ? activeSubscription.id === 'sub-platinum'
                  ? '20% OFF'
                  : '10% OFF'
                : 'Join'}
            </span>
            <ChevronRight size={16} color="#94A3B8" className="profile-row-chevron" />
          </div>
        </button>

        {preferenceRows
          .filter((r) => ['live-chat', 'call-support', 'enquiry', 'track-enquiry'].includes(r.id))
          .map((row, idx, arr) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={row.onClick}
                className="profile-row"
                style={{
                  padding: '11.5px 14px',
                  borderBottom: idx < arr.length - 1 ? '1px solid #EEF2F6' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: row.id === 'live-chat' ? '#E0F2FE' : '#F0F7FC',
                      color: '#0284C7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} strokeWidth={2} />
                  </div>
                  <span className="profile-row-title" style={{ fontSize: 13.5, fontWeight: 600 }}>
                    {row.title}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  {row.id === 'live-chat' ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#0284C7',
                        background: '#E0F2FE',
                        padding: '2px 8px',
                        borderRadius: 99,
                      }}
                    >
                      <span style={{ width: 5, height: 5, borderRadius: 99, background: '#0EA5E9' }} />
                      Online
                    </span>
                  ) : row.rightText ? (
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#64748B' }}>
                      {row.rightText}
                    </span>
                  ) : null}
                  {typeof row.count === 'number' && (
                    <span
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: '#0369A1',
                        background: '#E0F2FE',
                        padding: '2px 7px',
                        borderRadius: 99,
                      }}
                    >
                      {row.count}
                    </span>
                  )}
                  <ChevronRight size={16} color="#94A3B8" className="profile-row-chevron" />
                </div>
              </button>
            );
          })}
      </div>

      {/* Section: PREFERENCES */}
      <div style={sectionLabelStyle}>PREFERENCES</div>
      <div style={{ ...listCardStyle, borderRadius: 18 }}>
        {preferenceRows
          .filter((r) => ['language', 'contact', 'settings'].includes(r.id))
          .map((row, idx, arr) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={row.onClick}
                className="profile-row"
                style={{
                  padding: '11.5px 14px',
                  borderBottom: idx < arr.length - 1 ? '1px solid #EEF2F6' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: '#F0F7FC',
                      color: '#0284C7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} strokeWidth={2} />
                  </div>
                  <span className="profile-row-title" style={{ fontSize: 13.5, fontWeight: 600 }}>
                    {row.title}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  {row.rightText && (
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#64748B' }}>
                      {row.rightText}
                    </span>
                  )}
                  <ChevronRight size={16} color="#94A3B8" className="profile-row-chevron" />
                </div>
              </button>
            );
          })}
      </div>

      {/* Standalone Clean Logout Button */}
      <button
        type="button"
        onClick={() => setActiveSheet('logout')}
        style={{
          width: '100%',
          minHeight: 42,
          borderRadius: 14,
          border: '1px solid #FECACA',
          background: '#FFFFFF',
          color: '#DC2626',
          fontSize: 13.5,
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7,
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(220, 38, 38, 0.05)',
        }}
      >
        <LogOut size={16} />
        <span>{lang === 'en' ? 'Logout' : 'लॉग आउट'}</span>
      </button>

      <div style={{ height: 4 }} />

      {/* My Membership Details Sheet */}
      {activeSheet === 'membership' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <div
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 17.5, fontWeight: 800, color: '#0F2334' }}>
                My Membership
              </h2>
              <button
                type="button"
                aria-label="Close Membership"
                onClick={() => setActiveSheet(null)}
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

            {activeSubscription ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: 'linear-gradient(135deg, #F472B6 0%, #BE185D 100%)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Crown size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#0F2334' }}>
                        {activeSubscription.title}
                      </div>
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: '#64748B' }}>
                        {activeSubscription.paidVia || 'Debit / Credit Card'}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: 99,
                      background: '#FCE7F3',
                      color: '#BE185D',
                    }}
                  >
                    ACTIVE
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 6,
                    background: '#FDF2F8',
                    borderRadius: 13,
                    padding: '10px 6px',
                    textAlign: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 9.5, fontWeight: 700, color: '#9D174D', textTransform: 'uppercase' }}>
                      Purchased
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F2334', marginTop: 2 }}>
                      {activeSubscription.purchasedOn || '23 Dec 2026'}
                    </div>
                  </div>
                  <div style={{ borderLeft: '1px solid #FBCFE8', borderRight: '1px solid #FBCFE8' }}>
                    <div style={{ fontSize: 9.5, fontWeight: 700, color: '#9D174D', textTransform: 'uppercase' }}>
                      Validity
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F2334', marginTop: 2 }}>
                      {activeSubscription.validUntil || 'Lifetime'}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 9.5, fontWeight: 700, color: '#9D174D', textTransform: 'uppercase' }}>
                      Savings
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#BE185D', marginTop: 2 }}>
                      {activeSubscription.id === 'sub-platinum' ? '20% OFF' : '10% OFF'}
                    </div>
                  </div>
                </div>

                {Array.isArray(activeSubscription.perks) && activeSubscription.perks.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#64748B', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      Benefits
                    </div>
                    {activeSubscription.perks.map((perk) => (
                      <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#334155', fontWeight: 500 }}>
                        <Check size={14} strokeWidth={3} color="#BE185D" style={{ flexShrink: 0 }} />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', minHeight: 42, borderRadius: 12 }}
                  onClick={() => {
                    setActiveSheet(null);
                    onNavigateOffers();
                  }}
                >
                  Manage Membership
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'center', padding: '10px 4px' }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: '#FCE7F3',
                    color: '#BE185D',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                  }}
                >
                  <Crown size={24} />
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#0F2334' }}>
                    10% OFF — Member Only
                  </div>
                  <div style={{ fontSize: 12.5, color: '#64748B', marginTop: 4 }}>
                    Join today to unlock member savings on every wash, ironing &amp; dry clean order.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-amber"
                  style={{ width: '100%', minHeight: 42, borderRadius: 12 }}
                  onClick={() => {
                    setActiveSheet(null);
                    onNavigateOffers();
                  }}
                >
                  View Membership Plans
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Enquiry Bottom Sheet */}
      {activeSheet === 'enquiry' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <form
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmitEnquiry}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Submit an Enquiry</h2>
              <button
                type="button"
                aria-label="Close Enquiry"
                onClick={() => setActiveSheet(null)}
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

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Enquiry Category
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 44,
                  marginTop: 4,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                <option value="Bulk / Corporate Laundry">Bulk / Corporate Laundry</option>
                <option value="Curtain, Carpet & Upholstery">Curtain, Carpet &amp; Upholstery</option>
                <option value="Leather & Designer Wear Care">Leather &amp; Designer Wear Care</option>
                <option value="Store / Franchise Enquiry">Store / Franchise Enquiry</option>
              </select>
            </label>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              City / Locality
              <input
                type="text"
                required
                value={enquiryCity}
                onChange={(e) => setEnquiryCity(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 44,
                  marginTop: 4,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontSize: 13.5,
                }}
              />
            </label>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Details
              <textarea
                rows={3}
                value={enquiryNotes}
                onChange={(e) => setEnquiryNotes(e.target.value)}
                placeholder="Share garment count, pickup frequency, or service questions..."
                style={{
                  width: '100%',
                  marginTop: 4,
                  padding: 11,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  fontSize: 13.5,
                }}
              />
            </label>

            <button type="submit" className="btn-primary">
              <Send size={15} />
              Submit Enquiry
            </button>
          </form>
        </div>
      )}

      {/* Edit Profile Sheet */}
      {activeSheet === 'editProfile' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <form
            className="sheet-panel"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateProfile(profileDraft);
              setActiveSheet(null);
            }}
          >
            <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 800 }}>Edit Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                type="text"
                required
                value={profileDraft.name}
                onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
                placeholder="Full Name"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="text"
                required
                value={profileDraft.addressSubtitle || ''}
                onChange={(e) => setProfileDraft({ ...profileDraft, addressSubtitle: e.target.value })}
                placeholder="Primary Address"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="tel"
                required
                value={profileDraft.phone}
                onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })}
                placeholder="Phone"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="email"
                required
                value={profileDraft.email}
                onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                placeholder="Email"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
                <button type="button" className="btn-secondary" onClick={() => setActiveSheet(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Language Selection Bottom Sheet */}
      {activeSheet === 'language' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 800 }}>
              {lang === 'en' ? 'Choose App Language' : 'ऐप की भाषा चुनें'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { code: 'en', name: 'English', sub: 'Default English UI' },
                { code: 'hi', name: 'हिन्दी (Hindi)', sub: 'हिंदी भाषा में देखें' },
              ].map((opt) => {
                const selected = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onSetLang(opt.code);
                      setActiveSheet(null);
                      onShowToast(
                        opt.code === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language switched to English'
                      );
                    }}
                    style={{
                      minHeight: 56,
                      padding: '10px 14px',
                      borderRadius: 14,
                      border: selected ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                      background: selected ? 'var(--td-lime-soft)' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14.5, fontWeight: 800, color: 'var(--td-text)' }}>{opt.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>{opt.sub}</div>
                    </div>
                    {selected && <Check size={20} color="#3F6212" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Contact Us Bottom Sheet */}
      {activeSheet === 'contact' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <form className="sheet-panel" onClick={(e) => e.stopPropagation()} onSubmit={handleSendQuery}>
            <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>
              {lang === 'en' ? 'Contact Us' : 'संपर्क करें'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <select
                value={queryType}
                onChange={(e) => setQueryType(e.target.value)}
                aria-label="Query type"
                style={{
                  minHeight: 44,
                  borderRadius: 12,
                  border: '1.5px solid var(--td-border-strong)',
                  padding: '0 12px',
                  fontWeight: 600,
                  fontSize: 13.5,
                }}
              >
                <option value="Order Status">Order Status &amp; Pickup</option>
                <option value="Stain & Garment Care">Stain &amp; Garment Care</option>
                <option value="Member Packages">Member Packages</option>
                <option value="Store Feedback">Service Feedback</option>
              </select>

              <div>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your query (up to 1000 characters)..."
                  aria-label="Contact message"
                  style={{
                    width: '100%',
                    padding: 11,
                    borderRadius: 12,
                    border: '1.5px solid var(--td-border)',
                    fontSize: 13.5,
                    resize: 'vertical',
                  }}
                />
                <div style={{ textAlign: 'right', fontSize: 11, color: 'var(--td-text-secondary)', marginTop: 2 }}>
                  {message.length} / 1000
                </div>
              </div>

              <label
                style={{
                  minHeight: 42,
                  borderRadius: 12,
                  border: '1px dashed var(--td-border-strong)',
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'var(--td-text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <ImagePlus size={17} color="#3F6212" />
                <span>{photoName ? `Attached: ${photoName}` : 'Attach Garment Photo (Optional)'}</span>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
                />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 8 }}>
                <button type="button" className="btn-secondary" onClick={onCallSupport}>
                  <Phone size={15} />
                  Call
                </button>
                <button type="submit" className="btn-primary">
                  <Send size={15} />
                  Send
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Settings Bottom Sheet */}
      {activeSheet === 'settings' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Settings</h2>
              <button
                type="button"
                aria-label="Close Settings"
                onClick={() => setActiveSheet(null)}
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

            {/* Saved Addresses */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800 }}>
                  <MapPin size={16} color="#3F6212" />
                  Saved Addresses
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAddrForm({ label: 'Home', line1: '', city: '', landmark: '' });
                    setAddrModal({ mode: 'add' });
                  }}
                  style={{
                    minHeight: 34,
                    padding: '0 10px',
                    borderRadius: 9,
                    border: '1px solid var(--td-lime)',
                    background: 'var(--td-lime-soft)',
                    color: 'var(--td-lime-deep)',
                    fontSize: 12,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={14} /> Add
                </button>
              </div>

              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  style={{
                    background: 'var(--td-surface-alt)',
                    border: '1px solid var(--td-border)',
                    borderRadius: 12,
                    padding: '9px 11px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 800 }}>{addr.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                      {addr.line1}, {addr.city}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      type="button"
                      aria-label={`Edit ${addr.label}`}
                      onClick={() => {
                        setAddrForm({ label: addr.label, line1: addr.line1, city: addr.city, landmark: addr.landmark || '' });
                        setAddrModal({ mode: 'edit', id: addr.id });
                      }}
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
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${addr.label}`}
                      onClick={() => onDeleteAddress(addr.id)}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        border: '1px solid #FECACA',
                        background: '#FEF2F2',
                        color: '#DC2626',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Share & Referral */}
            <div
              style={{
                background: 'linear-gradient(135deg, #F6FBE9 0%, #FEF5DA 100%)',
                border: '1px solid var(--td-lime)',
                borderRadius: 13,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800 }}>
                  <Gift size={15} color="#BE185D" />
                  Share &amp; Earn $10
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--td-text-secondary)' }}>
                  Code: <strong>BETTERLOVE10</strong>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn-secondary" style={{ minHeight: 36, padding: '0 10px', fontSize: 12 }} onClick={handleCopyReferral}>
                  <Copy size={13} /> Copy
                </button>
                <button type="button" className="btn-primary" style={{ minHeight: 36, padding: '0 10px', fontSize: 12 }} onClick={handleCopyReferral}>
                  <Share2 size={13} /> Share
                </button>
              </div>
            </div>

            {/* About Us */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                <Info size={16} color="#3F6212" />
                About Us
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { key: 'about', label: 'About Us' },
                  { key: 'faqs', label: 'FAQs' },
                  { key: 'terms', label: 'Terms' },
                  { key: 'privacy', label: 'Privacy Policy' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="btn-secondary"
                    style={{ justifyContent: 'space-between', fontSize: 12.5 }}
                    onClick={() => setDocKey(item.key)}
                  >
                    <span>{item.label}</span>
                    <ChevronRight size={14} />
                  </button>
                ))}
              </div>
            </div>

            {/* Delete Account */}
            <button
              type="button"
              onClick={() => {
                setDeleteConfirmText('');
                setActiveSheet('deleteAccount');
              }}
              style={{
                minHeight: 44,
                borderRadius: 13,
                border: '1.5px solid #FCA5A5',
                background: '#FEF2F2',
                color: '#B91C1C',
                fontWeight: 800,
                fontSize: 13.5,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
                cursor: 'pointer',
              }}
            >
              <AlertTriangle size={16} color="#DC2626" />
              Delete Account
            </button>
          </div>
        </div>
      )}

      {/* Logout Confirmation Dialog */}
      {activeSheet === 'logout' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#DC2626', marginBottom: 8 }}>
              <LogOut size={22} />
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Logout of Abetterlovelaundry?</h2>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--td-text-secondary)', lineHeight: 1.5 }}>
              You can sign back in anytime using your mobile number ({profile.phone}).
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button type="button" className="btn-secondary" onClick={() => setActiveSheet(null)}>
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSheet(null);
                  onLogout();
                }}
                style={{
                  minHeight: 44,
                  borderRadius: 13,
                  border: 'none',
                  background: '#DC2626',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Confirm Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation */}
      {activeSheet === 'deleteAccount' && (
        <div className="sheet-backdrop" onClick={() => setActiveSheet(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#DC2626', marginBottom: 8 }}>
              <AlertTriangle size={24} />
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Delete Account?</h2>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--td-text-secondary)', lineHeight: 1.5 }}>
              This will permanently remove your saved addresses and active Subscribe &amp; Save pass. Type <strong>DELETE</strong> to confirm.
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE"
              aria-label="Type DELETE to confirm account deletion"
              style={{
                width: '100%',
                minHeight: 44,
                padding: '0 12px',
                borderRadius: 12,
                border: '1.5px solid #FCA5A5',
                marginBottom: 12,
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button type="button" className="btn-secondary" onClick={() => setActiveSheet(null)}>
                Keep Account
              </button>
              <button
                type="button"
                disabled={deleteConfirmText.trim().toUpperCase() !== 'DELETE'}
                onClick={() => {
                  setActiveSheet(null);
                  onDeleteAccount();
                }}
                style={{
                  minHeight: 44,
                  borderRadius: 13,
                  border: 'none',
                  background: deleteConfirmText.trim().toUpperCase() === 'DELETE' ? '#DC2626' : '#E2E8F0',
                  color: deleteConfirmText.trim().toUpperCase() === 'DELETE' ? '#FFFFFF' : '#64748B',
                  fontWeight: 800,
                  cursor: deleteConfirmText.trim().toUpperCase() === 'DELETE' ? 'pointer' : 'not-allowed',
                }}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Address Modal */}
      {addrModal && (
        <div className="sheet-backdrop" onClick={() => setAddrModal(null)}>
          <form className="sheet-panel" onClick={(e) => e.stopPropagation()} onSubmit={handleSaveAddress}>
            <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 800 }}>
              {addrModal.mode === 'add' ? 'Add Saved Address' : 'Edit Address'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                type="text"
                required
                value={addrForm.label}
                onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                placeholder="Label (e.g., Home, Work)"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="text"
                required
                value={addrForm.line1}
                onChange={(e) => setAddrForm({ ...addrForm, line1: e.target.value })}
                placeholder="House / Flat / Street"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="text"
                required
                value={addrForm.city}
                onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                placeholder="City, State & Pincode"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <input
                type="text"
                value={addrForm.landmark}
                onChange={(e) => setAddrForm({ ...addrForm, landmark: e.target.value })}
                placeholder="Landmark (Optional)"
                style={{ minHeight: 44, padding: '0 12px', borderRadius: 12, border: '1.5px solid var(--td-border-strong)' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
                <button type="button" className="btn-secondary" onClick={() => setAddrModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Address
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* About Us Info Doc Modal */}
      {docKey && (
        <div className="sheet-backdrop" onClick={() => setDocKey(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 800 }}>{INFO_DOCS[docKey].title}</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, lineHeight: 1.55, whiteSpace: 'pre-line', color: 'var(--td-text-secondary)' }}>
              {INFO_DOCS[docKey].body}
            </p>
            <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={() => setDocKey(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
