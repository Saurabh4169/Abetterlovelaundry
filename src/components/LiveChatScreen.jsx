import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ImagePlus,
  MessageCircle,
  Phone,
  Send,
  Package,
} from 'lucide-react';

function buildContextualReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('track') || lower.includes('4821') || lower.includes('order')) {
    return 'Order #ABL-4821 (Wash, Dry & Fold) is currently in Cleaning at Abetterlovelaundry in Saint Petersburg, FL. Estimated delivery is tomorrow by 5:00 PM.';
  }
  if (lower.includes('hour') || lower.includes('area') || lower.includes('where') || lower.includes('open')) {
    return 'We are open daily 8:00 AM – 8:00 PM, serving Saint Petersburg, St. Pete Beach, Clearwater, Pinellas Park, Largo & New Port Richey, FL.';
  }
  if (lower.includes('price') || lower.includes('rate') || lower.includes('cost') || lower.includes('iron')) {
    return 'Wash, Dry & Fold starts at $2.25/lb, Wash & Ironing at $3.50/lb, Dry Clean shirts at $6, and Shoe Care at $18/pair.';
  }
  if (lower.includes('bulk') || lower.includes('barber') || lower.includes('salon') || lower.includes('commercial')) {
    return 'We proudly handle towels, capes & linens for local barbershops, salons, and businesses! Call +1 727-601-2317 or email Abetterlovelaundry@gmail.com for a custom pickup plan.';
  }
  if (lower.includes('member') || lower.includes('10%') || lower.includes('offer') || lower.includes('discount')) {
    return 'Use code MEMBER10 at checkout for 10% OFF — member-only pricing on Wash, Ironing & Dry Clean pickups!';
  }
  if (lower.includes('stain')) {
    return 'Send a close-up photo of the stain here and our team will treat it with extra care during pickup & wash.';
  }
  return `Thanks! We’ve received your message about "${text}". For urgent requests, call +1 727-601-2317 or email Abetterlovelaundry@gmail.com.`;
}

const QUICK_CHIPS = [
  'Track #ABL-4821',
  'Hours & Pickup Areas',
  'Wash & Ironing Prices',
  'Barbershop / Bulk Quote',
  '10% Member Offer',
];

export function LiveChatScreen({
  lang,
  userName,
  onBack,
  onCallSupport,
  onOpenWhatsApp,
  onShowToast,
}) {
  const firstName = (userName || 'there').split(' ')[0];
  const [messages, setMessages] = useState([
    {
      id: 'c-1',
      sender: 'agent',
      text:
        lang === 'hi'
          ? `नमस्ते ${firstName}! Abetterlovelaundry सपोर्ट में आपका स्वागत है। हम आपकी क्या मदद कर सकते हैं?`
          : `Hi ${firstName}! Welcome to Abetterlovelaundry (Saint Petersburg, FL). How can we help with your pickup, wash, dry, fold or ironing today?`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (presetText) => {
    const clean = (presetText ?? input).trim();
    if (!clean) return;
    const nextIdx = messages.length + 1;
    setMessages((prev) => [
      ...prev,
      { id: `c-u-${nextIdx}`, sender: 'user', text: clean, time: 'Now' },
      { id: `c-a-${nextIdx + 1}`, sender: 'agent', text: buildContextualReply(clean), time: 'Now' },
    ]);
    if (!presetText) setInput('');
  };

  return (
    <div
      className="profile-enter"
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--td-bg)',
      }}
    >
      {/* Clean 54px White Header matching rest of app */}
      <header
        style={{
          flexShrink: 0,
          minHeight: 54,
          background: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: 'env(safe-area-inset-top) 10px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Profile"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: 'none',
              background: 'transparent',
              color: '#0F2334',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={22} strokeWidth={2.4} />
          </button>

          <img
            src="/logo.png"
            alt="Abetterlovelaundry"
            style={{
              width: 32,
              height: 32,
              borderRadius: 99,
              objectFit: 'cover',
              border: '1.5px solid rgba(14, 165, 233, 0.3)',
              flexShrink: 0,
            }}
          />

          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 800,
                color: '#0F2334',
                lineHeight: 1.15,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Abetterlovelaundry
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: '#0284C7', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: '#0EA5E9' }} />
              Online · St. Pete, FL
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            aria-label="Message Support"
            title="Message"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: '1px solid #E2E8F0',
              background: '#FFFFFF',
              color: '#0284C7',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <MessageCircle size={16} />
          </button>
          <button
            type="button"
            onClick={onCallSupport}
            aria-label="Call +1 727-601-2317"
            title="Call Support"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: '1px solid #E2E8F0',
              background: '#FFFFFF',
              color: '#0F2334',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Phone size={15} />
          </button>
        </div>
      </header>

      {/* Compact Active Order Context Bar */}
      <div
        style={{
          flexShrink: 0,
          margin: '10px 12px 0',
          padding: '8px 12px',
          borderRadius: 12,
          background: '#FFFFFF',
          border: '1px solid rgba(185, 212, 232, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          fontSize: 12,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#0F2334' }}>
          <Package size={14} color="#0284C7" />
          #ABL-4821 · Wash &amp; Fold
        </span>
        <span
          style={{
            fontSize: 10.5,
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: 99,
            background: '#FDF2F8',
            color: '#BE185D',
          }}
        >
          Cleaning
        </span>
      </div>

      {/* Scrollable Message Thread */}
      <div
        className="no-scrollbar"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          padding: '12px 12px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id}
              style={{
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: '82%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: isUser ? 'flex-end' : 'flex-start',
                gap: 3,
              }}
            >
              <div
                style={{
                  background: isUser
                    ? 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)'
                    : '#FFFFFF',
                  color: isUser ? '#FFFFFF' : '#0F2334',
                  border: isUser ? 'none' : '1px solid var(--td-border)',
                  borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  padding: '9px 13px',
                  fontSize: 13,
                  lineHeight: 1.45,
                  boxShadow: isUser
                    ? '0 4px 12px rgba(2, 132, 199, 0.22)'
                    : '0 2px 8px rgba(12, 74, 110, 0.05)',
                }}
              >
                {m.text}
              </div>
              <span style={{ fontSize: 10, color: '#64748B', padding: '0 4px' }}>
                {m.time}
              </span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Quick Chips + Input Composer */}
      <div
        style={{
          flexShrink: 0,
          background: '#FFFFFF',
          borderTop: '1px solid #E2E8F0',
          padding: '9px 12px max(14px, env(safe-area-inset-bottom))',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              style={{
                flex: '0 0 auto',
                height: 30,
                padding: '0 11px',
                borderRadius: 99,
                border: '1px solid rgba(14, 165, 233, 0.35)',
                background: '#F0F9FF',
                color: '#0369A1',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          style={{ display: 'flex', alignItems: 'center', gap: 7 }}
        >
          <label
            aria-label="Attach photo"
            title="Attach photo"
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              border: '1px solid #E2E8F0',
              background: '#F8FAFC',
              color: '#0284C7',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ImagePlus size={17} />
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  sendMessage(`Shared photo: ${file.name}`);
                  onShowToast(`Attached ${file.name}`);
                }
              }}
            />
          </label>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === 'hi' ? 'अपना संदेश लिखें...' : 'Type a message...'}
            aria-label="Live chat message"
            style={{
              flex: 1,
              minWidth: 0,
              height: 38,
              padding: '0 13px',
              borderRadius: 11,
              border: '1px solid #CBDCEB',
              background: '#F6FAFD',
              fontSize: 13,
              color: '#0F2334',
            }}
          />

          <button
            type="submit"
            aria-label="Send message"
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              border: 'none',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
