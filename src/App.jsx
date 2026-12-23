import { useEffect, useRef, useState } from 'react';
import { Bell, Check, CheckCheck, LocateFixed, MapPin, MessageCircle, X } from 'lucide-react';
import {
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  LOCATION_ZONES,
  STRINGS,
  getLocalizedPrice,
} from './data/tumbledryData';
import { TopBar } from './components/TopBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './components/HomeScreen';
import { PriceListScreen } from './components/PriceListScreen';
import { SchedulePickupScreen } from './components/SchedulePickupScreen';
import { OrdersScreen } from './components/OrdersScreen';
import { PackagesScreen } from './components/PackagesScreen';
import { StoresScreen } from './components/StoresScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { LiveChatScreen } from './components/LiveChatScreen';
import { TrackEnquiryScreen } from './components/TrackEnquiryScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { SplashScreen } from './components/SplashScreen';

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [lang, setLang] = useState('en');
  // activeTab: 'home' | 'packages' | 'orders' | 'profile' | 'stores'
  const [activeTab, setActiveTab] = useState('home');
  const [previousTab, setPreviousTab] = useState('home');
  const [openedProfileFromHeader, setOpenedProfileFromHeader] = useState(false);
  // subView: null | 'prices' | 'schedule' | 'liveChat' | 'trackEnquiry' | 'results'
  const [subView, setSubView] = useState(null);
  const [resultsFilter, setResultsFilter] = useState('all');
  const [packagesInitialTab, setPackagesInitialTab] = useState('buy');

  const [isHomeLoading, setIsHomeLoading] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [cart, setCart] = useState({});
  const [activePackages, setActivePackages] = useState([
    {
      uid: 'ap-1',
      name: 'Starter Value',
      pay: 45,
      get: 50,
      purchasedOn: '12 Dec 2026',
      paidVia: 'Debit / Credit Card',
    },
  ]);
  const [activeSubscription, setActiveSubscription] = useState(null);
  const [isFirstOrderEligible, setIsFirstOrderEligible] = useState(true);

  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [enquiries, setEnquiries] = useState([
    {
      id: 'ENQ-4821',
      category: 'Curtain, Bedding & Comforters',
      city: 'Saint Petersburg, FL',
      notes: '3 living room curtains + 2 king comforters pickup & delivery quote.',
      statusIndex: 1, // 0: Submitted, 1: Team Assigned, 2: Resolved
      createdAt: 'Today, 11:30 AM',
      assignedTo: 'Abetterlovelaundry Care Desk',
    },
    {
      id: 'ENQ-4715',
      category: 'Barbershop / Salon Linen Laundry',
      city: 'New Port Richey, FL',
      notes: 'Weekly towel & cape wash, dry & fold pickup plan.',
      statusIndex: 2,
      createdAt: '18 Dec, 03:15 PM',
      assignedTo: 'Local Commercial Team',
    },
  ]);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [profile, setProfile] = useState({
    name: 'Vincent Gaddy',
    phone: '+1 727-601-2317',
    email: 'Abetterlovelaundry@gmail.com',
    addressSubtitle: '420 Central Ave, Apt 3B, Saint Petersburg, FL 33701',
  });

  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'ABL-4821 Wash & Dry Started',
      body: 'Your Wash, Dry & Fold laundry is being carefully cleaned.',
      time: '12 mins ago',
      unread: true,
    },
    {
      id: 'n-2',
      title: 'Member Only Offer',
      body: 'Get 10% OFF Wash & Ironing with code MEMBER10.',
      time: '2 hrs ago',
      unread: false,
    },
  ]);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(LOCATION_ZONES[0]);
  const [locationPickerOpen, setLocationPickerOpen] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);
  const [whatsAppStore, setWhatsAppStore] = useState(null);
  const [toast, setToast] = useState(null);

  const scrollRef = useRef(null);
  const strings = STRINGS[lang];

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const t = setTimeout(() => setIsHomeLoading(false), 280);
    return () => clearTimeout(t);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const pushNotification = (title, body) => {
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, title, body, time: 'Just now', unread: true },
      ...prev,
    ]);
    showToast(`${title}: ${body}`);
  };

  const handleSelectBottomTab = (tabId) => {
    setSubView(null);
    setOpenedProfileFromHeader(false);
    if (tabId === 'packages') setPackagesInitialTab('buy');
    if (tabId !== 'profile') setPreviousTab(tabId);
    setActiveTab(tabId);
    scrollToTop();
  };

  const handleOpenProfileFromHeader = () => {
    if (activeTab !== 'profile' || subView !== null) {
      setPreviousTab(activeTab);
    }
    setSubView(null);
    setOpenedProfileFromHeader(true);
    setActiveTab('profile');
    scrollToTop();
  };

  const handleCloseProfileFromHeader = () => {
    setOpenedProfileFromHeader(false);
    setActiveTab(previousTab === 'profile' ? 'home' : previousTab);
    scrollToTop();
  };

  const handleUpdateCart = (item, nextQty) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (nextQty <= 0) {
        delete copy[item.id];
      } else {
        copy[item.id] = { ...item, qty: nextQty };
      }
      return copy;
    });
  };

  const handleSelectLocation = (zone) => {
    setSelectedLocation(zone);
    setCart((prev) => {
      const updated = {};
      for (const [key, item] of Object.entries(prev)) {
        const base = item.basePrice ?? item.price;
        updated[key] = {
          ...item,
          basePrice: base,
          price: getLocalizedPrice(base, zone.multiplier),
        };
      }
      return updated;
    });
    setLocationPickerOpen(false);
    showToast(`Location set to ${zone.area} • ${zone.rateLabel}`);
  };

  const handleDetectCurrentLocation = () => {
    setDetectingGps(true);
    const applyDetectedZone = (zone) => {
      setDetectingGps(false);
      handleSelectLocation(zone);
    };

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const target =
            lat > 28.1
              ? LOCATION_ZONES[5]
              : lat > 27.95
                ? LOCATION_ZONES[2]
                : lat > 27.88
                  ? LOCATION_ZONES[4]
                  : LOCATION_ZONES[0];
          applyDetectedZone(target);
        },
        () => {
          // Graceful fallback when GPS permission is blocked/unavailable in desktop browser
          const nextIdx = (LOCATION_ZONES.findIndex((z) => z.id === selectedLocation.id) + 1) % LOCATION_ZONES.length;
          applyDetectedZone(LOCATION_ZONES[nextIdx]);
        },
        { timeout: 3500 }
      );
    } else {
      const nextIdx = (LOCATION_ZONES.findIndex((z) => z.id === selectedLocation.id) + 1) % LOCATION_ZONES.length;
      applyDetectedZone(LOCATION_ZONES[nextIdx]);
    }
  };

  const cartList = Object.values(cart);
  const cartCount = cartList.reduce((acc, i) => acc + i.qty, 0);
  const cartTotal = cartList.reduce((acc, i) => acc + i.qty * i.price, 0);

  const handleConfirmBooking = (bookingData) => {
    const newOrder = {
      id: `ABL-${Math.floor(4900 + Math.random() * 900)}`,
      type: 'pickup',
      status: 'pending',
      stage: 0,
      serviceName: bookingData.serviceName,
      itemsSummary: bookingData.itemsSummary,
      dateLabel: bookingData.dateLabel,
      slot: bookingData.slot,
      deliverySpeed: bookingData.deliverySpeed,
      addressLabel: bookingData.addressLabel,
      storeName: 'Abetterlovelaundry — Saint Petersburg, FL',
      totalAmount: bookingData.totalAmount,
      dueAmount: bookingData.paymentMethod === 'Pay on Delivery' ? bookingData.totalAmount : 0,
      paymentMethod: bookingData.paymentMethod,
      createdAt: 'Just now',
    };

    if (bookingData.usedFirstOrder) {
      setIsFirstOrderEligible(false);
    }
    setOrders((prev) => [newOrder, ...prev]);
    setCart({});
    pushNotification('Pickup Confirmed', `${newOrder.id} scheduled for ${newOrder.dateLabel}, ${newOrder.slot}`);
    return newOrder;
  };

  const handleAdvanceOrderStage = (orderId) => {
    const stageLabels = ['Picked Up', 'Cleaning & Stain Care', 'Ready for Delivery', 'Delivered'];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const nextStage = Math.min(3, o.stage + 1);
        const nextStatus = nextStage === 3 ? 'completed' : 'pending';
        pushNotification(
          `Order ${o.id} Update`,
          `Status changed to: ${stageLabels[nextStage]}`
        );
        return {
          ...o,
          stage: nextStage,
          status: nextStatus,
          dueAmount: nextStatus === 'completed' ? 0 : o.dueAmount,
        };
      })
    );
  };

  const handleRescheduleOrder = (orderId, dateLabel, slot) => {
    if (!dateLabel || !slot) {
      setSubView('schedule');
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, dateLabel, slot } : o))
    );
    showToast(`Order ${orderId} rescheduled to ${dateLabel}, ${slot}`);
  };

  const handleCancelOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    showToast(`Pickup ${orderId} cancelled.`);
  };

  const handleSubmitFeedback = (orderId, rating, feedback, feedbackTags) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, rating, feedback, feedbackTags } : o))
    );
    showToast(`Thank you for rating ${orderId} (${rating}★)!`);
  };

  const handleBuyPackage = (pkg, paidVia) => {
    setActivePackages((prev) => [
      {
        uid: `ap-${Date.now()}`,
        name: pkg.name,
        pay: pkg.pay,
        get: pkg.get,
        purchasedOn: 'Today, 23 Dec',
        paidVia,
      },
      ...prev,
    ]);
    pushNotification(`${pkg.name} Package Activated`, `$${pkg.get} service value unlocked.`);
  };

  const handleActivateSubscription = (plan, paidVia) => {
    setActiveSubscription({
      ...plan,
      paidVia,
      purchasedOn: '23 Dec 2026',
      validUntil: 'Lifetime',
    });
    pushNotification('Membership Active', `${plan.title} (${plan.discount}) is now active!`);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const userInitial = (profile.name || 'S').trim().charAt(0).toUpperCase();

  const renderMainContent = () => {
    if (subView === 'results') {
      return (
        <ResultsScreen
          initialFilter={resultsFilter}
          onBookService={(svcId) => {
            setSelectedServiceId(svcId);
            setSubView('prices');
            scrollToTop();
          }}
        />
      );
    }

    if (subView === 'prices') {
      return (
        <PriceListScreen
          lang={lang}
          strings={strings}
          selectedLocation={selectedLocation}
          onOpenLocationPicker={() => setLocationPickerOpen(true)}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          cart={cart}
          onUpdateCart={handleUpdateCart}
          onClearCart={() => setCart({})}
          onBack={() => setSubView(null)}
          onProceedToSchedule={(svcId) => {
            setSelectedServiceId(svcId);
            setSubView('schedule');
          }}
        />
      );
    }

    if (subView === 'trackEnquiry') {
      return (
        <TrackEnquiryScreen
          lang={lang}
          enquiries={enquiries}
          onBack={() => {
            setSubView(null);
            setActiveTab('profile');
          }}
          onAdvanceEnquiry={(enqId) => {
            const labels = ['Submitted', 'Team Assigned', 'Resolved'];
            setEnquiries((prev) =>
              prev.map((e) => {
                if (e.id !== enqId) return e;
                const nextIdx = Math.min(2, e.statusIndex + 1);
                showToast(`${e.id} status: ${labels[nextIdx]}`);
                return { ...e, statusIndex: nextIdx };
              })
            );
          }}
          onOpenLiveChat={() => setSubView('liveChat')}
          onSubmitEnquiry={(entry) => {
            const newEnq = {
              id: `ENQ-${Math.floor(4900 + Math.random() * 900)}`,
              category: entry.category,
              city: entry.city,
              notes: entry.notes,
              statusIndex: 0,
              createdAt: 'Just now',
              assignedTo: 'Abetterlovelaundry Care Desk',
            };
            setEnquiries((prev) => [newEnq, ...prev]);
            pushNotification('Enquiry Submitted', `${newEnq.id} (${newEnq.category}) received.`);
            return newEnq;
          }}
          onShowToast={showToast}
        />
      );
    }

    if (subView === 'schedule') {
      return (
        <SchedulePickupScreen
          lang={lang}
          strings={strings}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          addresses={addresses}
          onAddAddress={(addr) => {
            const created = { ...addr, id: `addr-${Date.now()}` };
            setAddresses((prev) => [...prev, created]);
            showToast('New address saved.');
            return created;
          }}
          cart={cart}
          onUpdateCart={handleUpdateCart}
          onClearCart={() => setCart({})}
          activeSubscription={activeSubscription}
          isFirstOrderEligible={isFirstOrderEligible}
          onBack={() => setSubView(null)}
          onOpenPriceList={() => setSubView('prices')}
          onConfirmBooking={handleConfirmBooking}
          onRescheduleOrder={(id) => showToast(`Pick a new slot below for ${id}`)}
          onCancelOrder={handleCancelOrder}
          onViewOrders={() => {
            setSubView(null);
            setActiveTab('orders');
          }}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            lang={lang}
            strings={strings}
            selectedLocation={selectedLocation}
            onOpenLocationPicker={() => setLocationPickerOpen(true)}
            onDetectCurrentLocation={handleDetectCurrentLocation}
            activeSubscription={activeSubscription}
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onSchedulePickup={(svcId) => {
              if (svcId) setSelectedServiceId(svcId);
              if (cartCount === 0) {
                setSubView('prices');
              } else {
                setSubView('schedule');
              }
            }}
            onOpenPriceList={() => setSubView('prices')}
            onOpenSubscribe={() => {
              setPackagesInitialTab('subscribe');
              setActiveTab('packages');
            }}
            onOpenResults={(filter = 'all') => {
              setResultsFilter(filter);
              setSubView('results');
              scrollToTop();
            }}
            cartCount={cartCount}
            cartTotal={cartTotal}
            isFirstOrderEligible={isFirstOrderEligible}
            isLoading={isHomeLoading}
          />
        );
      case 'orders':
        return (
          <OrdersScreen
            lang={lang}
            strings={strings}
            orders={orders}
            onAdvanceOrderStage={handleAdvanceOrderStage}
            onRescheduleOrder={handleRescheduleOrder}
            onCancelOrder={handleCancelOrder}
            onSubmitFeedback={handleSubmitFeedback}
          />
        );
      case 'packages':
        return (
          <PackagesScreen
            key={packagesInitialTab}
            lang={lang}
            initialSubTab={packagesInitialTab}
            activePackages={activePackages}
            activeSubscription={activeSubscription}
            onBuyPackage={handleBuyPackage}
            onActivateSubscription={handleActivateSubscription}
          />
        );
      case 'stores':
        return (
          <StoresScreen
            lang={lang}
            onBookAtStore={(st) => {
              if (!selectedServiceId) setSelectedServiceId('dry-clean');
              setSubView('schedule');
              showToast(`Selected store: ${st.name}`);
            }}
            onOpenLiveChat={() => {
              setSubView('liveChat');
              scrollToTop();
            }}
            onCallStore={(st) => showToast(`Calling ${st.name} (${st.phone})...`)}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            lang={lang}
            onSetLang={(nextLang) => setLang(nextLang)}
            openedFromHeader={openedProfileFromHeader}
            onCloseFromHeader={handleCloseProfileFromHeader}
            profile={profile}
            onUpdateProfile={(next) => {
              setProfile(next);
              showToast('Profile updated.');
            }}
            activeSubscription={activeSubscription}
            ordersCount={orders.length}
            enquiries={enquiries}
            onSubmitEnquiry={(entry) => {
              const newEnq = {
                id: `ENQ-${Math.floor(4900 + Math.random() * 900)}`,
                category: entry.category,
                city: entry.city,
                notes: entry.notes,
                statusIndex: 0,
                createdAt: 'Just now',
                assignedTo: 'Abetterlovelaundry Care Desk',
              };
              setEnquiries((prev) => [newEnq, ...prev]);
              pushNotification('Enquiry Submitted', `${newEnq.id} (${newEnq.category}) received.`);
              return newEnq;
            }}
            onAdvanceEnquiry={(enqId) => {
              const labels = ['Submitted', 'Team Assigned', 'Resolved'];
              setEnquiries((prev) =>
                prev.map((e) => {
                  if (e.id !== enqId) return e;
                  const nextIdx = Math.min(2, e.statusIndex + 1);
                  showToast(`${e.id} status: ${labels[nextIdx]}`);
                  return { ...e, statusIndex: nextIdx };
                })
              );
            }}
            addresses={addresses}
            onAddAddress={(addr) => {
              setAddresses((prev) => [...prev, { ...addr, id: `addr-${Date.now()}` }]);
              showToast('New address saved.');
            }}
            onEditAddress={(id, patch) => {
              setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
              showToast('Address updated.');
            }}
            onDeleteAddress={(id) => {
              if (addresses.length <= 1) {
                showToast('Keep at least one address for pickups.');
                return;
              }
              setAddresses((prev) => prev.filter((a) => a.id !== id));
              showToast('Address removed.');
            }}
            onNavigateHome={() => handleSelectBottomTab('home')}
            onNavigateOffers={() => {
              setOpenedProfileFromHeader(false);
              setPackagesInitialTab('subscribe');
              setActiveTab('packages');
              scrollToTop();
            }}
            onNavigateRequestPickup={() => {
              setOpenedProfileFromHeader(false);
              if (!selectedServiceId) setSelectedServiceId('dry-clean');
              setSubView('schedule');
              scrollToTop();
            }}
            onNavigateMyRequests={() => handleSelectBottomTab('orders')}
            onNavigateMyOrders={() => handleSelectBottomTab('orders')}
            onNavigatePayNow={() => {
              setOpenedProfileFromHeader(false);
              setPackagesInitialTab('buy');
              setActiveTab('packages');
              scrollToTop();
            }}
            onNavigatePriceList={() => {
              setOpenedProfileFromHeader(false);
              setSubView('prices');
              scrollToTop();
            }}
            onOpenLiveChat={() => {
              setSubView('liveChat');
              scrollToTop();
            }}
            onOpenTrackEnquiry={() => {
              setSubView('trackEnquiry');
              scrollToTop();
            }}
            onCallSupport={() => showToast('Dialing Abetterlovelaundry: +1 727-601-2317')}
            onShowToast={showToast}
            onLogout={() => {
              setOpenedProfileFromHeader(false);
              setSubView(null);
              setActiveTab('home');
              setShowWelcome(true);
              showToast('Logged out of Abetterlovelaundry session.');
            }}
            onDeleteAccount={() => {
              setActivePackages([]);
              setActiveSubscription(null);
              showToast('Account deletion request submitted. Demo session reset.');
            }}
          />
        );
      default:
        return null;
    }
  };

  const subPageTitle = (() => {
    if (subView === 'results') return 'Real Results';
    if (subView === 'prices') return 'Price List';
    if (subView === 'schedule') return 'Schedule Pickup';
    if (subView === 'trackEnquiry') return 'Track Enquiry';
    if (activeTab === 'packages') return 'Membership';
    if (activeTab === 'orders') return 'Orders';
    if (activeTab === 'stores') return 'Locations';
    if (activeTab === 'profile') return 'Profile';
    return null;
  })();

  const handleSubPageBack = () => {
    if (subView === 'trackEnquiry') {
      setSubView(null);
      setActiveTab('profile');
      return;
    }
    if (subView) {
      setSubView(null);
      return;
    }
    handleSelectBottomTab('home');
  };

  return (
    <div className="app-viewport">
      <div className="phone-frame">
        <span className="phone-side-btn vol-up" aria-hidden="true" />
        <span className="phone-side-btn vol-down" aria-hidden="true" />
        <span className="phone-side-btn power" aria-hidden="true" />

        <div className="app-shell">
          {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
          {showWelcome ? (
            <WelcomeScreen
              onLoginSuccess={(email) => {
                setProfile((p) => ({ ...p, email }));
                setShowWelcome(false);
                setActiveTab('home');
                showToast('Welcome back to Abetterlovelaundry!');
              }}
              onSignUpSuccess={(newUser) => {
                setProfile((p) => ({
                  ...p,
                  name: newUser.name,
                  email: newUser.email,
                  addressSubtitle: newUser.addressSubtitle,
                }));
                setIsFirstOrderEligible(true);
                setShowWelcome(false);
                setActiveTab('home');
                showToast(`Welcome ${newUser.name}! 10% OFF member offer unlocked.`);
              }}
              onGuestExplore={() => {
                setShowWelcome(false);
                setActiveTab('home');
              }}
            />
          ) : (
            <>
              {subView !== 'liveChat' && (
                <TopBar
                  pageTitle={subPageTitle}
                  onBack={handleSubPageBack}
                  unreadCount={unreadCount}
                  onOpenNotifications={() => setNotifDrawerOpen(true)}
                  onLogoClick={() => handleSelectBottomTab('home')}
                />
              )}

              {subView === 'liveChat' ? (
                <LiveChatScreen
                  lang={lang}
                  userName={profile.name}
                  onBack={() => {
                    setSubView(null);
                    setActiveTab('profile');
                  }}
                  onCallSupport={() => showToast('Dialing Abetterlovelaundry: +1 727-601-2317')}
                  onOpenWhatsApp={() => setWhatsAppStore({ name: 'Abetterlovelaundry Care Desk', phone: '+1 727-601-2317' })}
                  onShowToast={showToast}
                />
              ) : (
                <>
                  <div ref={scrollRef} className="app-scroll-area no-scrollbar">
                    <main className="app-main">{renderMainContent()}</main>
                  </div>

                  <BottomNavBar
                    activeTab={activeTab}
                    onSelectTab={handleSelectBottomTab}
                    pendingOrdersCount={pendingOrdersCount}
                    strings={strings}
                  />
                </>
              )}
            </>
          )}

          <div className="phone-home-indicator" aria-hidden="true" />

          {/* Toast Banner */}
        {toast && (
          <div className="toast-banner" role="status" aria-live="polite">
            <Bell size={16} color="#38BDF8" style={{ flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{toast}</span>
          </div>
        )}

        {/* Location Picker Sheet (Dynamic Location-Based Pricing) */}
        {locationPickerOpen && (
          <div className="sheet-backdrop" onClick={() => setLocationPickerOpen(false)}>
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Select Service Location</h2>
                  <span style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                    Rates &amp; pickup slots adjust automatically by city
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close location picker"
                  onClick={() => setLocationPickerOpen(false)}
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

              <button
                type="button"
                className="btn-primary"
                onClick={handleDetectCurrentLocation}
                disabled={detectingGps}
                style={{ width: '100%' }}
              >
                <LocateFixed size={17} />
                <span>{detectingGps ? 'Detecting Current Location...' : 'Use Current Location (GPS)'}</span>
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {LOCATION_ZONES.map((zone) => {
                  const active = zone.id === selectedLocation.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => handleSelectLocation(zone)}
                      style={{
                        padding: '11px 12px',
                        borderRadius: 14,
                        border: active ? '2px solid var(--td-lime-dark)' : '1.5px solid var(--td-border)',
                        background: active ? 'var(--td-lime-soft)' : '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            background: active ? '#FFFFFF' : 'var(--td-surface-alt)',
                            color: '#3F6212',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <MapPin size={17} />
                        </div>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--td-text)' }}>
                            {zone.area}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                            {zone.cityLine}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: 99,
                            background: zone.multiplier > 1 ? 'var(--td-amber-soft)' : 'var(--td-lime-soft)',
                            color: zone.multiplier > 1 ? 'var(--td-amber-dark)' : 'var(--td-lime-deep)',
                          }}
                        >
                          {zone.rateBadge}
                        </span>
                        {active && <Check size={17} color="#0369A1" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Notifications Drawer */}
        {notifDrawerOpen && (
          <div className="sheet-backdrop" onClick={() => setNotifDrawerOpen(false)}>
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Notifications</h2>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ minHeight: 36, padding: '0 10px', fontSize: 12 }}
                    onClick={() =>
                      setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                    }
                  >
                    <CheckCheck size={14} />
                    Mark all read
                  </button>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => setNotifDrawerOpen(false)}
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: 12,
                      borderRadius: 13,
                      border: '1px solid var(--td-border)',
                      background: n.unread ? 'var(--td-lime-soft)' : 'var(--td-surface-alt)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 800 }}>
                      <span>{n.title}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--td-text-secondary)' }}>
                        {n.time}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--td-text-secondary)' }}>{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* WhatsApp Connect Sheet */}
        {whatsAppStore && (
          <div className="sheet-backdrop" onClick={() => setWhatsAppStore(null)}>
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: '#DCFCE7',
                    color: '#15803D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>WhatsApp Support</h2>
                  <div style={{ fontSize: 12.5, color: 'var(--td-text-secondary)' }}>{whatsAppStore.name}</div>
                </div>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--td-text-secondary)' }}>
                Start an instant WhatsApp chat for stain queries, express pickup requests, or store directions ({whatsAppStore.phone}).
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 8 }}>
                <button type="button" className="btn-secondary" onClick={() => setWhatsAppStore(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ background: '#16A34A' }}
                  onClick={() => {
                    showToast(`Opened WhatsApp chat with ${whatsAppStore.name}`);
                    setWhatsAppStore(null);
                  }}
                >
                  <MessageCircle size={16} />
                  Start WhatsApp Chat
                </button>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default App;
