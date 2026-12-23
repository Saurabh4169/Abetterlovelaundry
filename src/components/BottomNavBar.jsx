import { Home, Package, ClipboardList, Store, User } from 'lucide-react';

/**
 * Exact Instagram-style docked bottom navigation bar:
 * - Flush white bar with hairline top border
 * - Clean icon-only layout (no floating pill, no text labels)
 * - Active tab in bold sky-blue (#0284C7); inactive in crisp dark slate (#1E293B)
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
        flexShrink: 0,
        zIndex: 50,
        width: '100%',
        background: '#FFFFFF',
        borderTop: '1px solid #E2E8F0',
        padding: '0 4px max(4px, env(safe-area-inset-bottom))',
        minHeight: 54,
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        alignItems: 'center',
      }}
    >
      {items.map((item) => {
        const isActive = activeTab === item.id;
        const IconComponent = item.icon;
        const iconColor = isActive ? '#0284C7' : '#1E293B';

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            title={item.label}
            style={{
              position: 'relative',
              height: 40,
              border: 'none',
              background: 'transparent',
              color: iconColor,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              cursor: 'pointer',
            }}
          >
            <IconComponent
              size={24}
              strokeWidth={isActive ? 2.5 : 1.75}
              color={iconColor}
            />

            {item.badge > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  left: '50%',
                  transform: 'translateX(4px)',
                  minWidth: 15,
                  height: 15,
                  padding: '0 4px',
                  borderRadius: 999,
                  background: '#EC4899',
                  color: '#FFFFFF',
                  fontSize: 9.5,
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
