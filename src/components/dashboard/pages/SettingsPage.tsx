'use client';

import { useEffect, useState } from 'react';
import {
  FiBell,
  FiChevronRight,
  FiDatabase,
  FiEdit3,
  FiLock,
  FiPlus,
  FiSave,
  FiShield,
  FiTrash2,
  FiLayout,
  FiLogOut,
  FiUser,
} from 'react-icons/fi';
import type { CruxUser } from '../../../lib/cruxAuth';
import {
  INVOICE_TEMPLATE_OPTIONS,
  resolveInvoiceTemplate,
  type InvoiceTemplateId,
} from '../../../lib/invoiceTemplate';
import { SignaturePad } from '../SignaturePad';

function SettingRow({
  icon: Icon,
  title,
  subtitle,
  onClick,
  disabled,
}: {
  icon: typeof FiLock;
  title: string;
  subtitle: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button type="button" className="dash-settings-row" onClick={onClick} disabled={disabled}>
      <span className="dash-settings-icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="dash-settings-copy">
        <span className="dash-settings-title">{title}</span>
        <span className="dash-settings-sub">{subtitle}</span>
      </span>
      <FiChevronRight className="dash-settings-chevron" aria-hidden="true" />
    </button>
  );
}

function SettingToggle({
  icon: Icon,
  title,
  subtitle,
  checked,
  onChange,
}: {
  icon: typeof FiBell;
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="dash-settings-toggle">
      <span className="dash-settings-icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="dash-settings-copy">
        <span className="dash-settings-title">{title}</span>
        <span className="dash-settings-sub">{subtitle}</span>
      </span>
      <input
        type="checkbox"
        className="dash-settings-switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}

export function SettingsPage({
  user,
  profile,
  onSaveProfile,
  onSignOut,
}: {
  user: CruxUser | null;
  profile: Record<string, unknown> | null;
  onSaveProfile: (patch: Record<string, unknown>) => void;
  onSignOut: () => void;
}) {
  const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();
  const [invoiceEmails, setInvoiceEmails] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);
  const [productTips, setProductTips] = useState(false);

  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [terms, setTerms] = useState<string[]>([]);
  const [newTerm, setNewTerm] = useState('');
  const [signature, setSignature] = useState('');
  const [savedFlash, setSavedFlash] = useState(false);
  const [invoiceTemplate, setInvoiceTemplate] = useState<InvoiceTemplateId>('classic');

  useEffect(() => {
    setBankName(String(profile?.bankName ?? profile?.bank_name ?? ''));
    setAccountNumber(String(profile?.accountNumber ?? profile?.account_number ?? ''));
    setIfscCode(String(profile?.ifscCode ?? profile?.ifsc_code ?? ''));
    const t = profile?.termsAndConditions;
    setTerms(Array.isArray(t) ? t.map(String) : []);
    setSignature(typeof profile?.signature === 'string' ? profile.signature : '');
    setInvoiceTemplate(resolveInvoiceTemplate(profile));
  }, [profile]);

  function chooseTemplate(id: InvoiceTemplateId) {
    setInvoiceTemplate(id);
    onSaveProfile({ invoiceTemplate: id });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2200);
  }

  function addTerm() {
    const line = newTerm.trim();
    if (!line) return;
    setTerms((prev) => [...prev, line]);
    setNewTerm('');
  }

  function updateTerm(index: number, value: string) {
    setTerms((prev) => prev.map((t, i) => (i === index ? value : t)));
  }

  function removeTerm(index: number) {
    setTerms((prev) => prev.filter((_, i) => i !== index));
  }

  const templateIndex = INVOICE_TEMPLATE_OPTIONS.findIndex((o) => o.id === invoiceTemplate);
  const templatePosition = templateIndex >= 0 ? templateIndex + 1 : 1;
  const templateTotal = INVOICE_TEMPLATE_OPTIONS.length;

  function saveInvoiceDetails() {
    onSaveProfile({
      bankName: bankName.trim(),
      accountNumber: accountNumber.trim(),
      ifscCode: ifscCode.trim(),
      termsAndConditions: terms.map((t) => t.trim()).filter(Boolean),
      signature: signature.trim() || null,
    });
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2200);
  }

  return (
    <div className="dash-page dash-settings-page">
      <section className="dash-panel dash-settings-section dash-settings-profile">
        <h2 className="dash-section-title">
          <FiUser aria-hidden="true" /> Your profile
        </h2>
        <p className="dash-muted dash-settings-section-sub">
          Your account and registered business details.
        </p>
        <div className="dash-profile-grid dash-settings-profile-grid">
          <div className="dash-profile-card dash-profile-hero">
            <div className="dash-avatar lg">{initial}</div>
            <div className="dash-profile-copy">
              <h3>{String(profile?.businessName || user?.name || 'Your business')}</h3>
              <p>{user?.email}</p>
              {profile?.ownerName ? <p className="dash-muted">{String(profile.ownerName)}</p> : null}
            </div>
          </div>

          <div className="dash-page-card">
            <h3 className="dash-card-title">Business details</h3>
            <div className="dash-dl">
              {(
                [
                  ['Phone', profile?.phone],
                  ['GSTIN', profile?.gstNumber ?? profile?.gst_number],
                  ['PAN', profile?.panNumber ?? profile?.pan_number],
                  ['Address', profile?.address],
                ] as [string, unknown][]
              ).map(([label, val]) =>
                val ? (
                  <div key={label} className="dash-dl-row">
                    <span className="dash-dl-dt">{label}</span>
                    <span className="dash-dl-dd">{String(val)}</span>
                  </div>
                ) : null,
              )}
            </div>
          </div>

        </div>
      </section>

      <section className="dash-panel dash-settings-section">
        <div className="dash-settings-section-head">
          <div>
            <h2 className="dash-section-title">
              <FiLayout aria-hidden="true" /> Choose template
            </h2>
            <p className="dash-muted dash-settings-section-sub">
              Five light styles — one row. CRUX artwork is the default; others use soft tinted paper.
            </p>
          </div>
          <div className="dash-template-head-meta">
            <span className="dash-template-counter" aria-live="polite">
              {templatePosition} of {templateTotal}
            </span>
            {savedFlash ? <span className="dash-template-saved">Saved</span> : null}
          </div>
        </div>
        <div className="dash-template-picker" role="radiogroup" aria-label="Invoice template">
          {INVOICE_TEMPLATE_OPTIONS.map((opt) => {
            const selected = invoiceTemplate === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`dash-template-card dash-template-tile-${opt.id}${selected ? ' active' : ''}`}
                onClick={() => chooseTemplate(opt.id)}
                title={opt.description}
              >
                <span
                  className={`dash-template-thumb dash-template-thumb-${opt.id}`}
                  aria-hidden="true"
                >
                  <span className="dash-template-thumb-sheet">
                    <span className="dash-template-thumb-line" />
                    <span className="dash-template-thumb-line short" />
                    <span className="dash-template-thumb-grid" />
                  </span>
                </span>
                <span className="dash-template-card-copy">
                  <span className="dash-template-card-title">
                    {opt.title}
                    {opt.badge ? <span className="dash-template-badge">{opt.badge}</span> : null}
                  </span>
                  <span className="dash-template-card-sub">{opt.description}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="dash-panel dash-settings-section">
        <div className="dash-settings-section-head">
          <div>
            <h2 className="dash-section-title">Bank details</h2>
            <p className="dash-muted dash-settings-section-sub">
              Shown on every invoice preview and PDF — same fields as the mobile app.
            </p>
          </div>
          <button type="button" className="dash-btn-primary compact" onClick={saveInvoiceDetails}>
            <FiSave aria-hidden="true" />
            {savedFlash ? 'Saved' : 'Save'}
          </button>
        </div>
        <div className="dash-settings-form-grid">
          <label className="dash-field">
            <span>Bank name</span>
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="e.g. HDFC Bank"
            />
          </label>
          <label className="dash-field">
            <span>Account number</span>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Account number"
            />
          </label>
          <label className="dash-field">
            <span>IFSC code</span>
            <input
              type="text"
              value={ifscCode}
              onChange={(e) => setIfscCode(e.target.value)}
              placeholder="e.g. HDFC0001234"
            />
          </label>
        </div>
      </section>

      <section className="dash-panel dash-settings-section">
        <h2 className="dash-section-title">Terms &amp; conditions</h2>
        <p className="dash-muted dash-settings-section-sub">
          Numbered on invoices below bank details. Edit lines, then save.
        </p>
        <ul className="dash-terms-edit-list">
          {terms.length === 0 ? (
            <li className="dash-muted dash-terms-empty">No terms yet — add your first line below.</li>
          ) : (
            terms.map((term, index) => (
              <li key={`term-${index}`}>
                <span className="dash-term-num">{index + 1}.</span>
                <input
                  type="text"
                  className="dash-term-input"
                  value={term}
                  onChange={(e) => updateTerm(index, e.target.value)}
                  aria-label={`Term ${index + 1}`}
                />
                <button
                  type="button"
                  className="dash-icon-btn danger"
                  onClick={() => removeTerm(index)}
                  aria-label={`Remove term ${index + 1}`}
                >
                  <FiTrash2 aria-hidden="true" />
                </button>
              </li>
            ))
          )}
        </ul>
        <div className="dash-term-add">
          <input
            type="text"
            value={newTerm}
            onChange={(e) => setNewTerm(e.target.value)}
            placeholder="Add a new term…"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addTerm();
              }
            }}
          />
          <button type="button" className="dash-btn-secondary" onClick={addTerm}>
            <FiPlus aria-hidden="true" />
            Add
          </button>
        </div>
        <button type="button" className="dash-btn-primary wide dash-settings-save-bottom" onClick={saveInvoiceDetails}>
          <FiSave aria-hidden="true" />
          Save bank &amp; terms
        </button>
      </section>

      <section className="dash-panel dash-settings-section">
        <h2 className="dash-section-title">
          <FiEdit3 aria-hidden="true" /> Signature
        </h2>
        <p className="dash-muted dash-settings-section-sub">
          Appears at the bottom of invoices as authorized signatory — same as the mobile app.
        </p>
        <SignaturePad value={signature} onChange={setSignature} />
        <button type="button" className="dash-btn-primary wide dash-settings-save-bottom" onClick={saveInvoiceDetails}>
          <FiSave aria-hidden="true" />
          Save signature
        </button>
      </section>

      <h2 className="dash-settings-group-title">Preferences</h2>
      <div className="dash-settings-grid">
        <section className="dash-page-card">
          <h3 className="dash-card-title">Notifications</h3>
          <div className="dash-settings-list">
            <SettingToggle
              icon={FiBell}
              title="Invoice emails"
              subtitle="When a bill is marked paid or overdue"
              checked={invoiceEmails}
              onChange={setInvoiceEmails}
            />
            <SettingToggle
              icon={FiBell}
              title="Payment reminders"
              subtitle="Nudge before due dates on pending invoices"
              checked={paymentReminders}
              onChange={setPaymentReminders}
            />
            <SettingToggle
              icon={FiBell}
              title="Product tips"
              subtitle="Occasional CRUX Invoice feature updates"
              checked={productTips}
              onChange={setProductTips}
            />
          </div>
        </section>

        <section className="dash-page-card">
          <h3 className="dash-card-title">Security &amp; data</h3>
          <div className="dash-settings-list">
            <SettingRow
              icon={FiLock}
              title="Security"
              subtitle="PIN and biometric lock (mobile app)"
              disabled
            />
            <SettingRow icon={FiDatabase} title="Backup &amp; restore" subtitle="Export and import your data" disabled />
            <SettingRow icon={FiShield} title="Privacy" subtitle="How we handle your business data" disabled />
          </div>
        </section>
      </div>

      <div className="dash-settings-signout-wrap">
        <button type="button" className="dash-btn-outline dash-settings-signout" onClick={onSignOut}>
          <FiLogOut aria-hidden="true" /> Sign out
        </button>
      </div>
    </div>
  );
}