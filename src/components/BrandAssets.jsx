/**
 * A Better Love Laundry brand mark inspired by the Facebook page:
 * - Circular washing-machine & soap-bubble emblem (/logo.png)
 * - Clean "Abetterlovelaundry" wordmark with sky-blue & pink heart accent
 * - "WASH, DRY, FOLD & DELIVER" subtitle
 */
export function TumbledryLogo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const titleSize = size === 'sm' ? 13.5 : size === 'lg' ? 18 : 15;
  const subSize = size === 'sm' ? 7.5 : size === 'lg' ? 9 : 8;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <img
        src="/logo.png"
        alt="Abetterlovelaundry logo"
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: 999,
          objectFit: 'cover',
          border: '1.5px solid rgba(14, 165, 233, 0.35)',
          boxShadow: '0 2px 8px rgba(14, 165, 233, 0.18)',
          flexShrink: 0,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, textAlign: 'left' }}>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: titleSize,
            letterSpacing: '-0.4px',
            color: '#0C4A6E',
            whiteSpace: 'nowrap',
          }}
        >
          Abetter<span style={{ color: '#0EA5E9' }}>love</span>
          <span style={{ color: '#EC4899' }}>laundry</span>
        </span>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: subSize,
            letterSpacing: '1.1px',
            color: '#475569',
            marginTop: 2,
            whiteSpace: 'nowrap',
          }}
        >
          WASH &amp; IRONING
        </span>
      </div>
    </div>
  );
}

/**
 * Custom crisp SVG icons for all 7 laundry services.
 */
export function ServiceIcon({ serviceId, active = false, size = 30 }) {
  const primary = active ? '#0369A1' : '#0EA5E9';
  const accent = active ? '#BE185D' : '#EC4899';
  const slate = '#0F2942';

  switch (serviceId) {
    case 'dry-clean':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 6C16.6 6 15.5 7 15.5 8.3C15.5 9.3 16.2 10 17.2 10.4L18 11L6 18.5C5 19.1 5.4 20.5 6.6 20.5H29.4C30.6 20.5 31 19.1 30 18.5L18 11" stroke={slate} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 20.5V29.5C10 30.3 10.7 31 11.5 31H24.5C25.3 31 26 30.3 26 29.5V20.5" fill={primary} fillOpacity="0.18" stroke={primary} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M15 21L18 25L21 21" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'wash-steam-iron':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="24" height="23" rx="5" fill={primary} fillOpacity="0.14" stroke={slate} strokeWidth="2" />
          <circle cx="18" cy="20" r="6" fill="#FFFFFF" stroke={primary} strokeWidth="2.1" />
          <path d="M13.5 20.5C15 19 16.8 22 18.5 20.2C19.8 18.9 21 19.5 22 20.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="11.5" cy="11.2" r="1.3" fill={accent} />
          <circle cx="15.5" cy="11.2" r="1.3" fill={primary} />
        </svg>
      );
    case 'wash-fold':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="7" y="19" width="22" height="6" rx="2.5" fill={primary} fillOpacity="0.22" stroke={primary} strokeWidth="2" />
          <rect x="8.5" y="13" width="19" height="6" rx="2.5" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2" />
          <rect x="10" y="7.5" width="16" height="5.5" rx="2.5" fill="#FFFFFF" stroke={slate} strokeWidth="2" />
          <path d="M14 27.5H22" stroke={slate} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'shoe-cleaning':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 23.5C6 21 7.5 18.5 9.5 16L12.5 12.5L17.5 16.5C20 18.2 24 19 28.5 19.8C30 20.1 31 21.4 31 23V25.5H6V23.5Z" fill={accent} fillOpacity="0.2" stroke={slate} strokeWidth="2" strokeLinejoin="round" />
          <path d="M6 25.5H31V27.5C31 28.3 30.3 29 29.5 29H7.5C6.7 29 6 28.3 6 27.5V25.5Z" fill={primary} fillOpacity="0.25" stroke={primary} strokeWidth="1.9" />
          <path d="M16 15.5L18.5 13.5M19 17.5L21 15.5" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'steam-iron':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M8 24.5H29C29 19 25 15.5 19 15.5H12.5L9.5 20.5L8 24.5Z" fill={accent} fillOpacity="0.22" stroke={slate} strokeWidth="2" strokeLinejoin="round" />
          <path d="M13 15.5L15 11.5H24" stroke={slate} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 28.5L13.5 27M18 29L18 27M24 28.5L22.5 27" stroke={primary} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'premium-laundry':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M8 14L12 25.5H24L28 14L22.5 17.5L18 10.5L13.5 17.5L8 14Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
          <rect x="11" y="25.5" width="14" height="3.5" rx="1.5" fill={primary} stroke={slate} strokeWidth="1.6" />
          <circle cx="18" cy="7.5" r="1.5" fill={primary} />
        </svg>
      );
    case 'laundry-whites':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M12 9L15 7.5C16.2 9 19.8 9 21 7.5L24 9L29 13L26 17.5L23.5 16V28.5H12.5V16L10 17.5L7 13L12 9Z" fill="#FFFFFF" stroke={slate} strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 14L19.1 16.9L22 18L19.1 19.1L18 22L16.9 19.1L14 18L16.9 16.9L18 14Z" fill={primary} />
          <circle cx="25.5" cy="23.5" r="1.6" fill={accent} />
        </svg>
      );
    default:
      return null;
  }
}
