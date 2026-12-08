'use client';

import { useState } from 'react';
import { FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { DashAddBtn, inr, int, num } from '../ui';

type ProductForm = {
  id?: number | string;
  name: string;
  description: string;
  price: string;
  quantity: string;
  unit: string;
  gst_rate: string;
};

function emptyForm(): ProductForm {
  return { name: '', description: '', price: '', quantity: '0', unit: 'pcs', gst_rate: '18' };
}

function rowToForm(row: Record<string, unknown>): ProductForm {
  return {
    id: row.id as number | string | undefined,
    name: String(row.name ?? ''),
    description: String(row.description ?? ''),
    price: String(row.price ?? ''),
    quantity: String(int(row.quantity)),
    unit: String(row.unit ?? 'pcs'),
    gst_rate: String(num(row.gst_rate ?? row.gstRate) || 18),
  };
}

export function ProductsPage({
  rows,
  onSave,
  onDelete,
}: {
  rows: Record<string, unknown>[];
  onSave: (row: Record<string, unknown>) => void;
  onDelete: (id: number | string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const editing = form.id != null;

  function openCreate() {
    setForm(emptyForm());
    setModalOpen(true);
  }

  function openEdit(row: Record<string, unknown>) {
    setForm(rowToForm(row));
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setForm(emptyForm());
  }

  function confirmDelete(row: Record<string, unknown>) {
    const name = String(row.name ?? 'this product');
    const id = row.id as number | string | undefined;
    if (id == null) return;
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
    onDelete(id);
    if (form.id != null && String(form.id) === String(id)) closeModal();
  }

  function handleDeleteFromModal() {
    if (form.id == null) return;
    if (!window.confirm(`Delete ${form.name || 'this product'}? This cannot be undone.`)) return;
    onDelete(form.id);
    closeModal();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      id: form.id ?? Date.now(),
      name: form.name.trim(),
      description: form.description.trim(),
      price: parseFloat(form.price) || 0,
      quantity: parseInt(form.quantity, 10) || 0,
      unit: form.unit.trim() || 'pcs',
      gst_rate: parseFloat(form.gst_rate) || 0,
    });
    closeModal();
  }

  return (
    <div className="dash-page">
      <div className="dash-page-meta-row">
        <div className="dash-page-meta">
          <span className="dash-count">{rows.length} products</span>
        </div>
        <DashAddBtn label="Add product" compact onClick={openCreate} />
      </div>
      <div className="dash-page-card">
        {rows.length === 0 ? (
          <div className="dash-empty-card">
            <p>No products yet.</p>
          </div>
        ) : (
          <div className="dash-table-wrap dash-table-responsive">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>GST %</th>
                  <th className="dash-th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={String(r.id ?? i)}>
                    <td className="dash-table-lead" data-label="Product">
                      <strong>{String(r.name ?? '—')}</strong>
                      {r.description ? <span className="dash-sub">{String(r.description)}</span> : null}
                    </td>
                    <td data-label="Price">{inr(num(r.price))}</td>
                    <td data-label="Stock">
                      {int(r.quantity)} {String(r.unit ?? '')}
                    </td>
                    <td data-label="GST">{num(r.gst_rate ?? r.gstRate)}%</td>
                    <td className="dash-table-actions" data-label="Actions">
                      <button type="button" className="dash-row-btn" onClick={() => openEdit(r)}>
                        <FiEdit2 aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="dash-row-btn danger"
                        onClick={() => confirmDelete(r)}
                      >
                        <FiTrash2 aria-hidden="true" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen ? (
        <div className="dash-modal-backdrop" role="presentation" onClick={closeModal}>
          <div
            className="dash-modal dash-entity-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-form-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="dash-modal-head">
              <h2 id="product-form-title">{editing ? 'Edit product' : 'Add product'}</h2>
              <button type="button" className="dash-icon-btn" onClick={closeModal} aria-label="Close">
                <FiX aria-hidden="true" />
              </button>
            </header>
            <form className="dash-entity-form" onSubmit={handleSubmit}>
              <label className="dash-field">
                <span>Name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </label>
              <label className="dash-field">
                <span>Description</span>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </label>
              <div className="dash-entity-form-row">
                <label className="dash-field">
                  <span>Price (₹)</span>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  />
                </label>
                <label className="dash-field">
                  <span>Stock</span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={form.quantity}
                    onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
                  />
                </label>
              </div>
              <div className="dash-entity-form-row">
                <label className="dash-field">
                  <span>Unit</span>
                  <input
                    type="text"
                    value={form.unit}
                    onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
                  />
                </label>
                <label className="dash-field">
                  <span>GST %</span>
                  <input
                    type="number"
                    min={0}
                    step="0.1"
                    value={form.gst_rate}
                    onChange={(e) => setForm((f) => ({ ...f, gst_rate: e.target.value }))}
                  />
                </label>
              </div>
              <div className="dash-entity-form-actions">
                {editing ? (
                  <button type="button" className="dash-row-btn danger wide" onClick={handleDeleteFromModal}>
                    <FiTrash2 aria-hidden="true" />
                    Delete product
                  </button>
                ) : null}
                <button type="submit" className="dash-btn-primary wide">
                  {editing ? 'Save changes' : 'Add product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}