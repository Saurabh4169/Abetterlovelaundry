import { Home, Package, ClipboardList, User, Store } from 'lucide-react';

/**
 * Floating Dual-Pill Bottom Navigation Bar:
 * - Left pill: Home | Packages | Orders | Profile
 * - Right detached pill: Stores
 */
export function BottomNavBar({ activeTab, onSelectTab, pendingOrdersCount, strings }) {
  const mainItems = [
    { id: 'home', label: strings.navHome, icon: Home },
    { id: 'packages', label: strings.navPackages, icon: Package },
    { id: 'orders', label: strings.navOrders, icon: ClipboardList, badge: pendingOrdersCount },
    { id: 'profile', label: strings.navProfile, icon: User },
  ];

  const isStoresActive = activeTab === 'stores';

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      style={{
        position: 'absolute',
        bottom: 14,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 22px)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        pointerEvents: 'none',
      }}
    >
      {/* Left 4-tab floating white pill */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          background: '#FFFFFF',
          borderRadius: 24,
          padding: '7px 7px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 3,
          boxShadow: 'var(--td-shadow-nav)',
          border: '1px solid rgba(14, 165, 233, 0.22)',
          pointerEvents: 'auto',
        }}
      >
        {mainItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;
          const iconColor = isActive ? '#0369A1' : '#1E293B';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              style={{
                position: 'relative',
                minHeight: 58,
                border: 'none',
                borderRadius: 16,
                background: isActive ? 'var(--td-lime-tint)' : 'transparent',
                color: iconColor,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                padding: '6px 3px',
                cursor: 'pointer',
                transition: 'background 0.16s ease, transform 0.12s ease',
              }}
            >
              <IconComponent size={20} strokeWidth={isActive ? 2.3 : 1.9} color={iconColor} />

              <span
                style={{
                  fontSize: 11,
                  fontWeight: isActive ? 700 : 600,
                  lineHeight: 1.1,
                  letterSpacing: '-0.1px',
                }}
              >
                {item.label}
              </span>

              {item.badge > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 10,
                    minWidth: 16,
                    height: 16,
                    padding: '0 4px',
                    borderRadius: 99,
                    background: '#EC4899',
                    color: '#FFFFFF',
                    fontSize: 10,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1.5px solid #FFFFFF',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Right detached floating pill: Stores */}
      <button
        type="button"
        onClick={() => onSelectTab('stores')}
        aria-label={strings.navStores}
        aria-current={isStoresActive ? 'page' : undefined}
        style={{
          width: 'clamp(60px, 17vw, 70px)',
          flexShrink: 0,
          minHeight: 72,
          borderRadius: 24,
          background: isStoresActive ? '#E0F2FE' : '#FFFFFF',
          border: isStoresActive
            ? '1.5px solid var(--td-lime)'
            : '1px solid rgba(14, 165, 233, 0.22)',
          boxShadow: 'var(--td-shadow-nav)',
          color: isStoresActive ? '#0369A1' : '#1E293B',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          padding: '8px 5px',
          cursor: 'pointer',
          pointerEvents: 'auto',
          transition: 'background 0.16s ease, border-color 0.16s ease',
        }}
      >
        <Store size={21} strokeWidth={isStoresActive ? 2.3 : 1.9} />
        <span style={{ fontSize: 11, fontWeight: isStoresActive ? 700 : 600 }}>
          {strings.navStores}
        </span>
      </button>
    </nav>
  );
}
