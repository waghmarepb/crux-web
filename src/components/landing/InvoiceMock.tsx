/**
 * Illustrative invoice laid out like CRUX's invoice preview screen
 * (FROM / BILL TO, items, subtotal, CGST, SGST, total, bank details, terms, signature).
 * All names and numbers are sample data.
 */

type Item = { name: string; qty: number; unit: string; rate: number; gst: number };

const ITEMS: Item[] = [
  { name: 'Steel water bottle 1L', qty: 10, unit: 'Pc', rate: 350, gst: 18 },
  { name: 'Cotton tote bag', qty: 25, unit: 'Pc', rate: 120, gst: 5 },
  { name: 'Gift box (set of 4)', qty: 6, unit: 'Set', rate: 450, gst: 12 },
];

const inr = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function InvoiceMock() {
  const rows = ITEMS.map((i) => ({ ...i, amount: i.qty * i.rate }));
  const subtotal = rows.reduce((s, r) => s + r.amount, 0);
  // Same rule as the app: CGST = SGST = amount × rate / 200
  const half = rows.reduce((s, r) => s + (r.amount * r.gst) / 200, 0);
  const total = subtotal + half * 2;

  return (
    <div className="inv" role="img" aria-label="Sample CRUX invoice">
      <div className="inv-top">
        <div>
          <span className="inv-tag">TAX INVOICE</span>
          <div className="inv-no">INV-0042</div>
        </div>
        <div className="inv-dates">
          <span>Date 07/12/2026</span>
          <span>Due 06/01/2027</span>
        </div>
      </div>

      <div className="inv-parties">
        <div>
          <span className="inv-label">FROM:</span>
          <strong>Sharma Traders</strong>
          <span>Shivajinagar, Pune</span>
          <span>GSTIN 27ABCDE1234F1Z5</span>
        </div>
        <div>
          <span className="inv-label">BILL TO:</span>
          <strong>Mehta Gifts &amp; Co.</strong>
          <span>Kothrud, Pune</span>
          <span>GSTIN 27PQRSX5678K1Z2</span>
        </div>
      </div>

      <table className="inv-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>
                {r.name}
                <small>GST {r.gst}%</small>
              </td>
              <td>
                {r.qty} {r.unit}
              </td>
              <td>{inr(r.rate)}</td>
              <td>{inr(r.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="inv-sum">
        <div>
          <span>Subtotal</span>
          <span>{inr(subtotal)}</span>
        </div>
        <div>
          <span>CGST</span>
          <span>{inr(half)}</span>
        </div>
        <div>
          <span>SGST</span>
          <span>{inr(half)}</span>
        </div>
        <div className="inv-total">
          <span>Total</span>
          <span>{inr(total)}</span>
        </div>
      </div>

      <div className="inv-foot">
        <div className="inv-bank">
          <span className="inv-label">Bank Details:</span>
          <span>State Bank of India · A/c ••••4821</span>
          <span>IFSC SBIN0001234</span>
          <span className="inv-label inv-terms">Terms &amp; Conditions:</span>
          <span>Payment due within 30 days.</span>
        </div>
        <div className="inv-sign">
          <svg viewBox="0 0 140 46" aria-hidden="true">
            <path
              d="M6 32c10-14 18-22 22-18s-8 22-2 22 14-26 20-24-4 20 2 20 10-12 16-14 4 10 10 10 12-8 20-10 18 2 30-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Authorized Signatory</span>
        </div>
      </div>
    </div>
  );
}
