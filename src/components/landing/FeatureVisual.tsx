import { FiCheck, FiFileText, FiLock, FiShare2 } from 'react-icons/fi';
import { MdFingerprint } from 'react-icons/md';

/** Small illustrative visuals for the large feature cards. Sample figures only. */
export default function FeatureVisual({ title }: { title: string }) {
  switch (title) {
    case 'GST worked out for you':
      return (
        <div className="fv fv-gst" aria-hidden="true">
          <div className="fv-row">
            <span>Steel water bottle 1L</span>
            <b>₹3,500</b>
          </div>
          <div className="fv-split">
            <div>
              <small>CGST 9%</small>
              <b>₹315</b>
            </div>
            <span className="fv-plus">+</span>
            <div>
              <small>SGST 9%</small>
              <b>₹315</b>
            </div>
            <span className="fv-rate">GST 18%</span>
          </div>
        </div>
      );
    case 'Invoices in a few taps':
      return (
        <div className="fv fv-taps" aria-hidden="true">
          <div className="fv-chip">
            <span className="fv-dot">1</span> Mehta Gifts &amp; Co.
          </div>
          <div className="fv-chip">
            <span className="fv-dot">2</span> 3 items added
          </div>
          <div className="fv-total">
            <span>Total</span>
            <b>₹10,304</b>
          </div>
        </div>
      );
    case 'PDFs ready to send':
      return (
        <div className="fv fv-pdf" aria-hidden="true">
          <div className="fv-file">
            <span className="fv-file-tag">PDF</span>
            <div>
              <b>INV-0042.pdf</b>
              <small>Bank details · Terms · Signature</small>
            </div>
          </div>
          <div className="fv-actions">
            <span>
              <FiFileText /> Print
            </span>
            <span className="on">
              <FiShare2 /> Share
            </span>
            <span className="ok">
              <FiCheck /> Sent
            </span>
          </div>
        </div>
      );
    case 'Business reports':
      return (
        <div className="fv fv-chart" aria-hidden="true">
          {[38, 52, 44, 66, 58, 80, 72, 94].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} className={i === 7 ? 'hot' : ''} />
          ))}
        </div>
      );
    case 'Customer book':
      return (
        <div className="fv fv-people" aria-hidden="true">
          {[
            ['MG', 'Mehta Gifts & Co.'],
            ['ST', 'Sharma Traders'],
          ].map(([i, n]) => (
            <div key={n} className="fv-person">
              <span className="fv-av">{i}</span>
              <b>{n}</b>
              <span className="fv-gstin">GSTIN</span>
            </div>
          ))}
        </div>
      );
    case 'Products & stock':
      return (
        <div className="fv fv-units" aria-hidden="true">
          {['Piece', 'Box', 'Kg', 'Dozen', 'Pair', 'Bundle'].map((u, i) => (
            <span key={u} className={i === 1 ? 'on' : ''}>
              {u}
            </span>
          ))}
        </div>
      );
    case 'Outstanding & aging':
      return (
        <div className="fv fv-aging" aria-hidden="true">
          <div className="fv-aging-bar">
            <i style={{ flex: 5 }} />
            <i style={{ flex: 3 }} />
            <i style={{ flex: 2 }} />
            <i style={{ flex: 1 }} />
          </div>
          <div className="fv-aging-labels">
            <span>0–30</span>
            <span>31–60</span>
            <span>61–90</span>
            <span>90+</span>
          </div>
        </div>
      );
    case 'Locked & backed up':
      return (
        <div className="fv fv-lock" aria-hidden="true">
          <span className="fv-lock-icon">
            <FiLock />
          </span>
          <span className="fv-pin">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="fv-fp">
            <MdFingerprint />
          </span>
        </div>
      );
    default:
      return null;
  }
}
