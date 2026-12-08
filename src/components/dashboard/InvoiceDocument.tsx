'use client';

import type { DraftInvoiceItem } from '../../lib/invoiceMath';
import { formatInvoiceDate, calcCgst, calcSgst, calcSubtotal, calcInvoiceTotal } from '../../lib/invoiceMath';
import { type InvoiceTemplateId, invoiceTemplateClass } from '../../lib/invoiceTemplate';

const inr2 = (n: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

export type InvoiceDocProfile = {
  businessName: string;
  address: string;
  email: string;
  phone: string;
  gstNumber: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  termsAndConditions: string[];
  signature?: string | null;
};

export type InvoiceDocCustomer = {
  name: string;
  address: string;
  email: string;
  phone: string;
  gst: string;
};

export function InvoiceDocument({
  invoiceNumber,
  invoiceDate,
  customer,
  items,
  notes,
  profile,
  compact,
  template,
}: {
  invoiceNumber: string;
  invoiceDate: Date;
  customer: InvoiceDocCustomer;
  items: DraftInvoiceItem[];
  notes: string;
  profile: InvoiceDocProfile;
  compact?: boolean;
  template?: InvoiceTemplateId;
}) {
  const tpl = template ?? 'classic';
  const subtotal = calcSubtotal(items);
  const cgst = calcCgst(items);
  const sgst = calcSgst(items);
  const total = calcInvoiceTotal(items);

  return (
    <article
      className={[
        compact ? 'inv-doc inv-doc-compact' : 'inv-doc',
        invoiceTemplateClass(tpl),
      ].join(' ')}
      aria-label="Invoice preview"
    >
      <div className="inv-doc-bg" aria-hidden="true" />
      <div className="inv-doc-inner">
        <div className="inv-doc-content">
        <h2 className="inv-doc-business">{profile.businessName}</h2>

        <div className="inv-doc-meta">
          <p>
            <strong>Invoice No:</strong> {invoiceNumber}
          </p>
          <p>
            <strong>Date:</strong> {formatInvoiceDate(invoiceDate)}
          </p>
        </div>

        <div className="inv-doc-parties">
          <div>
            <p className="inv-doc-label">FROM:</p>
            <p>{profile.address}</p>
            <p>{profile.email}</p>
            <p>{profile.phone}</p>
            <p>GST: {profile.gstNumber}</p>
          </div>
          <div>
            <p className="inv-doc-label">BILL TO:</p>
            <p className="inv-doc-customer-name">{customer.name || 'Select customer'}</p>
            <p>{customer.address || '—'}</p>
            <p>{customer.email || '—'}</p>
            <p>{customer.phone || '—'}</p>
            <p>GST: {customer.gst || '—'}</p>
          </div>
        </div>

        <h3 className="inv-doc-items-title">Invoice Items</h3>
        <div className="inv-doc-table-wrap">
          <table className="inv-doc-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>GST%</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="inv-doc-empty">
                    Add line items to preview the bill
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr key={item.key}>
                    <td>{index + 1}</td>
                    <td className="inv-doc-item-name">{item.productName}</td>
                    <td>{item.quantity}</td>
                    <td>{inr2(item.price)}</td>
                    <td>{item.gstRate}%</td>
                    <td className="num">{inr2(item.amount)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="inv-doc-totals">
          <table>
            <tbody>
              <tr>
                <td>Subtotal</td>
                <td>{inr2(subtotal)}</td>
              </tr>
              <tr>
                <td>CGST</td>
                <td>{inr2(cgst)}</td>
              </tr>
              <tr>
                <td>SGST</td>
                <td>{inr2(sgst)}</td>
              </tr>
              <tr className="inv-doc-total-row">
                <td>Total</td>
                <td>{inr2(total)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {notes.trim() ? (
          <div className="inv-doc-block">
            <p className="inv-doc-block-title">Notes:</p>
            <p className="inv-doc-block-text">{notes}</p>
          </div>
        ) : null}

        <div className="inv-doc-block">
          <p className="inv-doc-block-title">Bank Details:</p>
          <p className="inv-doc-block-text">Bank: {profile.bankName}</p>
          <p className="inv-doc-block-text">Account No: {profile.accountNumber}</p>
          <p className="inv-doc-block-text">IFSC: {profile.ifscCode}</p>
        </div>

        <div className="inv-doc-block">
          <p className="inv-doc-block-title">Terms &amp; Conditions:</p>
          {profile.termsAndConditions.length === 0 ? (
            <p className="inv-doc-muted">No terms added. Add from Profile settings.</p>
          ) : (
            <ol className="inv-doc-terms">
              {profile.termsAndConditions.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          )}
        </div>
        </div>

        <div className="inv-doc-footer">
          <div className="inv-doc-sign">
            {profile.signature ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.signature} alt="" className="inv-doc-sign-img" />
            ) : (
              <div className="inv-doc-sign-box">No Signature</div>
            )}
            <p>Authorized Signatory</p>
          </div>
        </div>
      </div>
    </article>
  );
}