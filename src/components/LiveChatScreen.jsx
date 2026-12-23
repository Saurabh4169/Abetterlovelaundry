import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  ImagePlus,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';

function buildContextualReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('track') || lower.includes('4821') || lower.includes('order')) {
    return 'Order ABL-4821 (Wash, Dry & Fold) is currently in Wash & Dry at Abetterlovelaundry in Saint Petersburg, FL. Estimated delivery is tomorrow at 5:00 PM.';
  }
  if (lower.includes('stain')) {
    return 'We treat everyday stains gently and carefully. Share a close-up photo here and we will note it for your pickup.';
  }
  if (lower.includes('express') || lower.includes('slot') || lower.includes('pickup')) {
    return 'Express Delivery (+66%) is available for our next pickup slots in Saint Petersburg, FL with 24-hour turnaround.';
  }
  if (lower.includes('package') || lower.includes('member')) {
    return 'Member bundles (Family Max 20%, Regular Plus 15%, Starter Value 10%) save you on wash, dry, fold & ironing pickups!';
  }
  return `Thanks! We’ve noted "${text}". Call us anytime at +1 727-601-2317 or email Abetterlovelaundry@gmail.com.`;
}

export function LiveChatScreen({
  lang,
  userName,
  onBack,
  onCallSupport,
  onOpenWhatsApp,
  onShowToast,
}) {
  const [messages, setMessages] = useState([
    {
      id: 'c-1',
      sender: 'agent',
      text:
        lang === 'hi'
          ? `नमस्ते ${userName.split(' ')[0]}! Abetterlovelaundry लाइव सपोर्ट में आपका स्वागत है। आज हम आपकी क्या मदद कर सकते हैं?`
          : `Hi ${userName.split(' ')[0]}! Welcome to Abetterlovelaundry Support. How can we help with your pickup, wash, dry, fold or delivery today?`,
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
    const userMsg = {
      id: `c-u-${nextIdx}`,
      sender: 'user',
      text: clean,
      time: 'Now',
    };
    const agentMsg = {
      id: `c-a-${nextIdx + 1}`,
      sender: 'agent',
      text: buildContextualReply(clean),
      time: 'Now',
    };
    setMessages((prev) => [...prev, userMsg, agentMsg]);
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
      {/* Dedicated Chat Page Header */}
      <div
        style={{
          flexShrink: 0,
          background: 'linear-gradient(135deg, #FFFFFF 0%, #F1FAD9 100%)',
          borderBottom: '1px solid var(--td-border)',
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Profile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              color: 'var(--td-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #97C91D 0%, #5B8C11 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Headphones size={19} />
          </div>

          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 800,
                color: 'var(--td-text)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {lang === 'hi' ? 'लाइव चैट सहायता' : 'Live Chat Support'}
            </h1>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#0284C7' }}>
              ● {lang === 'hi' ? 'ऑनलाइन' : 'Online'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            aria-label="Switch to WhatsApp"
            title="WhatsApp"
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              border: '1px solid #BBF7D0',
              background: '#F0FDF4',
              color: '#15803D',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <MessageCircle size={17} />
          </button>
          <button
            type="button"
            onClick={onCallSupport}
            aria-label="Call Support"
            title="Call Support"
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              border: '1px solid var(--td-border)',
              background: '#FFFFFF',
              color: 'var(--td-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Phone size={16} />
          </button>
        </div>
      </div>

      {/* Active Order Context Pill */}
      <div
        style={{
          flexShrink: 0,
          margin: '10px 12px 0',
          padding: '8px 12px',
          borderRadius: 13,
          background: 'rgba(255, 255, 255, 0.9)',
          border: '1px solid var(--td-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          fontSize: 12,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--td-text)' }}>
          <Sparkles size={14} color="#3F6212" />
          Active Order: ABL-4821 (Wash &amp; Fold)
        </span>
        <span style={{ fontWeight: 700, color: 'var(--td-amber-dark)' }}>Cleaning</span>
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
                    ? 'linear-gradient(135deg, #659B14 0%, #3F6212 100%)'
                    : '#FFFFFF',
                  color: isUser ? '#FFFFFF' : 'var(--td-text)',
                  border: isUser ? 'none' : '1px solid var(--td-border)',
                  borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  padding: '10px 13px',
                  fontSize: 13,
                  lineHeight: 1.45,
                  boxShadow: 'var(--td-shadow-sm)',
                }}
              >
                {m.text}
              </div>
              <span style={{ fontSize: 10.5, color: '#64748B', padding: '0 4px' }}>
                {m.time}
              </span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Quick Chips + Input Composer Docked at Bottom */}
      <div
        style={{
          flexShrink: 0,
          background: '#FFFFFF',
          borderTop: '1px solid var(--td-border)',
          padding: '10px 12px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        <div className="no-scrollbar" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
          {[
            'Track ABL-4821',
            'Stain removal query',
            'Express pickup slot',
            'Member Packages',
          ].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              style={{
                flex: '0 0 auto',
                minHeight: 32,
                padding: '4px 11px',
                borderRadius: 99,
                border: '1px solid var(--td-lime)',
                background: 'var(--td-lime-soft)',
                color: 'var(--td-lime-deep)',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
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
            aria-label="Attach garment photo"
            title="Attach photo"
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              border: '1px solid var(--td-border-strong)',
              background: 'var(--td-surface-alt)',
              color: '#3F6212',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ImagePlus size={18} />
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
            placeholder={lang === 'hi' ? 'अपना संदेश लिखें...' : 'Type your message...'}
            aria-label="Live chat message"
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: 44,
              padding: '0 13px',
              borderRadius: 13,
              border: '1.5px solid var(--td-border-strong)',
              background: 'var(--td-surface-alt)',
              fontSize: 13.5,
              color: 'var(--td-text)',
            }}
          />

          <button
            type="submit"
            className="btn-primary"
            aria-label="Send message"
            style={{ minWidth: 46, height: 44, padding: '0 14px', borderRadius: 13 }}
          >
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
