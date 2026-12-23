import { Bell, ChevronLeft } from 'lucide-react';
import { TumbledryLogo } from './BrandAssets';

export function TopBar({
  pageTitle = null,
  onBack = null,
  unreadCount = 0,
  onOpenNotifications,
  onLogoClick,
}) {
  // Minimal centered header for all screens other than Home
  if (pageTitle) {
    return (
      <header
        style={{
          flexShrink: 0,
          zIndex: 40,
          minHeight: 54,
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: 'env(safe-area-inset-top) 10px 0',
          display: 'grid',
          gridTemplateColumns: '40px 1fr 40px',
          alignItems: 'center',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          style={{
            width: 38,
            height: 38,
            background: 'transparent',
            border: 'none',
            borderRadius: 10,
            color: '#0F2334',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          <ChevronLeft size={22} strokeWidth={2.4} />
        </button>

        <h1
          style={{
            margin: 0,
            textAlign: 'center',
            fontSize: 14.5,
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

  // Home TopBar: Compact height matching the lower nav bar (54px)
  return (
    <header
      style={{
        flexShrink: 0,
        zIndex: 40,
        minHeight: 54,
        background: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        padding: 'env(safe-area-inset-top) 12px 0',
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
          height: 38,
          minWidth: 0,
          overflow: 'hidden',
        }}
      >
        <TumbledryLogo size="sm" />
      </button>

      <button
        type="button"
        onClick={onOpenNotifications}
        aria-label={`Notifications, ${unreadCount} unread`}
        title="Notifications"
        style={{
          position: 'relative',
          width: 36,
          height: 36,
          borderRadius: 10,
          border: '1px solid #E2E8F0',
          background: '#FFFFFF',
          color: '#1E293B',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: 4,
              right: 4,
              minWidth: 15,
              height: 15,
              padding: '0 4px',
              borderRadius: 99,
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
            {unreadCount}
          </span>
        )}
      </button>
    </header>
  );
}
