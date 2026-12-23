import { Home, Package, ClipboardList, Store, User } from 'lucide-react';

/**
 * Single Floating White Pill Bottom Navigation Bar
 * in Abetterlovelaundry's clean white / sky-blue / pink palette.
 */
export function BottomNavBar({ activeTab, onSelectTab, pendingOrdersCount, strings }) {
  const items = [
    { id: 'home', label: strings.navHome, icon: Home },
    { id: 'packages', label: strings.navPackages, icon: Package },
    { id: 'orders', label: strings.navOrders, icon: ClipboardList, badge: pendingOrdersCount },
    { id: 'stores', label: strings.navStores, icon: Store },
    { id: 'profile', label: strings.navProfile, icon: User },
  ];

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      style={{
        position: 'absolute',
        bottom: 14,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 20px)',
        zIndex: 50,
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderRadius: 999,
        padding: '6px 7px',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        alignItems: 'center',
        gap: 3,
        boxShadow: '0 12px 30px rgba(12, 74, 110, 0.14), 0 2px 8px rgba(12, 74, 110, 0.06)',
        border: '1px solid rgba(14, 165, 233, 0.18)',
      }}
    >
      {items.map((item) => {
        const isActive = activeTab === item.id;
        const IconComponent = item.icon;
        const contentColor = isActive ? '#FFFFFF' : '#334155';

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            style={{
              position: 'relative',
              minHeight: 54,
              border: 'none',
              borderRadius: 999,
              background: isActive
                ? 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)'
                : 'transparent',
              boxShadow: isActive ? '0 5px 14px rgba(2, 132, 199, 0.34)' : 'none',
              color: contentColor,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              padding: '6px 2px',
              cursor: 'pointer',
              transition: 'background 0.18s ease, box-shadow 0.18s ease, color 0.18s ease',
            }}
          >
            <IconComponent size={19} strokeWidth={isActive ? 2.3 : 1.9} color={contentColor} />

            <span
              style={{
                fontSize: 10.5,
                fontWeight: isActive ? 700 : 600,
                lineHeight: 1.1,
                letterSpacing: '-0.1px',
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </span>

            {item.badge > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 5,
                  right: 11,
                  minWidth: 17,
                  height: 17,
                  padding: '0 4px',
                  borderRadius: 999,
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
    </nav>
  );
}
