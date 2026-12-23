import { Bell, ChevronLeft } from 'lucide-react';
import { TumbledryLogo } from './BrandAssets';

export function TopBar({
  pageTitle = null,
  onBack = null,
  unreadCount = 0,
  onOpenNotifications,
  onLogoClick,
}) {
  // Minimal centered header for all screens other than Home (Hive Tennis reference style)
  if (pageTitle) {
    return (
      <header
        style={{
          flexShrink: 0,
          zIndex: 40,
          background: 'rgba(255, 255, 255, 0.98)',
          borderBottom: '1px solid rgba(185, 212, 232, 0.55)',
          padding: '8px 12px',
          minHeight: 54,
          display: 'grid',
          gridTemplateColumns: '44px 1fr 44px',
          alignItems: 'center',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          style={{
            width: 40,
            height: 40,
            background: 'transparent',
            border: 'none',
            borderRadius: 12,
            color: '#0F2334',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          <ChevronLeft size={23} strokeWidth={2.4} />
        </button>

        <h1
          style={{
            margin: 0,
            textAlign: 'center',
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            color: '#0F2334',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {pageTitle}
        </h1>

        <div aria-hidden="true" />
      </header>
    );
  }

  // Home TopBar: Logo + Notification Bell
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
