import { FiArrowLeft, FiCheck, FiFileText, FiPlus, FiShare2, FiUser } from 'react-icons/fi';

/**
 * A small "running" CRUX app inside the hero phone, driven by the same step loop as the cards:
 * 0 home · 1-3 items added · 4 totals · 5 PDF shared · 6 invoice marked paid.
 */

type Row = { name: string; meta: string; amount: number };

type Props = {
  step: number;
  rows: Row[];
  visibleRows: number;
  half: number;
  total: number;
  inr: (n: number) => string;
};

export default function PhoneScreen({ step, rows, visibleRows, half, total, inr }: Props) {
  const screen = step === 0 ? 'home' : step <= 4 ? 'create' : step === 5 ? 'pdf' : 'list';

  return (
    <div className="ps">
      <div className={`ps-status${screen === 'home' ? ' off' : ''}`}>
        <span>9:41</span>
        <span className="ps-status-r">
          <i />
          <i />
          <b>70%</b>
        </span>
      </div>

      {/* Home (real app screenshot) */}
      <div className={`ps-screen ps-home${screen === 'home' ? ' on' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/app_dashboard_mockup.png" alt="" />
        <span className="ps-tap" />
      </div>

      {/* Create invoice */}
      <div className={`ps-screen ps-create${screen === 'create' ? ' on' : ''}`}>
        <div className="ps-bar">
          <FiArrowLeft />
          <strong>Create a new invoice</strong>
        </div>

        <div className="ps-body">
          <span className="ps-label">Select Customer</span>
          <div className="ps-field">
            <span className="ps-avatar">
              <FiUser />
            </span>
            <div>
              <b>Mehta Gifts &amp; Co.</b>
              <small>Kothrud, Pune</small>
            </div>
          </div>

          <span className="ps-label">
            Items <em>{visibleRows}</em>
          </span>
          <ul className="ps-items">
            {rows.map((r, i) => (
              <li key={r.name} className={i < visibleRows ? 'on' : ''}>
                <div>
                  <b>{r.name}</b>
                  <small>{r.meta}</small>
                </div>
                <span>{inr(r.amount)}</span>
              </li>
            ))}
          </ul>
          <div className={`ps-add${visibleRows < rows.length ? ' pulse' : ''}`}>
            <FiPlus /> Add item
          </div>

          <div className={`ps-sum${step >= 4 ? ' on' : ''}`}>
            <div>
              <span>CGST</span>
              <span>{inr(half)}</span>
            </div>
            <div>
              <span>SGST</span>
              <span>{inr(half)}</span>
            </div>
          </div>
        </div>

        <div className="ps-footer">
          <div>
            <small>Total Amount</small>
            <strong>{inr(total)}</strong>
          </div>
          <span className={`ps-cta${step >= 4 ? ' ready' : ''}`}>Create Invoice</span>
        </div>
      </div>

      {/* PDF preview + share */}
      <div className={`ps-screen ps-pdf${screen === 'pdf' ? ' on' : ''}`}>
        <div className="ps-bar">
          <FiArrowLeft />
          <strong>INV-0042</strong>
        </div>
        <div className="ps-doc">
          <div className="ps-doc-head">
            <b>TAX INVOICE</b>
            <span>INV-0042</span>
          </div>
          <div className="ps-doc-lines">
            <i style={{ width: '62%' }} />
            <i style={{ width: '48%' }} />
            <i style={{ width: '90%' }} />
            <i style={{ width: '84%' }} />
            <i style={{ width: '88%' }} />
          </div>
          <div className="ps-doc-total">
            <span>Total</span>
            <b>{inr(10304)}</b>
          </div>
          <svg className="ps-sign" viewBox="0 0 140 46" aria-hidden="true">
            <path d="M6 32c10-14 18-22 22-18s-8 22-2 22 14-26 20-24-4 20 2 20 10-12 16-14 4 10 10 10 12-8 20-10 18 2 30-2" />
          </svg>
        </div>
        <div className="ps-sheet">
          <span className="ps-grab" />
          <div className="ps-sheet-row">
            <span className="ps-sheet-icon">
              <FiFileText />
            </span>
            <div>
              <b>INV-0042.pdf</b>
              <small>Sharing with customer…</small>
            </div>
            <span className="ps-sheet-go">
              <FiShare2 />
            </span>
          </div>
        </div>
      </div>

      {/* Invoices list */}
      <div className={`ps-screen ps-list${screen === 'list' ? ' on' : ''}`}>
        <div className="ps-bar">
          <FiArrowLeft />
          <strong>Invoices</strong>
        </div>
        <ul className="ps-inv-list">
          <li className="hot">
            <div>
              <b>INV-0042</b>
              <small>Mehta Gifts &amp; Co.</small>
            </div>
            <div className="ps-inv-r">
              <b>{inr(10304)}</b>
              <span className="ps-paid">
                <FiCheck /> Paid
              </span>
            </div>
          </li>
          <li>
            <div>
              <b>INV-0041</b>
              <small>Sharma Traders</small>
            </div>
            <div className="ps-inv-r">
              <b>{inr(6490)}</b>
              <span className="ps-pend">Pending</span>
            </div>
          </li>
          <li>
            <div>
              <b>INV-0040</b>
              <small>Patil Stores</small>
            </div>
            <div className="ps-inv-r">
              <b>{inr(12980)}</b>
              <span className="ps-paid">
                <FiCheck /> Paid
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
