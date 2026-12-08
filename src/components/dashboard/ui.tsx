import type { ReactNode } from 'react';
import { FiAlertCircle, FiCheckCircle, FiClock, FiEdit2, FiEye, FiHome, FiPlus } from 'react-icons/fi';
import { inr, int, num } from '../../lib/cruxDemoData';

export function statusClass(s: string) {
  const x = (s || '').toLowerCase();
  if (x === 'paid') return 'paid';
  if (x === 'overdue') return 'overdue';
  return 'pending';
}

export function CreateInvoiceBtn({
  onClick,
  compact,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <DashAddBtn label="Create invoice" onClick={onClick} compact={compact} />
  );
}

export function DashAddBtn({
  label,
  onClick,
  compact,
}: {
  label: string;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={compact ? 'dash-btn-primary compact' : 'dash-btn-primary'}
      onClick={onClick}
    >
      <FiPlus aria-hidden="true" />
      {label}
    </button>
  );
}

/** Same top block as Home — large title, subtitle, optional actions on the right. */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="dash-welcome dash-page-header" aria-label={title}>
      <div>
        <h1 className="dash-welcome-title">{title}</h1>
        <p className="dash-welcome-sub">{description}</p>
      </div>
      {actions ? <div className="dash-welcome-actions">{actions}</div> : null}
    </section>
  );
}

export function MiniStat({
  label,
  value,
  tone,
  amount,
  hideAmount,
}: {
  label: string;
  value: number;
  tone: string;
  amount: number;
  hideAmount?: boolean;
}) {
  const Icon = tone === 'paid' ? FiCheckCircle : tone === 'overdue' ? FiAlertCircle : FiClock;
  return (
    <div className={`dash-mini ${tone}`}>
      <Icon aria-hidden="true" />
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        {!hideAmount ? <span>{inr(amount)}</span> : null}
      </div>
    </div>
  );
}

export function Stat({ icon: Icon, label, value }: { icon: typeof FiHome; label: string; value: number }) {
  return (
    <div className="dash-stat">
      <Icon aria-hidden="true" />
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export function InvoiceRows({
  rows,
  compact,
  onPreview,
  onEdit,
}: {
  rows: Record<string, unknown>[];
  compact?: boolean;
  onPreview?: (row: Record<string, unknown>) => void;
  onEdit?: (row: Record<string, unknown>) => void;
}) {
  const showActions = !compact && (onPreview || onEdit);

  if (!rows.length) {
    return <p className="dash-empty">No invoices yet.</p>;
  }
  return (
    <div className={`dash-table-wrap${compact ? ' compact' : ' dash-table-responsive'}`}>
      <table className="dash-table">
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            {showActions ? <th className="dash-th-actions">Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={String(r.id ?? i)}>
              <td className="dash-table-lead" data-label="Invoice">
                <strong>{String(r.invoiceNumber ?? r.invoice_number ?? '—')}</strong>
              </td>
              <td data-label="Customer">{String(r.customerName ?? r.customer_name ?? '—')}</td>
              <td data-label="Date">{String(r.invoiceDate ?? r.invoice_date ?? '').slice(0, 10)}</td>
              <td data-label="Total">{inr(num(r.total))}</td>
              <td data-label="Status">
                <span className={`dash-status ${statusClass(String(r.status ?? 'pending'))}`}>
                  {String(r.status ?? 'pending')}
                </span>
              </td>
              {showActions ? (
                <td className="dash-table-actions" data-label="Actions">
                  {onPreview ? (
                    <button type="button" className="dash-row-btn" onClick={() => onPreview(r)}>
                      <FiEye aria-hidden="true" />
                      Preview
                    </button>
                  ) : null}
                  {onEdit ? (
                    <button type="button" className="dash-row-btn" onClick={() => onEdit(r)}>
                      <FiEdit2 aria-hidden="true" />
                      Edit
                    </button>
                  ) : null}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { inr, int, num };