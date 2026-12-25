import React, { useState } from 'react';

export interface BriefRow {
  label: string;
  text: string;
}

export interface CaseExecutiveSummaryProps {
  outcome: string;
  role: string;
  scope: string;
  lever: string;
  fullBrief: BriefRow[];
  footer?: React.ReactNode;
}

export const CaseExecutiveSummary: React.FC<CaseExecutiveSummaryProps> = ({
  outcome,
  role,
  scope,
  lever,
  fullBrief,
  footer,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="case-exec-summary">
      {/* 3-column scannable overview strip */}
      <dl className="case-exec-grid">
        <div className="case-exec-cell">
          <dt>Outcome</dt>
          <dd className="case-exec-cell__lead">{outcome}</dd>
        </div>
        <div className="case-exec-cell">
          <dt>My role</dt>
          <dd>{role}</dd>
        </div>
        <div className="case-exec-cell">
          <dt>Scope</dt>
          <dd>{scope}</dd>
        </div>
      </dl>

      {/* Strategic Lever line */}
      <div className="case-exec-lever">
        <span className="case-exec-lever__label">Lever</span>
        <p className="case-exec-lever__text">{lever}</p>
      </div>

      {/* Optional footer slot (e.g. Services in the portal under Lever) */}
      {footer && <div className="case-exec-footer">{footer}</div>}

      {/* Expandable full brief (stakes, role & context) */}
      <div className="case-exec-more">
        <button
          type="button"
          className="case-exec-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'Hide full brief' : 'Read full brief (stakes & role details)'}</span>
          <span className="case-exec-toggle__chev" aria-hidden="true">
            {expanded ? '−' : '+'}
          </span>
        </button>

        {expanded && (
          <dl className="mdb-brief case-exec-expanded">
            {fullBrief.map((row) => (
              <div key={row.label} className="mdb-brief__row">
                <dt>{row.label}</dt>
                <dd>{row.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
};
