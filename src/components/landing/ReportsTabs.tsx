'use client';

import { useState } from 'react';

/**
 * Mirrors the three tabs of CRUX's Reports screen: Overview, GST Report, Outstanding.
 * Figures are sample data for illustration.
 */

const TABS = ['Overview', 'GST Report', 'Outstanding'] as const;
type Tab = (typeof TABS)[number];

const TAB_COPY: Record<Tab, { title: string; text: string }> = {
  Overview: {
    title: 'Know how the business is doing',
    text: 'Total revenue split into paid, pending and overdue, monthly revenue, and your top customers and products.',
  },
  'GST Report': {
    title: 'GST, ready for filing time',
    text: 'Pick a month or year to see taxable amount, CGST, SGST, IGST and total GST, plus B2B vs B2C and a breakdown by GST rate.',
  },
  Outstanding: {
    title: 'Never lose track of who owes you',
    text: 'Total outstanding, the amount pending from each customer, and an aging analysis of how long it has been due.',
  },
};

const MONTHS = [
  { m: 'Jul', v: 52 },
  { m: 'Aug', v: 64 },
  { m: 'Sep', v: 58 },
  { m: 'Oct', v: 81 },
  { m: 'Nov', v: 74 },
  { m: 'Dec', v: 92 },
];

function Overview() {
  return (
    <div className="rp-panel">
      <div className="rp-hero">
        <span>Total Revenue</span>
        <strong>₹4,82,500</strong>
      </div>
      <div className="rp-split">
        <div className="rp-chip paid">
          <span>Paid</span>
          <strong>₹3,41,200</strong>
        </div>
        <div className="rp-chip pending">
          <span>Pending</span>
          <strong>₹96,300</strong>
        </div>
        <div className="rp-chip overdue">
          <span>Overdue</span>
          <strong>₹45,000</strong>
        </div>
      </div>
      <div className="rp-card">
        <span className="rp-card-title">Monthly Revenue</span>
        <div className="rp-bars">
          {MONTHS.map((x) => (
            <div key={x.m} className="rp-bar">
              <i style={{ height: `${x.v}%` }} />
              <span>{x.m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GstReport() {
  return (
    <div className="rp-panel">
      <div className="rp-grid2">
        <div className="rp-stat">
          <span>Taxable Amount</span>
          <strong>₹4,08,900</strong>
        </div>
        <div className="rp-stat accent">
          <span>Total GST</span>
          <strong>₹73,600</strong>
        </div>
      </div>
      <div className="rp-grid3">
        <div className="rp-mini">
          <span>CGST</span>
          <strong>₹33,100</strong>
        </div>
        <div className="rp-mini">
          <span>SGST</span>
          <strong>₹33,100</strong>
        </div>
        <div className="rp-mini">
          <span>IGST</span>
          <strong>₹7,400</strong>
        </div>
      </div>
      <div className="rp-card">
        <span className="rp-card-title">GST Rate Breakdown</span>
        {[
          { r: '5%', w: 22 },
          { r: '12%', w: 31 },
          { r: '18%', w: 86 },
          { r: '28%', w: 14 },
        ].map((x) => (
          <div key={x.r} className="rp-line">
            <span>{x.r}</span>
            <div>
              <i style={{ width: `${x.w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Outstanding() {
  return (
    <div className="rp-panel">
      <div className="rp-hero warn">
        <span>Total Outstanding</span>
        <strong>₹1,41,300</strong>
      </div>
      <div className="rp-card">
        <span className="rp-card-title">By Customer</span>
        {[
          { n: 'Mehta Gifts & Co.', a: '₹58,400', d: '12d overdue' },
          { n: 'Patil Hardware', a: '₹42,900', d: '' },
          { n: 'Joshi Stores', a: '₹40,000', d: '34d overdue' },
        ].map((c) => (
          <div key={c.n} className="rp-row">
            <span>{c.n}</span>
            <span>
              {c.d && <em>{c.d}</em>}
              <strong>{c.a}</strong>
            </span>
          </div>
        ))}
      </div>
      <div className="rp-card">
        <span className="rp-card-title">Aging Analysis</span>
        <div className="rp-aging">
          <i style={{ flex: 52 }} />
          <i style={{ flex: 28 }} />
          <i style={{ flex: 14 }} />
          <i style={{ flex: 6 }} />
        </div>
        <div className="rp-aging-legend">
          <span>Not yet due</span>
          <span>1–30 days</span>
          <span>31–60 days</span>
          <span>60+ days</span>
        </div>
      </div>
    </div>
  );
}

export default function ReportsTabs() {
  const [tab, setTab] = useState<Tab>('Overview');
  // Fixed id: only one ReportsTabs on the page, and useId mismatched between server and client here.
  const id = 'crux-reports';
  const copy = TAB_COPY[tab];

  return (
    <div className="reports">
      <div className="reports-copy">
        <div className="rp-tabs" role="tablist" aria-label="Report types">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`${id}-${t.replace(/\s+/g, '-').toLowerCase()}`}
              aria-selected={tab === t}
              aria-controls={`${id}-panel`}
              className={tab === t ? 'on' : ''}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <h3>{copy.title}</h3>
        <p>{copy.text}</p>
        <span className="sample-note">Sample figures</span>
      </div>
      <div
        className="reports-screen"
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-${tab.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="rp-head">
          <strong>Business Reports</strong>
          <span>Analytics &amp; Insights</span>
        </div>
        <div key={tab} className="rp-anim">
          {tab === 'Overview' && <Overview />}
          {tab === 'GST Report' && <GstReport />}
          {tab === 'Outstanding' && <Outstanding />}
        </div>
      </div>
    </div>
  );
}
