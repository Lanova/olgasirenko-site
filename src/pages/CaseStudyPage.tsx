import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ALL_CASES, type CaseStudyEntry } from '../data/work';
import { portfolioData } from '../data/portfolioData';
import { hrefFor, navigateTo } from '../hooks/useRoute';
import { useWorkAccess } from '../hooks/useWorkAccess';
import { LockDialog } from '../components/LockDialog';
import { Contact } from '../components/Contact';
import { MillenniumDBCase } from '../components/cases/MillenniumDBCase';
import { PrecisionTimeCase } from '../components/cases/PrecisionTimeCase';
import { EdgeMetalCase } from '../components/cases/EdgeMetalCase';
import { UnifiedPortalCase } from '../components/cases/UnifiedPortalCase';
import { VividlyHubCase } from '../components/cases/VividlyHubCase';
import { VividlyUploadsCase } from '../components/cases/VividlyUploadsCase';
import { VividlyPromotionsCase } from '../components/cases/VividlyPromotionsCase';
import { FelixAICase } from '../components/cases/FelixAICase';
import { AdminPrivacyCase } from '../components/cases/AdminPrivacyCase';
import { InteractionsVisibleCase } from '../components/cases/InteractionsVisibleCase';

interface CaseStudyPageProps {
  entry: CaseStudyEntry;
}

const LockSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 -960 960 960"
    aria-hidden="true"
  >
    <path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z" />
  </svg>
);

const UnlockSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.5" y="11" width="13.5" height="10" rx="2.2" />
    <path d="M12.5 11V7a4.25 4.25 0 0 1 8.5 0v2.5" />
    <circle cx="9.25" cy="16" r="1.25" fill="currentColor" stroke="none" />
  </svg>
);

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ entry }) => {
  const { item, group, index } = entry;
  const { unlocked, verifyAndUnlock } = useWorkAccess();
  const isLocked = Boolean(item.locked && !unlocked);

  const [inlineCode, setInlineCode] = useState('');
  const [inlineError, setInlineError] = useState('');
  const inlineInputRef = useRef<HTMLInputElement>(null);

  const [navLockTarget, setNavLockTarget] = useState<CaseStudyEntry | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [heroZoomOpen, setHeroZoomOpen] = useState(false);

  const prev = ALL_CASES[(index - 1 + ALL_CASES.length) % ALL_CASES.length];
  const next = ALL_CASES[(index + 1) % ALL_CASES.length];

  useEffect(() => {
    setHeroZoomOpen(false);
  }, [item.id]);

  useEffect(() => {
    if (!heroZoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHeroZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [heroZoomOpen]);

  const handleInlineUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyAndUnlock(inlineCode)) {
      setInlineError('That code doesn’t match. Request access below.');
      inlineInputRef.current?.focus();
      return;
    }
    setInlineCode('');
    setInlineError('');
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: CaseStudyEntry
  ) => {
    if (target.item.locked && !unlocked) {
      e.preventDefault();
      openerRef.current = e.currentTarget;
      setNavLockTarget(target);
    }
  };

  const closeNavLock = () => {
    setNavLockTarget(null);
    openerRef.current?.focus({ preventScroll: true });
  };

  const handleNavUnlockSuccess = () => {
    if (!navLockTarget) return;
    const target = navLockTarget;
    setNavLockTarget(null);
    navigateTo({
      page: 'case',
      company: target.group.id,
      slug: target.item.id,
    });
  };

  return (
    <div className="case-shell">
      <article className="container case-page" aria-labelledby="case-page-title">
        <header className="case-page__top">
          <nav className="case-breadcrumb" aria-label="Breadcrumb" data-noprint>
            <a className="essay-back" href={hrefFor({ page: 'work' })}>
              ← Work
            </a>
            <span className="case-breadcrumb__sep" aria-hidden="true">/</span>
            <span className="case-breadcrumb__company">{group.company}</span>
          </nav>

          <span className="case-page__counter" data-noprint>
            {String(index + 1).padStart(2, '0')} / {String(ALL_CASES.length).padStart(2, '0')}
          </span>
        </header>

        {isLocked ? (
          <section className="case-gate" aria-label="Confidential case study access">
            <div className="case-gate__card">
              <span className="lock-icon" aria-hidden="true">
                <LockSvg />
              </span>

              <div className="lock-head">
                <span className="lock-kicker">
                  {group.company} · Confidential · NDA
                </span>
                <h1 id="case-page-title" className="case-gate__title">
                  {item.title}
                </h1>
                <p className="lock-text">
                  Enter the access code from my resume to unlock and open this case study.
                </p>
              </div>

              <form className="lock-form" onSubmit={handleInlineUnlock} noValidate>
                <label className="lock-label" htmlFor="case-gate-code">
                  Access code
                </label>
                <input
                  ref={inlineInputRef}
                  className="lock-input"
                  id="case-gate-code"
                  type="password"
                  placeholder="Enter access code"
                  autoComplete="off"
                  value={inlineCode}
                  onChange={(e) => {
                    setInlineCode(e.target.value);
                    if (inlineError) setInlineError('');
                  }}
                />
                {inlineError && (
                  <p className="lock-error" role="alert">
                    {inlineError}
                  </p>
                )}
                <button className="btn btn--primary lock-submit" type="submit">
                  <span>Open case study</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>

              <p className="lock-request">
                Don’t have a code?{' '}
                <a
                  href={`mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
                    `Case study access request: ${item.title}`
                  )}&body=${encodeURIComponent(
                    `Hi Olga,\n\nMy name is [Name] from [Company Name].\nI would like to have access to your case study: ${item.title}.\n\nThanks,\n[Name]`
                  )}`}
                >
                  Request access →
                </a>
              </p>
            </div>
          </section>
        ) : item.id === 'equinix-millenniumdb' ? (
          <MillenniumDBCase />
        ) : item.id === 'equinix-precision-time' ? (
          <PrecisionTimeCase />
        ) : item.id === 'equinix-edge-metal' ? (
          <EdgeMetalCase />
        ) : item.id === 'equinix-unified-edge-portal' ? (
          <UnifiedPortalCase />
        ) : item.id === 'vividly-hub-ai-agents' ? (
          <VividlyHubCase />
        ) : item.id === 'bulk-data-ingestion-diff-engine' ? (
          <VividlyUploadsCase />
        ) : item.id === 'promotion-lifecycle-consolidation' ? (
          <VividlyPromotionsCase />
        ) : item.id === 'unified-genai-digital-analyst' ? (
          <FelixAICase entry={entry} />
        ) : item.id === 'admin-space-auto-pii' ? (
          <AdminPrivacyCase entry={entry} />
        ) : item.id === 'interactions-and-visible' ? (
          <InteractionsVisibleCase entry={entry} />
        ) : (
          <div className="case-wip">
            <header className="case-page__header case-page__header--full">
              <span className="work-group__role">
                {group.company} · {group.role}
                {item.locked ? ' · Confidential' : ''}
              </span>
              <h1 id="case-page-title" className="case-page__title">
                {item.title}
              </h1>
              <p className="case-page__dek case-page__dek--full">{item.summary}</p>
              <div className="case-card__pills" aria-label="Case study highlights">
                {item.highlights.map((highlight) => (
                  <span key={highlight} className="case-card__pill">
                    {highlight}
                  </span>
                ))}
              </div>
            </header>

            {/* Real Product Visual Showcase */}
            {item.image && (
              <figure className="case-wip__hero">
                <button
                  type="button"
                  className={`case-wip__hero-btn${
                    item.image.transparentBg ? ' case-wip__hero-btn--studio' : ''
                  }`}
                  onClick={() => setHeroZoomOpen(true)}
                  aria-label={`Inspect full resolution view of ${item.title}`}
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="case-wip__hero-img"
                  />
                </button>
                <figcaption className="mdb-caption">
                  {item.image.alt} (Click to inspect full resolution.)
                </figcaption>
              </figure>
            )}

            {/* Structured Executive Overview */}
            {item.brief && (
              <section className="case-wip__brief" aria-labelledby="case-overview-heading">
                <h2 id="case-overview-heading" className="mdb-section-title">
                  Executive overview
                </h2>
                <dl className="mdb-brief">
                  <div className="mdb-brief__row">
                    <dt>Role</dt>
                    <dd>{item.brief.role}</dd>
                  </div>
                  <div className="mdb-brief__row">
                    <dt>Challenge</dt>
                    <dd>{item.brief.challenge}</dd>
                  </div>
                  <div className="mdb-brief__row">
                    <dt>Approach</dt>
                    <dd>{item.brief.approach}</dd>
                  </div>
                  <div className="mdb-brief__row">
                    <dt>Impact</dt>
                    <dd>{item.brief.impact}</dd>
                  </div>
                </dl>
              </section>
            )}

            {/* Honest Work-in-Progress Walkthrough Strip */}
            <section className="case-wip__banner" aria-labelledby="case-wip-heading">
              <div className="case-wip__banner-copy">
                <span className="work-group__role">Full write-up in progress</span>
                <h2 id="case-wip-heading" className="case-wip__banner-title">
                  Want the full architecture walkthrough now?
                </h2>
                <p className="case-wip__banner-text">
                  I’m currently assembling the interactive flows, wireframes, and engineering specs for <strong>{item.title}</strong>. In the meantime, I’m happy to walk through the live Figma files, code prototypes, and outcomes directly.
                </p>
              </div>
              <div className="case-coming-soon__actions">
                <a
                  className="btn btn--primary"
                  href={`mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
                    `Case study walkthrough: ${item.title}`
                  )}`}
                >
                  <span>Request a live walkthrough</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a className="btn btn--secondary" href={hrefFor({ page: 'work' })}>
                  <span>← Back to all work</span>
                </a>
              </div>
            </section>
          </div>
        )}

        {/* Previous / Next Case Study Navigation */}
        <nav className="case-nav" aria-label="Adjacent case studies" data-noprint>
          <a
            className="case-nav__item case-nav__item--prev"
            href={hrefFor({ page: 'case', company: prev.group.id, slug: prev.item.id })}
            onClick={(e) => handleNavClick(e, prev)}
          >
            <span className="case-nav__dir">
              ← Previous · {prev.group.company}
              {prev.item.locked &&
                (unlocked ? (
                  <UnlockSvg className="case-nav__lock case-nav__lock--unlocked" />
                ) : (
                  <LockSvg className="case-nav__lock" />
                ))}
            </span>
            <span className="case-nav__title">{prev.item.title}</span>
          </a>

          <a
            className="case-nav__item case-nav__item--next"
            href={hrefFor({ page: 'case', company: next.group.id, slug: next.item.id })}
            onClick={(e) => handleNavClick(e, next)}
          >
            <span className="case-nav__dir">
              {next.item.locked &&
                (unlocked ? (
                  <UnlockSvg className="case-nav__lock case-nav__lock--unlocked" />
                ) : (
                  <LockSvg className="case-nav__lock" />
                ))}
              {next.group.company} · Next →
            </span>
            <span className="case-nav__title">{next.item.title}</span>
          </a>
        </nav>

        {navLockTarget && (
          <LockDialog
            title={navLockTarget.item.title}
            company={navLockTarget.group.company}
            onUnlock={verifyAndUnlock}
            onSuccess={handleNavUnlockSuccess}
            onClose={closeNavLock}
          />
        )}

        {heroZoomOpen &&
          item.image &&
          createPortal(
            <div
              className="mdb-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Full-resolution preview"
              onClick={() => setHeroZoomOpen(false)}
            >
              <div className="mdb-lightbox__inner" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="mdb-lightbox__close"
                  onClick={() => setHeroZoomOpen(false)}
                  aria-label="Close preview"
                >
                  ✕ Close
                </button>
                <div className="mdb-lightbox__scroll">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="mdb-lightbox__img"
                  />
                </div>
                <p className="mdb-lightbox__caption">{item.image.alt}</p>
              </div>
            </div>,
            document.body
          )}
      </article>

      <Contact
        title={portfolioData.contact.title}
        subtitle={portfolioData.contact.subtitle}
        email={portfolioData.contact.email}
        emailSubject={portfolioData.contact.emailSubject}
        linkedinUrl={portfolioData.contact.linkedinUrl}
      />
    </div>
  );
};
