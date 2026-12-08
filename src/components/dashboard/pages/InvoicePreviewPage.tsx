'use client';

import { useMemo, useRef, useState } from 'react';
import { printInvoiceElement } from '../../../lib/invoicePrint';
import { FiArrowLeft, FiEdit2, FiPrinter, FiShare2 } from 'react-icons/fi';
import { resolveInvoiceDetail } from '../../../lib/invoiceResolve';
import { profileToInvoiceDoc } from '../../../lib/businessProfile';
import { resolveInvoiceTemplate } from '../../../lib/invoiceTemplate';
import { DEMO_DASHBOARD } from '../../../lib/cruxDemoData';
import { InvoiceDocument } from '../InvoiceDocument';

export function InvoicePreviewPage({
  invoice,
  onBack,
  onEdit,
  businessProfile,
}: {
  invoice: Record<string, unknown>;
  onBack: () => void;
  onEdit: () => void;
  businessProfile?: Record<string, unknown> | null;
}) {
  const detail = useMemo(() => resolveInvoiceDetail(invoice), [invoice]);
  const profile = useMemo(() => profileToInvoiceDoc(businessProfile), [businessProfile]);
  const invoiceTemplate = useMemo(() => resolveInvoiceTemplate(businessProfile), [businessProfile]);
  const customer = DEMO_DASHBOARD.customers.find((c) => String(c.id) === detail.customerId);

  const docCustomer = {
    name: String(customer?.name ?? invoice.customer_name ?? ''),
    address: String(customer?.address ?? ''),
    email: String(customer?.email ?? ''),
    phone: String(customer?.phone ?? ''),
    gst: String(customer?.gst_number ?? ''),
  };

  const [shareNote, setShareNote] = useState('');
  const printRootRef = useRef<HTMLDivElement>(null);

  function handlePrint() {
    const node = printRootRef.current?.querySelector('.inv-doc');
    if (node instanceof HTMLElement) {
      printInvoiceElement(node, detail.invoiceNumber, docCustomer.name);
      return;
    }
    window.print();
  }

  async function handleShare() {
    const lines = [
      `Invoice: ${detail.invoiceNumber}`,
      `Customer: ${docCustomer.name}`,
      `Date: ${detail.invoiceDate.toLocaleDateString('en-IN')}`,
    ];
    const text = lines.join('\n');
    const url = window.location.href;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${detail.invoiceNumber} — ${docCustomer.name}`,
          text,
          url,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setShareNote('Details copied to clipboard');
    } catch {
      setShareNote('Could not share — try Print instead');
    }
    window.setTimeout(() => setShareNote(''), 2500);
  }

  return (
    <div className="dash-home dash-invoice-preview-page">
      <section className="dash-welcome dash-create-top dash-subpage-header dash-invoice-preview-header">
        <div className="dash-create-head dash-invoice-preview-head">
          <button type="button" className="dash-back-btn" onClick={onBack} aria-label="Back to invoices">
            <FiArrowLeft aria-hidden="true" />
          </button>
          <div>
            <h1 className="dash-welcome-title">{detail.invoiceNumber}</h1>
            <p className="dash-welcome-sub">Preview, share, or print this bill.</p>
          </div>
          <div className="dash-invoice-preview-actions">
            {shareNote ? (
              <span className="dash-invoice-share-note" role="status">
                {shareNote}
              </span>
            ) : null}
            <button type="button" className="dash-btn-secondary" onClick={handleShare}>
              <FiShare2 aria-hidden="true" />
              Share
            </button>
            <button type="button" className="dash-btn-secondary" onClick={handlePrint}>
              <FiPrinter aria-hidden="true" />
              Print
            </button>
            <button type="button" className="dash-btn-secondary" onClick={onEdit}>
              <FiEdit2 aria-hidden="true" />
              Edit
            </button>
          </div>
        </div>
      </section>

      <div ref={printRootRef} className="dash-invoice-preview-body inv-doc-print-root">
        <InvoiceDocument
          invoiceNumber={detail.invoiceNumber}
          invoiceDate={detail.invoiceDate}
          customer={docCustomer}
          items={detail.items}
          notes={detail.notes}
          profile={profile}
          template={invoiceTemplate}
        />
      </div>
    </div>
  );
}