import React, { useEffect, useRef, useState } from 'react';

type EsopStep = 'otp' | 'user' | 'company' | 'security' | 'done';
type HeaderMenu = 'products' | 'billing' | null;

const PRODUCTS_MENU = [
  { id: 'network-edge', label: 'Network Edge', kind: 'nodes' },
  { id: 'millenniumdb', label: 'MillenniumDB', kind: 'db' },
  { id: 'smart-key', label: 'Smart Key', kind: 'key' },
  { id: 'precision-time', label: 'Precision Time', kind: 'time' },
  { id: 'smartview', label: 'IBX SmartView', kind: 'text' },
  { id: 'edge-metal', label: 'Edge Metal', kind: 'text' },
  { id: 'chronos', label: 'Project Chronos', kind: 'text' },
] as const;

const BILLING_MENU = [
  'Billing Overview',
  'Payment Information',
  'Order History',
  'Invoice History',
  'Subscriptions',
];

const SECURITY_QUESTIONS_1 = [
  'What was the name of your first employer?',
  'In what city did you graduate high school?',
  'What was the model of your first car?',
];

const SECURITY_QUESTIONS_2 = [
  'What is the name of the street you grew up on?',
  'What was your childhood nickname?',
  'What is your favorite city to visit?',
];

const SECURITY_QUESTIONS_3 = [
  'What was the name of your first pet?',
  'What was the name of your elementary school?',
  'In what city was your first data center deployment?',
];

const COUNTRIES = ['United States', 'United Kingdom', 'Germany', 'Singapore', 'Japan', 'Australia'];

const STATES_BY_COUNTRY: Record<string, string[]> = {
  'United States': ['California', 'New York', 'Virginia', 'Texas', 'Washington'],
  'United Kingdom': ['Greater London', 'Manchester', 'Edinburgh'],
  Germany: ['Hesse (Frankfurt)', 'Bavaria (Munich)', 'Berlin'],
  Singapore: ['Central Region', 'West Region'],
  Japan: ['Tokyo', 'Osaka'],
  Australia: ['New South Wales', 'Victoria'],
};

const EquinixMiniLogo: React.FC = () => (
  <svg width="24" height="15" viewBox="0 0 36 22" fill="none" aria-hidden="true">
    <path
      d="M2 19V5.5l4-2.5v16H2Zm6.5 0V3l4 2.5V19h-4ZM16 19V5.5L20 3v16h-4Zm6.5 0V3l4 2.5V19h-4ZM30 19V5.5L34 3v16h-4Z"
      fill="#ED1C24"
    />
  </svg>
);

