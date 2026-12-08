'use client';

import { CreateInvoiceBtn, InvoiceRows } from '../ui';

export function InvoicesPage({
  rows,
  onCreateInvoice,
  onPreviewInvoice,
  onEditInvoice,
}: {
  rows: Record<string, unknown>[];
  onCreateInvoice?: () => void;
  onPreviewInvoice?: (row: Record<string, unknown>) => void;
  onEditInvoice?: (row: Record<string, unknown>) => void;
}) {
  const paid = rows.filter((r) => String(r.status).toLowerCase() === 'paid').length;
  const pending = rows.filter((r) => String(r.status).toLowerCase() === 'pending').length;

  return (
    <div className="dash-page">
      <div className="dash-page-meta-row">
        <div className="dash-page-meta">
          <span className="dash-count">{rows.length} invoices</span>
          <span className="dash-count muted">{paid} paid · {pending} pending</span>
        </div>
        {onCreateInvoice ? <CreateInvoiceBtn compact onClick={onCreateInvoice} /> : null}
      </div>
      <div className="dash-page-card">
        <InvoiceRows rows={rows} onPreview={onPreviewInvoice} onEdit={onEditInvoice} />
      </div>
    </div>
  );
}