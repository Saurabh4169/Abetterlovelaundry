import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, User } from 'lucide-react';

export function WelcomeScreen({ onLoginSuccess, onSignUpSuccess, onGuestExplore }) {
  const [authSheet, setAuthSheet] = useState(null); // null | 'login' | 'signup'
  const [loginEmail, setLoginEmail] = useState('Abetterlovelaundry@gmail.com');
  const [loginPassword, setLoginPassword] = useState('demo1234');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupCity, setSignupCity] = useState('Saint Petersburg, FL');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) return;
    onLoginSuccess(loginEmail.trim());
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim()) return;
    onSignUpSuccess({
      name: signupName.trim(),
      email: signupEmail.trim(),
      addressSubtitle: `${signupCity.trim()}, United States`,
    });
  };

  return (
    <div
      className="profile-enter"
      style={{
        position: 'relative',
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        background: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* Top Storefront Hero Image Section (clean photo, no floating logo overlay) */}
      <div
        style={{
          position: 'relative',
          flex: '1.18 1 0%',
          minHeight: 290,
          background: 'linear-gradient(155deg, #0C4A6E 0%, #0284C7 55%, #38BDF8 100%)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '22px 22px 64px',
        }}
      >
        <img
          src="/storefront-hero.jpg"
          alt="A Better Love Laundry — Saint Petersburg, FL"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 42%',
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(12, 74, 110, 0.12) 0%, rgba(12, 74, 110, 0.08) 52%, rgba(12, 74, 110, 0.36) 100%)',
          }}
        />
      </div>

      {/* Curved White Lower Section */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          background: '#FFFFFF',
          marginTop: -42,
          padding: '6px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Smooth Convex Arch Curve */}
        <svg
          viewBox="0 0 400 44"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -43,
            left: 0,
            width: '100%',
            height: 44,
            display: 'block',
          }}
        >
          <path d="M0,44 Q200,-12 400,44 L400,44 L0,44 Z" fill="#FFFFFF" />
        </svg>

        <h1
          style={{
            margin: '4px 0 6px',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '-0.3px',
            color: '#0C4A6E',
          }}
        >
          Abetterlovelaundry
        </h1>

        <p
          style={{
            margin: '0 0 22px',
            fontSize: 13.5,
            lineHeight: 1.5,
            color: '#475569',
            maxWidth: 290,
          }}
        >
          <strong style={{ color: '#0284C7' }}>A Better Love For Your Laundry!!</strong>
          <br />
          Wash &amp; Ironing • Pick up, dry, fold &amp; deliver
          <br />
          Saint Petersburg, FL • +1 727-601-2317
        </p>

        {/* Pill CTA Buttons */}
        <div style={{ width: '100%', maxWidth: 296, display: 'flex', flexDirection: 'column', gap: 11 }}>
          <button
            type="button"
            onClick={() => {
              if (!loginEmail) setLoginEmail('Abetterlovelaundry@gmail.com');
              if (!loginPassword) setLoginPassword('demo1234');
              setAuthSheet('login');
            }}
            style={{
              width: '100%',
              minHeight: 48,
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
              color: '#FFFFFF',
              fontSize: 14.5,
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(3, 105, 161, 0.28)',
            }}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setAuthSheet('signup')}
            style={{
              width: '100%',
              minHeight: 48,
              borderRadius: 999,
              border: '1.5px solid #B9D4E8',
              background: '#FFFFFF',
              color: '#0C4A6E',
              fontSize: 14.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Sign Up
          </button>
        </div>

        <button
          type="button"
          onClick={onGuestExplore}
          style={{
            marginTop: 14,
            background: 'transparent',
            border: 'none',
            color: '#0369A1',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
            padding: '4px 10px',
          }}
        >
          Explore as Guest →
        </button>

        <div
          style={{
            marginTop: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 11,
            fontWeight: 600,
            color: '#64748B',
          }}
        >
          <ShieldCheck size={13} color="#0369A1" />
          <span>Local Service • Open Now • Saint Petersburg, FL</span>
        </div>
      </div>

      {/* Email & Password Login / Sign Up Bottom Sheet */}
      {authSheet && (
        <div className="sheet-backdrop" onClick={() => setAuthSheet(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <button
                type="button"
                aria-label="Back"
                onClick={() => setAuthSheet(null)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: '1px solid var(--td-border)',
                  background: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ArrowLeft size={16} />
              </button>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
                  {authSheet === 'login' ? 'Login to Your Account' : 'Create Abetterlovelaundry Account'}
                </h2>
                <span style={{ fontSize: 12, color: 'var(--td-text-secondary)' }}>
                  {authSheet === 'login'
                    ? 'Sign in with your email and password'
                    : 'Get 10% OFF — Member only'}
                </span>
              </div>
            </div>

            {authSheet === 'login' ? (
              <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Email Address
                  <div style={{ position: 'relative', marginTop: 4 }}>
                    <Mail
                      size={15}
                      color="#5B7184"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        padding: '0 12px 0 36px',
                        borderRadius: 12,
                        border: '1.5px solid var(--td-border-strong)',
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    />
                  </div>
                </label>

                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Password
                  <div style={{ position: 'relative', marginTop: 4 }}>
                    <Lock
                      size={15}
                      color="#5B7184"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        padding: '0 12px 0 36px',
                        borderRadius: 12,
                        border: '1.5px solid var(--td-border-strong)',
                        fontSize: 14,
                      }}
                    />
                  </div>
                </label>

                <button type="submit" className="btn-primary" style={{ borderRadius: 999, marginTop: 2 }}>
                  <CheckCircle2 size={17} />
                  <span>Login</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Full Name
                  <div style={{ position: 'relative', marginTop: 4 }}>
                    <User
                      size={15}
                      color="#5B7184"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="e.g., Jordan Taylor"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        padding: '0 12px 0 36px',
                        borderRadius: 12,
                        border: '1.5px solid var(--td-border-strong)',
                        fontSize: 13.5,
                      }}
                    />
                  </div>
                </label>

                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Email Address
                  <div style={{ position: 'relative', marginTop: 4 }}>
                    <Mail
                      size={15}
                      color="#5B7184"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="you@example.com"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        padding: '0 12px 0 36px',
                        borderRadius: 12,
                        border: '1.5px solid var(--td-border-strong)',
                        fontSize: 13.5,
                      }}
                    />
                  </div>
                </label>

                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Password
                  <div style={{ position: 'relative', marginTop: 4 }}>
                    <Lock
                      size={15}
                      color="#5B7184"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Create a password (min 6 chars)"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        padding: '0 12px 0 36px',
                        borderRadius: 12,
                        border: '1.5px solid var(--td-border-strong)',
                        fontSize: 13.5,
                      }}
                    />
                  </div>
                </label>

                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  City &amp; State
                  <input
                    type="text"
                    required
                    value={signupCity}
                    onChange={(e) => setSignupCity(e.target.value)}
                    style={{
                      width: '100%',
                      minHeight: 44,
                      marginTop: 4,
                      padding: '0 12px',
                      borderRadius: 12,
                      border: '1.5px solid var(--td-border-strong)',
                      fontSize: 13.5,
                    }}
                  />
                </label>

                <button type="submit" className="btn-primary" style={{ borderRadius: 999, marginTop: 4 }}>
                  <Sparkles size={16} />
                  <span>Create Account &amp; Claim 10% OFF</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