export const PortalOnboardingFlow: React.FC = () => {
  const [step, setStep] = useState<EsopStep>('otp');
  const [openMenu, setOpenMenu] = useState<HeaderMenu>(null);
  const [selectedNavNote, setSelectedNavNote] = useState<string | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [otp, setOtp] = useState('482916');
  const [otpResent, setOtpResent] = useState(false);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');

  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [regionState, setRegionState] = useState('California');

  const [q1, setQ1] = useState(SECURITY_QUESTIONS_1[0]);
  const [a1, setA1] = useState('');
  const [q2, setQ2] = useState(SECURITY_QUESTIONS_2[0]);
  const [a2, setA2] = useState('');
  const [q3, setQ3] = useState(SECURITY_QUESTIONS_3[0]);
  const [a3, setA3] = useState('');
  const [pin, setPin] = useState('');
  const [agreed, setAgreed] = useState(true);

  const stepIndex = step === 'user' ? 1 : step === 'company' ? 2 : step === 'security' ? 3 : step === 'done' ? 4 : 0;

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    const states = STATES_BY_COUNTRY[nextCountry] ?? [];
    setRegionState(states[0] ?? '');
  };

  const handleResendOtp = () => {
    setOtpResent(true);
    setTimeout(() => setOtpResent(false), 3000);
  };

  const handleRestart = () => {
    setStep('otp');
    setOtp('482916');
    setOtpResent(false);
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setFirstName('');
    setLastName('');
    setPhone('');
    setCompanyName('');
    setJobTitle('');
    setStreetAddress('');
    setCity('');
    setPostalCode('');
    setCountry('United States');
    setRegionState('California');
    setQ1(SECURITY_QUESTIONS_1[0]);
    setA1('');
    setQ2(SECURITY_QUESTIONS_2[0]);
    setA2('');
    setQ3(SECURITY_QUESTIONS_3[0]);
    setA3('');
    setPin('');
    setAgreed(true);
  };

  const displayAccountName =
    [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || 'Alex Morgan';
  const displayEmail = username.trim() || 'alex.morgan@company.com';
  const displayCompany = companyName.trim() || 'Northstar Infrastructure';

  return (
    <figure className="esop-figure">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">ESOP · Unified Registration Flow</span>
          <span className="mdb-figure-cue">
            Interactive 4-step front door · verify once via OTP and register across all Edge services
          </span>
        </div>

        <div className="mdb-segmented" role="tablist" aria-label="ESOP registration steps">
          {(
            [
              { id: 'otp', label: 'OTP' },
              { id: 'user', label: '1. User' },
              { id: 'company', label: '2. Company' },
              { id: 'security', label: '3. Security' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={step === tab.id || (tab.id === 'security' && step === 'done')}
              className={`mdb-segmented__btn${
                step === tab.id || (tab.id === 'security' && step === 'done') ? ' is-active' : ''
              }`}
              onClick={() => setStep(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="esop-shell"
        role="region"
        aria-label="Equinix Edge Services Onboarding Portal interactive registration flow"
      >
        {/* Top Equinix Header with live Products & My Billing dropdowns */}
        <div className="esop-header" ref={headerRef}>
          <div className="esop-header__brand">
            <EquinixMiniLogo />
            <span className="esop-header__wordmark">
              <strong>EQUINIX</strong> EDGE SERVICES
            </span>
          </div>
          <div className="esop-header__nav" aria-label="Portal sections">
            <div className="esop-menu-wrap">
              <button
                type="button"
                className={`esop-header__link${openMenu === 'products' ? ' is-open' : ''}`}
                aria-expanded={openMenu === 'products'}
                onClick={() => setOpenMenu((m) => (m === 'products' ? null : 'products'))}
              >
                Products
              </button>
              {openMenu === 'products' && (
                <div className="esop-dropdown" role="menu" aria-label="Equinix Edge Services products">
                  {PRODUCTS_MENU.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      className="esop-dropdown__item"
                      onClick={() => {
                        setSelectedNavNote(`${item.label} selected — included with one Edge Services login`);
                        setOpenMenu(null);
                      }}
                    >
                      <span className="esop-dropdown__icon" aria-hidden="true">
                        {item.kind === 'nodes' && (
                          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                            <circle cx="9" cy="5" r="2.6" fill="#ED1C24" />
                            <circle cx="5.2" cy="12" r="2.6" fill="#ED1C24" />
                            <circle cx="12.8" cy="12" r="2.6" fill="#ED1C24" />
                          </svg>
                        )}
                        {item.kind === 'db' && (
                          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                            <circle cx="7" cy="9" r="5" stroke="#ED1C24" strokeWidth="1.4" />
                            <rect x="9.5" y="6.5" width="6.5" height="7.5" rx="1.4" fill="#FFFFFF" stroke="#ED1C24" strokeWidth="1.4" />
                          </svg>
                        )}
                        {item.kind === 'key' && (
                          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                            <path d="M13.5 12H5a2.8 2.8 0 0 1-.4-5.56A3.8 3.8 0 0 1 11.7 5a3 3 0 0 1 1.8 7Z" stroke="#ED1C24" strokeWidth="1.35" />
                          </svg>
                        )}
                        {item.kind === 'time' && (
                          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                            <circle cx="9" cy="9" r="6" stroke="#ED1C24" strokeWidth="1.35" />
                            <path d="M9 5.8V9l2.4 1.6" stroke="#ED1C24" strokeWidth="1.35" strokeLinecap="round" />
                          </svg>
                        )}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="esop-header__static">Contact</span>
            <span className="esop-header__static">Documentation</span>
            <span className="esop-header__static">Console</span>

            <div className="esop-menu-wrap">
              <button
                type="button"
                className={`esop-header__link${openMenu === 'billing' ? ' is-open' : ''}`}
                aria-expanded={openMenu === 'billing'}
                onClick={() => setOpenMenu((m) => (m === 'billing' ? null : 'billing'))}
              >
                My Billing
              </button>
              {openMenu === 'billing' && (
                <div className="esop-dropdown esop-dropdown--right" role="menu" aria-label="My Billing links">
                  {BILLING_MENU.map((label) => (
                    <button
                      key={label}
                      type="button"
                      role="menuitem"
                      className="esop-dropdown__item"
                      onClick={() => {
                        setSelectedNavNote(`${label} — available in your unified account after registration`);
                        setOpenMenu(null);
                      }}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {selectedNavNote && (
          <div className="esop-nav-toast" role="status">
            <span>{selectedNavNote}</span>
            <button
              type="button"
              className="esop-nav-toast__close"
              onClick={() => setSelectedNavNote(null)}
              aria-label="Dismiss notice"
            >
              ×
            </button>
          </div>
        )}

        {/* Main Centered Canvas */}
        <div className="esop-canvas">
          {step !== 'otp' && (
            <nav className="esop-stepper" aria-label="Registration progress">
              {(
                [
                  { id: 'user', num: 1, label: 'User Information' },
                  { id: 'company', num: 2, label: 'Company Information' },
                  { id: 'security', num: 3, label: 'Security' },
                ] as const
              ).map((item, idx) => {
                const isDone = stepIndex > item.num;
                const isCurrent = step === item.id;
                return (
                  <React.Fragment key={item.id}>
                    {idx > 0 && (
                      <span
                        className={`esop-stepper__line${isDone || isCurrent ? ' is-reached' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      className={`esop-stepper__step${isCurrent ? ' is-current' : ''}${
                        isDone ? ' is-done' : ''
                      }`}
                      onClick={() => setStep(item.id)}
                    >
                      <span className="esop-stepper__circle">{isDone ? '✓' : item.num}</span>
                      <span className="esop-stepper__label">{item.label}</span>
                    </button>
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          {step === 'otp' && (
            <form
              className="esop-form esop-form--otp"
              onSubmit={(e) => {
                e.preventDefault();
                setStep('user');
              }}
            >
              <div className="esop-head">
                <h3 className="esop-title">Email Verification</h3>
                <p className="esop-sub">
                  We’ve sent an email with a One Time Password to continue with your account registration.
                </p>
              </div>

              <div className="esop-field">
                <label htmlFor="esop-otp" className="esop-label">
                  One Time Password
                </label>
                <input
                  id="esop-otp"
                  type="text"
                  inputMode="numeric"
                  className="esop-input mcu-tabular"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit code"
                />
                <div className="esop-otp-row">
                  {otpResent ? (
                    <span className="esop-otp-sent">New verification code sent</span>
                  ) : (
                    <span />
                  )}
                  <button type="button" className="esop-link-btn" onClick={handleResendOtp}>
                    Click here to resend OTP
                  </button>
                </div>
              </div>

              <div className="esop-actions">
                <button type="submit" className="esop-btn-primary">
                  Continue to Registration
                </button>
              </div>
            </form>
          )}

          {step === 'user' && (
            <form
              className="esop-form"
              onSubmit={(e) => {
                e.preventDefault();
                setStep('company');
              }}
            >
              <div className="esop-head">
                <h3 className="esop-title">User Information</h3>
                <p className="esop-sub">
                  We’ll need some information about you to fill out your user profile and be able to contact you.
                </p>
              </div>

              <div className="esop-field">
                <label htmlFor="esop-username" className="esop-label">
                  Username
                </label>
                <input
                  id="esop-username"
                  type="email"
                  className="esop-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="alex.morgan@company.com"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-password" className="esop-label">
                  Password
                </label>
                <input
                  id="esop-password"
                  type="password"
                  className="esop-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-confirm" className="esop-label">
                  Confirm Password
                </label>
                <input
                  id="esop-confirm"
                  type="password"
                  className="esop-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                />
              </div>

              <div className="esop-grid-2">
                <div className="esop-field">
                  <label htmlFor="esop-first" className="esop-label">
                    First Name
                  </label>
                  <input
                    id="esop-first"
                    type="text"
                    className="esop-input"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                  />
                </div>

                <div className="esop-field">
                  <label htmlFor="esop-last" className="esop-label">
                    Last Name
                  </label>
                  <input
                    id="esop-last"
                    type="text"
                    className="esop-input"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Morgan"
                  />
                </div>
              </div>

              <div className="esop-field">
                <label htmlFor="esop-phone" className="esop-label">
                  Phone Number
                </label>
                <input
                  id="esop-phone"
                  type="tel"
                  className="esop-input mcu-tabular"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(415) 555-0148"
                />
              </div>

              <div className="esop-actions">
                <button type="submit" className="esop-btn-primary">
                  Continue to Company Information
                </button>
              </div>
            </form>
          )}

          {step === 'company' && (
            <form
              className="esop-form"
              onSubmit={(e) => {
                e.preventDefault();
                setStep('security');
              }}
            >
              <div className="esop-head">
                <h3 className="esop-title">Company Information</h3>
                <p className="esop-sub">
                  We’ll also need some information about the company you are representing.
                </p>
              </div>

              <div className="esop-field">
                <label htmlFor="esop-company" className="esop-label">
                  Company Name
                </label>
                <input
                  id="esop-company"
                  type="text"
                  className="esop-input"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Northstar Infrastructure"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-title" className="esop-label">
                  Job Title
                </label>
                <input
                  id="esop-title"
                  type="text"
                  className="esop-input"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Infrastructure Architect"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-address" className="esop-label">
                  Street Address
                </label>
                <textarea
                  id="esop-address"
                  rows={3}
                  className="esop-textarea"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="1200 Market St, Suite 400"
                />
              </div>

              <div className="esop-grid-city">
                <div className="esop-field">
                  <label htmlFor="esop-city" className="esop-label">
                    City
                  </label>
                  <input
                    id="esop-city"
                    type="text"
                    className="esop-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="San Francisco"
                  />
                </div>

                <div className="esop-field">
                  <label htmlFor="esop-postal" className="esop-label">
                    Postal Code
                  </label>
                  <input
                    id="esop-postal"
                    type="text"
                    className="esop-input mcu-tabular"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="94103"
                  />
                </div>
              </div>

              <div className="esop-grid-city">
                <div className="esop-field">
                  <label htmlFor="esop-country" className="esop-label">
                    Country
                  </label>
                  <select
                    id="esop-country"
                    className="esop-select"
                    value={country}
                    onChange={(e) => handleCountryChange(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="esop-field">
                  <label htmlFor="esop-state" className="esop-label">
                    State / Region
                  </label>
                  <select
                    id="esop-state"
                    className="esop-select"
                    value={regionState}
                    onChange={(e) => setRegionState(e.target.value)}
                  >
                    {(STATES_BY_COUNTRY[country] ?? ['Default Region']).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="esop-actions">
                <button type="button" className="esop-btn-back" onClick={() => setStep('user')}>
                  Back
                </button>
                <button type="submit" className="esop-btn-primary">
                  Continue to Security Questions
                </button>
              </div>
            </form>
          )}

          {step === 'security' && (
            <form
              className="esop-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!agreed) return;
                setStep('done');
              }}
            >
              <div className="esop-head">
                <h3 className="esop-title">Security</h3>
                <p className="esop-sub">
                  Enter security questions and a recovery PIN to verify your identity in case of emergency.
                </p>
              </div>

              <div className="esop-field">
                <label htmlFor="esop-q1" className="esop-label">
                  Security Question 1
                </label>
                <select
                  id="esop-q1"
                  className="esop-select"
                  value={q1}
                  onChange={(e) => setQ1(e.target.value)}
                >
                  {SECURITY_QUESTIONS_1.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="esop-input"
                  aria-label="Answer to Security Question 1"
                  value={a1}
                  onChange={(e) => setA1(e.target.value)}
                  placeholder="Answer"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-q2" className="esop-label">
                  Security Question 2
                </label>
                <select
                  id="esop-q2"
                  className="esop-select"
                  value={q2}
                  onChange={(e) => setQ2(e.target.value)}
                >
                  {SECURITY_QUESTIONS_2.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="esop-input"
                  aria-label="Answer to Security Question 2"
                  value={a2}
                  onChange={(e) => setA2(e.target.value)}
                  placeholder="Answer"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-q3" className="esop-label">
                  Security Question 3
                </label>
                <select
                  id="esop-q3"
                  className="esop-select"
                  value={q3}
                  onChange={(e) => setQ3(e.target.value)}
                >
                  {SECURITY_QUESTIONS_3.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="esop-input"
                  aria-label="Answer to Security Question 3"
                  value={a3}
                  onChange={(e) => setA3(e.target.value)}
                  placeholder="Answer"
                />
              </div>

              <div className="esop-field">
                <label htmlFor="esop-pin" className="esop-label">
                  Recovery PIN
                </label>
                <input
                  id="esop-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  className="esop-input mcu-tabular"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4–6 digit PIN"
                />
              </div>

              <label className="esop-consent">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>
                  By signing up you agree to our <span className="esop-consent__link">terms of use</span> and{' '}
                  <span className="esop-consent__link">privacy policy</span>, including our use of cookies.
                </span>
              </label>

              <div className="esop-actions">
                <button type="button" className="esop-btn-back" onClick={() => setStep('company')}>
                  Back
                </button>
                <button type="submit" className="esop-btn-primary" disabled={!agreed}>
                  Submit Registration
                </button>
              </div>
            </form>
          )}

          {step === 'done' && (
            <div className="esop-done">
              <div className="esop-done__badge" aria-hidden="true">
                ✓
              </div>
              <h3 className="esop-title">Account Ready</h3>
              <p className="esop-sub">
                <strong>{displayAccountName}</strong> ({displayEmail}) at <strong>{displayCompany}</strong> is registered with one Equinix Edge Services login covering MillenniumDB, SmartKey, Edge Metal, and Precision Time.
              </p>
              <div className="esop-actions">
                <button type="button" className="esop-btn-primary" onClick={handleRestart}>
                  Restart Registration Flow
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dark Equinix Footer Strip */}
        <div className="esop-footer">
          <div className="esop-footer__left mcu-tabular">
            <strong>Contact Us:</strong> <span>1.855.437.5582</span>
          </div>
          <div className="esop-footer__right">
            <span>Get In Touch</span>
            <span>Newsletter Sign Up</span>
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Unified onboarding (ESOP).</strong> Replaced per-product sign-ups with one verified registration flow (OTP verification → User → Company → Security recovery) so customers create a single identity for every Equinix Edge service.
      </figcaption>
    </figure>
  );
};
