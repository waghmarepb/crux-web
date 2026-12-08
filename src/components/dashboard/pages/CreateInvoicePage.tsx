'use client';

import { useMemo, useState } from 'react';
import { FiArrowLeft, FiPlus, FiSearch, FiTrash2, FiUser, FiX } from 'react-icons/fi';
import { profileToInvoiceDoc } from '../../../lib/businessProfile';
import { resolveInvoiceTemplate } from '../../../lib/invoiceTemplate';
import { DEMO_DASHBOARD } from '../../../lib/cruxDemoData';
import {
  type DraftInvoiceItem,
  calcCgst,
  calcInvoiceTotal,
  calcSgst,
  calcSubtotal,
  draftInvoiceNumber,
  lineAmount,
} from '../../../lib/invoiceMath';
import { invoiceRowFromDraft, resolveInvoiceDetail } from '../../../lib/invoiceResolve';
import { InvoiceDocument } from '../InvoiceDocument';
import { inr } from '../ui';

type ProductRow = {
  id: number;
  name: string;
  description: string;
  price: number;
  unit: string;
  gst_rate: number;
};

export function CreateInvoicePage({
  onBack,
  onCreate,
  initialInvoice,
  businessProfile,
}: {
  onBack: () => void;
  onCreate: (invoice: Record<string, unknown>) => void;
  initialInvoice?: Record<string, unknown>;
  businessProfile?: Record<string, unknown> | null;
}) {
  const editing = Boolean(initialInvoice);
  const seed = useMemo(
    () => (initialInvoice ? resolveInvoiceDetail(initialInvoice) : null),
    [initialInvoice],
  );

  const customers = DEMO_DASHBOARD.customers;
  const products = useMemo(
    () =>
      DEMO_DASHBOARD.products.map((p) => ({
        id: Number(p.id),
        name: String(p.name),
        description: String(p.description ?? ''),
        price: Number(p.price),
        unit: String(p.unit ?? 'pcs'),
        gst_rate: Number(p.gst_rate ?? 18),
      })) as ProductRow[],
    [],
  );

  const [invoiceNumber] = useState(() => seed?.invoiceNumber ?? draftInvoiceNumber());
  const [invoiceDate] = useState(() => seed?.invoiceDate ?? new Date());
  const [customerId, setCustomerId] = useState(() => seed?.customerId ?? String(customers[0]?.id ?? ''));
  const [notes, setNotes] = useState(() => seed?.notes ?? 'Thank you for your business.');
  const [items, setItems] = useState<DraftInvoiceItem[]>(() => seed?.items ?? []);
  const [status] = useState(() => seed?.status ?? 'pending');
  const [busy, setBusy] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [pickProduct, setPickProduct] = useState<ProductRow | null>(null);
  const [pickQty, setPickQty] = useState('1');

  const profile = useMemo(() => profileToInvoiceDoc(businessProfile), [businessProfile]);
  const invoiceTemplate = useMemo(() => resolveInvoiceTemplate(businessProfile), [businessProfile]);
  const customer = customers.find((c) => String(c.id) === customerId);

  const docCustomer = {
    name: String(customer?.name ?? ''),
    address: String(customer?.address ?? ''),
    email: String(customer?.email ?? ''),
    phone: String(customer?.phone ?? ''),
    gst: String(customer?.gst_number ?? ''),
  };

  const subtotal = calcSubtotal(items);
  const cgst = calcCgst(items);
  const sgst = calcSgst(items);
  const total = calcInvoiceTotal(items);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(productSearch.trim().toLowerCase()),
  );

  function updateItemQty(key: string, raw: string) {
    const qty = Math.max(0, parseFloat(raw) || 0);
    setItems((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row;
        if (qty <= 0) return row;
        return { ...row, quantity: qty, amount: lineAmount(row.price, qty) };
      }),
    );
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((row) => row.key !== key));
  }

  function openPicker() {
    setPickProduct(null);
    setPickQty('1');
    setProductSearch('');
    setPickerOpen(true);
  }

  function confirmAddProduct() {
    if (!pickProduct) return;
    const qty = Math.max(1, parseFloat(pickQty) || 1);
    const existing = items.find((i) => i.productId === pickProduct.id);
    if (existing) {
      setItems((prev) =>
        prev.map((row) =>
          row.productId === pickProduct.id
            ? {
                ...row,
                quantity: qty,
                amount: lineAmount(row.price, qty),
              }
            : row,
        ),
      );
    } else {
      setItems((prev) => [
        ...prev,
        {
          key: `${pickProduct.id}-${Date.now()}`,
          productId: pickProduct.id,
          productName: pickProduct.name,
          description: pickProduct.description,
          quantity: qty,
          unit: pickProduct.unit,
          price: pickProduct.price,
          gstRate: pickProduct.gst_rate,
          amount: lineAmount(pickProduct.price, qty),
        },
      ]);
    }
    setPickerOpen(false);
    setPickProduct(null);
  }

  function handleCreate() {
    if (!customer || items.length === 0) return;
    setBusy(true);
    setTimeout(() => {
      const row = invoiceRowFromDraft(
        {
          id: seed?.id ?? Date.now(),
          invoiceNumber,
          invoiceDate,
          customerId,
          notes,
          status,
          items,
        },
        String(customer.name),
        total,
      );
      onCreate(row);
      setBusy(false);
    }, 500);
  }

  return (
    <div className="dash-home dash-create">
      <section className="dash-welcome dash-create-top dash-subpage-header">
        <div className="dash-create-head">
          <button type="button" className="dash-back-btn" onClick={onBack} aria-label="Back">
            <FiArrowLeft aria-hidden="true" />
          </button>
          <div>
            <h1 className="dash-welcome-title">{editing ? 'Edit invoice' : 'New invoice'}</h1>
            <p className="dash-welcome-sub">
              {editing ? 'Update line items and review the bill before you save.' : 'Add items and review the bill before you save.'}
            </p>
          </div>
        </div>
      </section>

      <div className="dash-create-layout">
        <div className="dash-create-form">
          <section className="dash-panel">
            <h2 className="dash-section-title">
              <FiUser aria-hidden="true" /> Bill to
            </h2>
            <label className="dash-field">
              <span>Customer</span>
              <select value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
                {customers.map((c) => (
                  <option key={String(c.id)} value={String(c.id)}>
                    {String(c.name)}
                  </option>
                ))}
              </select>
            </label>
            {customer ? (
              <p className="dash-muted dash-customer-hint">
                {String(customer.address)} · {String(customer.email)} · {String(customer.phone)}
              </p>
            ) : null}
          </section>

          <section className="dash-panel">
            <div className="dash-panel-head">
              <h2 className="dash-section-title">Invoice items</h2>
              <button type="button" className="dash-link" onClick={openPicker}>
                <FiPlus aria-hidden="true" /> Add item
              </button>
            </div>

            {items.length === 0 ? (
              <p className="dash-muted dash-items-empty">No items yet. Tap Add item to choose a product.</p>
            ) : (
              <div className="dash-items-editor">
                {items.map((row) => (
                  <div key={row.key} className="dash-item-row">
                    <div className="dash-item-main">
                      <p className="dash-item-name">{row.productName}</p>
                      <p className="dash-muted dash-item-meta">
                        {inr(row.price)} / {row.unit} · GST {row.gstRate}%
                      </p>
                    </div>
                    <label className="dash-item-qty">
                      <span className="dash-sr-only">Quantity</span>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={row.quantity}
                        onChange={(e) => updateItemQty(row.key, e.target.value)}
                      />
                      <span>{row.unit}</span>
                    </label>
                    <p className="dash-item-amount">{inr(row.amount)}</p>
                    <button
                      type="button"
                      className="dash-icon-btn danger"
                      onClick={() => removeItem(row.key)}
                      aria-label={`Remove ${row.productName}`}
                    >
                      <FiTrash2 aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <dl className="dash-form-totals">
              <div>
                <dt>Subtotal</dt>
                <dd>{inr(subtotal)}</dd>
              </div>
              <div>
                <dt>CGST</dt>
                <dd>{inr(cgst)}</dd>
              </div>
              <div>
                <dt>SGST</dt>
                <dd>{inr(sgst)}</dd>
              </div>
              <div className="total">
                <dt>Total</dt>
                <dd>{inr(total)}</dd>
              </div>
            </dl>
          </section>

          <section className="dash-panel">
            <h2 className="dash-section-title">Notes</h2>
            <textarea
              className="dash-textarea"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes for the customer"
            />
            <button
              type="button"
              className="dash-btn-primary wide"
              disabled={busy || items.length === 0 || !customer}
              onClick={handleCreate}
            >
              {busy ? (editing ? 'Saving…' : 'Creating…') : editing ? 'Save changes' : 'Create invoice'}
            </button>
          </section>
        </div>

        <aside className="dash-create-preview-pane" aria-label="Invoice preview">
          <InvoiceDocument
            invoiceNumber={invoiceNumber}
            invoiceDate={invoiceDate}
            customer={docCustomer}
            items={items}
            notes={notes}
            profile={profile}
            template={invoiceTemplate}
          />
        </aside>
      </div>

      {pickerOpen ? (
        <div className="dash-modal-backdrop" role="presentation" onClick={() => setPickerOpen(false)}>
          <div
            className="dash-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-item-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="dash-modal-head">
              <h2 id="add-item-title">{pickProduct ? pickProduct.name : 'Select product'}</h2>
              <button type="button" className="dash-icon-btn" onClick={() => setPickerOpen(false)} aria-label="Close">
                <FiX aria-hidden="true" />
              </button>
            </header>

            {!pickProduct ? (
              <>
                <label className="dash-modal-search">
                  <FiSearch aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search products…"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    autoFocus
                  />
                </label>
                <ul className="dash-product-pick-list">
                  {filteredProducts.map((p) => (
                    <li key={p.id}>
                      <button type="button" onClick={() => setPickProduct(p)}>
                        <span className="name">{p.name}</span>
                        <span className="price">
                          {inr(p.price)} / {p.unit}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="dash-modal-qty">
                <p className="dash-muted">
                  Price per {pickProduct.unit}: <strong>{inr(pickProduct.price)}</strong>
                </p>
                <label className="dash-field">
                  <span>Quantity</span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={pickQty}
                    onChange={(e) => setPickQty(e.target.value)}
                    autoFocus
                  />
                </label>
                <div className="dash-modal-actions">
                  <button type="button" className="dash-ghost-btn" onClick={() => setPickProduct(null)}>
                    Back
                  </button>
                  <button type="button" className="dash-btn-primary" onClick={confirmAddProduct}>
                    Add to invoice
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}