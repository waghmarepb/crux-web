'use client';

import {
  FiBarChart2,
  FiFileText,
  FiPackage,
  FiPlus,
  FiRefreshCw,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import { CreateInvoiceBtn, InvoiceRows, MiniStat, Stat, inr, int, num } from '../ui';

type ReportKind = 'summary' | 'gst' | 'outstanding';

export function HomePage({
  displayName,
  overview,
  financials,
  month,
  revenue,
  invoices,
  topCustomers,
  reportKind,
  setReportKind,
  reportExtra,
  onNav,
  onRefresh,
  onCreateInvoice,
  refreshing,
}: {
  displayName: string;
  overview: Record<string, unknown>;
  financials: Record<string, unknown>;
  month: Record<string, unknown>;
  revenue: number;
  invoices: Record<string, unknown>[];
  topCustomers: Record<string, unknown>[];
  reportKind: ReportKind;
  setReportKind: (k: ReportKind) => void;
  reportExtra: Record<string, unknown> | null;
  onNav: (t: 'customers' | 'products' | 'invoices') => void;
  onRefresh: () => void;
  onCreateInvoice: () => void;
  refreshing: boolean;
}) {
  return (
    <div className="dash-home">
      <section className="dash-welcome">
        <div>
          <h1 className="dash-welcome-title">Welcome back, {displayName}</h1>
          <p className="dash-welcome-sub">Here’s how your business is doing today.</p>
        </div>
        <div className="dash-welcome-actions">
          <CreateInvoiceBtn onClick={onCreateInvoice} />
          <button
            type="button"
            className="dash-refresh"
            onClick={onRefresh}
            disabled={refreshing}
            aria-label="Refresh dashboard"
          >
            <FiRefreshCw className={refreshing ? 'spin' : ''} aria-hidden="true" />
            Refresh
          </button>
        </div>
      </section>

      <div className="dash-bento">
        <section className="dash-hero-card dash-bento-main">
          <div>
            <p className="dash-kicker">Total revenue</p>
            <p className="dash-hero-num">{inr(revenue)}</p>
            <p className="dash-hero-meta">
              <FiTrendingUp aria-hidden="true" />
              {month.month ? `${month.month}: ${inr(num(month.totalAmount))}` : 'This month'}
              {num(month.growthPercentage) !== 0 && (
                <span className="dash-pill">
                  {num(month.growthPercentage) > 0 ? '+' : ''}
                  {num(month.growthPercentage).toFixed(1)}%
                </span>
              )}
            </p>
          </div>
          <div className="dash-hero-stats">
            <Stat icon={FiUsers} label="Customers" value={int(overview.totalCustomers)} />
            <Stat icon={FiPackage} label="Products" value={int(overview.totalProducts)} />
            <Stat icon={FiFileText} label="Invoices" value={int(overview.totalInvoices)} />
          </div>
        </section>

        <section className="dash-panel dash-bento-side">
          <h2 className="dash-section-title">
            <FiBarChart2 aria-hidden="true" /> This month
          </h2>
          <p className="dash-side-metric">{int(month.invoiceCount)} invoices raised</p>
          <p className="dash-muted">GST collected {inr(num(month.totalGST))}</p>
          <button type="button" className="dash-btn-primary wide" onClick={onCreateInvoice}>
            <FiPlus aria-hidden="true" />
            New invoice
          </button>
        </section>
      </div>

      <section className="dash-grid-3">
        <MiniStat label="Paid" value={int(overview.paidInvoices)} tone="paid" amount={num(financials.paidAmount)} />
        <MiniStat
          label="Pending"
          value={int(overview.pendingInvoices)}
          tone="pending"
          amount={num(financials.pendingAmount)}
        />
        <MiniStat
          label="Overdue"
          value={int(overview.overdueInvoices)}
          tone="overdue"
          amount={num(financials.overdueAmount)}
        />
      </section>

      <section className="dash-quick-grid">
        <button type="button" className="dash-quick-card primary" onClick={onCreateInvoice}>
          <FiPlus aria-hidden="true" />
          <span>Create invoice</span>
        </button>
        <button type="button" className="dash-quick-card" onClick={() => onNav('customers')}>
          <FiUsers aria-hidden="true" />
          <span>Customers</span>
        </button>
        <button type="button" className="dash-quick-card" onClick={() => onNav('products')}>
          <FiPackage aria-hidden="true" />
          <span>Products</span>
        </button>
        <button type="button" className="dash-quick-card" onClick={() => onNav('invoices')}>
          <FiFileText aria-hidden="true" />
          <span>All invoices</span>
        </button>
      </section>

      <div className="dash-home-duo">
        <section className="dash-panel">
          <div className="dash-panel-head">
            <h2>Recent invoices</h2>
            <button type="button" className="dash-link" onClick={() => onNav('invoices')}>
              View all
            </button>
          </div>
          <InvoiceRows rows={invoices.slice(0, 6)} compact />
        </section>

        {topCustomers.length > 0 && (
          <section className="dash-panel">
            <h2>Top customers</h2>
            <ul className="dash-rank">
              {topCustomers.slice(0, 5).map((c, i) => (
                <li key={String(c.id ?? i)}>
                  <span className="dash-rank-n">{i + 1}</span>
                  <span className="dash-rank-name">{String(c.name ?? '—')}</span>
                  <span className="dash-rank-amt">{inr(num(c.totalAmount))}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="dash-panel">
        <div className="dash-panel-head">
          <h2>Reports</h2>
        </div>
        <div className="dash-report-tabs">
          {(['summary', 'gst', 'outstanding'] as ReportKind[]).map((k) => (
            <button
              key={k}
              type="button"
              className={reportKind === k ? 'active' : ''}
              onClick={() => setReportKind(k)}
            >
              {k === 'summary' ? 'Overview' : k === 'gst' ? 'GST' : 'Outstanding'}
            </button>
          ))}
        </div>
        <ReportsBody kind={reportKind} summary={{ overview, financials, month }} extra={reportExtra} />
      </section>
    </div>
  );
}

function ReportsBody({
  kind,
  summary,
  extra,
}: {
  kind: ReportKind;
  summary: { overview: Record<string, unknown>; financials: Record<string, unknown>; month: Record<string, unknown> };
  extra: Record<string, unknown> | null;
}) {
  if (kind === 'summary') {
    return (
      <div className="dash-report-grid">
        <div>
          <h3>This month</h3>
          <p>
            {int(summary.month.invoiceCount)} invoices · GST {inr(num(summary.month.totalGST))}
          </p>
        </div>
        <div>
          <h3>Collections</h3>
          <p>Paid {inr(num(summary.financials.paidAmount))}</p>
          <p>Outstanding {inr(num(summary.financials.pendingAmount) + num(summary.financials.overdueAmount))}</p>
        </div>
      </div>
    );
  }
  if (kind === 'gst' && extra) {
    const s = (extra.summary ?? {}) as Record<string, unknown>;
    return (
      <div className="dash-report-grid">
        <div>
          <h3>{String((extra.period as Record<string, unknown>)?.monthName ?? 'GST period')}</h3>
          <p>{int(s.totalInvoices)} invoices</p>
        </div>
        <div>
          <p>Taxable {inr(num(s.taxableAmount))}</p>
          <p>CGST {inr(num(s.totalCGST))} · SGST {inr(num(s.totalSGST))}</p>
          <p>
            <strong>Total GST {inr(num(s.totalGST))}</strong>
          </p>
        </div>
      </div>
    );
  }
  if (extra) {
    const s = (extra.summary ?? {}) as Record<string, unknown>;
    return (
      <div className="dash-report-grid">
        <div>
          <h3>Outstanding</h3>
          <p className="dash-hero-num small">{inr(num(s.totalOutstanding))}</p>
        </div>
        <div>
          <p>
            Pending: {int(s.pendingCount)} ({inr(num(s.pendingAmount))})
          </p>
          <p>
            Overdue: {int(s.overdueCount)} ({inr(num(s.overdueAmount))})
          </p>
        </div>
      </div>
    );
  }
  return null;
}