import { Bell } from 'lucide-react';
import { TumbledryLogo } from './BrandAssets';

export function TopBar({
  unreadCount,
  onOpenNotifications,
  onLogoClick,
}) {
  return (
    <header
      style={{
        flexShrink: 0,
        zIndex: 40,
        background: 'rgba(255, 255, 255, 0.98)',
        borderBottom: '1px solid var(--td-border)',
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
      }}
    >
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="Go to Abetterlovelaundry Home"
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          minHeight: 44,
        }}
      >
        <TumbledryLogo size="md" />
      </button>

      {/* TopBar action: Notification Bell */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`Notifications, ${unreadCount} unread`}
          title="Notifications"
          style={{
            position: 'relative',
            width: 42,
            height: 42,
            borderRadius: 12,
            border: '1px solid var(--td-border)',
            background: 'var(--td-surface)',
            color: 'var(--td-text)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Bell size={19} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 6,
                right: 6,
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
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
