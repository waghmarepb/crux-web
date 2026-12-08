'use client';

import { useState } from 'react';
import { FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { DashAddBtn } from '../ui';

type CustomerForm = {
  id?: number | string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gst_number: string;
};

function emptyForm(): CustomerForm {
  return { name: '', email: '', phone: '', address: '', gst_number: '' };
}

function rowToForm(row: Record<string, unknown>): CustomerForm {
  return {
    id: row.id as number | string | undefined,
    name: String(row.name ?? ''),
    email: String(row.email ?? ''),
    phone: String(row.phone ?? ''),
    address: String(row.address ?? ''),
    gst_number: String(row.gst_number ?? row.gstNumber ?? ''),
  };
}

export function CustomersPage({
  rows,
  onSave,
  onDelete,
}: {
  rows: Record<string, unknown>[];
  onSave: (row: Record<string, unknown>) => void;
  onDelete: (id: number | string) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<CustomerForm>(emptyForm);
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
    const name = String(row.name ?? 'this customer');
    const id = row.id as number | string | undefined;
    if (id == null) return;
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
    onDelete(id);
    if (form.id != null && String(form.id) === String(id)) closeModal();
  }

  function handleDeleteFromModal() {
    if (form.id == null) return;
    if (!window.confirm(`Delete ${form.name || 'this customer'}? This cannot be undone.`)) return;
    onDelete(form.id);
    closeModal();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      id: form.id ?? Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      gst_number: form.gst_number.trim(),
    });
    closeModal();
  }

  return (
    <div className="dash-page">
      <div className="dash-page-meta-row">
        <div className="dash-page-meta">
          <span className="dash-count">{rows.length} customers</span>
        </div>
        <DashAddBtn label="Add customer" compact onClick={openCreate} />
      </div>
      <div className="dash-page-card">
        {rows.length === 0 ? (
          <div className="dash-empty-card">
            <p>No customers yet.</p>
          </div>
        ) : (
          <div className="dash-table-wrap dash-table-responsive">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>GSTIN</th>
                  <th className="dash-th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={String(r.id ?? i)}>
                    <td className="dash-table-lead" data-label="Name">
                      <strong>{String(r.name ?? '—')}</strong>
                    </td>
                    <td data-label="Email">{String(r.email ?? '—')}</td>
                    <td data-label="Phone">{String(r.phone ?? '—')}</td>
                    <td data-label="GSTIN">{String(r.gst_number ?? r.gstNumber ?? '—') || '—'}</td>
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
            aria-labelledby="customer-form-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="dash-modal-head">
              <h2 id="customer-form-title">{editing ? 'Edit customer' : 'Add customer'}</h2>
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
                  placeholder="Company or person name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </label>
              <label className="dash-field">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </label>
              <label className="dash-field">
                <span>Phone</span>
                <input
                  type="tel"
                  placeholder="+91 …"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                />
              </label>
              <label className="dash-field">
                <span>Address</span>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                />
              </label>
              <label className="dash-field">
                <span>GSTIN</span>
                <input
                  type="text"
                  value={form.gst_number}
                  onChange={(e) => setForm((f) => ({ ...f, gst_number: e.target.value }))}
                />
              </label>
              <div className="dash-entity-form-actions">
                {editing ? (
                  <button type="button" className="dash-row-btn danger wide" onClick={handleDeleteFromModal}>
                    <FiTrash2 aria-hidden="true" />
                    Delete customer
                  </button>
                ) : null}
                <button type="submit" className="dash-btn-primary wide">
                  {editing ? 'Save changes' : 'Add customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}