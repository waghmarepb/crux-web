'use client';

import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiFileText, FiShare2 } from 'react-icons/fi';
import { MdFingerprint } from 'react-icons/md';
import PhoneScreen from './PhoneScreen';

/**
 * Hero visual: phone in the centre, with an invoice that builds itself line by line,
 * a PDF that gets shared, and a status chip that flips from Pending to Paid.
 * Figures match the sample invoice (InvoiceMock): subtotal ₹9,200, CGST = SGST = ₹552, total ₹10,304.
 */

const ROWS = [
  { name: 'Steel water bottle 1L', meta: '10 Pc × ₹350 · GST 18%', amount: 3500, half: 315 },
  { name: 'Cotton tote bag', meta: '25 Pc × ₹120 · GST 5%', amount: 3000, half: 75 },
  { name: 'Gift box (set of 4)', meta: '6 Set × ₹450 · GST 12%', amount: 2700, half: 162 },
];

// 0 empty · 1-3 rows · 4 totals · 5 PDF shared · 6 paid · then hold and loop
const LAST_STEP = 6;
const STEP_MS = 1100;
const HOLD_MS = 3200;

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

function useCountTo(target: number, ms = 700) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = from + (target - from) * eased;
      fromRef.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);

  return value;
}

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(LAST_STEP);

  // Step loop (skipped for reduced motion: everything stays in its final state)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    let current = 0;
    const run = () => {
      setStep(current);
      const wait = current === LAST_STEP ? HOLD_MS : current === 0 ? 500 : STEP_MS;
      current = current === LAST_STEP ? 0 : current + 1;
      timer = setTimeout(run, wait);
    };
    timer = setTimeout(run, 900);
    return () => clearTimeout(timer);
  }, []);

  // Pointer tilt / parallax
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      stage.style.setProperty('--mx', x.toFixed(4));
      stage.style.setProperty('--my', y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const visibleRows = Math.min(step, ROWS.length);
  const subtotal = ROWS.slice(0, visibleRows).reduce((s, r) => s + r.amount, 0);
  const half = ROWS.slice(0, visibleRows).reduce((s, r) => s + r.half, 0);
  const total = useCountTo(subtotal + half * 2);
  const showTotals = step >= 4;
  const shared = step >= 5;
  const paid = step >= 6;

  return (
    <div className="hs" ref={stageRef} aria-hidden="true">
      <div className="hs-glow" />
      <div className="hs-arc" />
      <div className="hs-grid" />

      {/* Phone */}
      <div className="hs-layer hs-phone-wrap" style={{ ['--z' as string]: '0.4' }}>
        <div className="phone hs-phone">
          <PhoneScreen
            step={step}
            rows={ROWS}
            visibleRows={visibleRows}
            half={half}
            total={total}
            inr={inr}
          />
        </div>
      </div>

      {/* Live invoice */}
      <div className="hs-layer hs-left" style={{ ['--z' as string]: '1.2' }}>
        <div className="hs-card hs-invoice">
          <div className="hs-inv-head">
            <span className="hs-chip-icon">
              <FiFileText />
            </span>
            <div>
              <strong>INV-0042</strong>
              <span>Mehta Gifts &amp; Co.</span>
            </div>
            <span className={`hs-status${paid ? ' is-paid' : ''}`}>
              {paid ? (
                <>
                  <FiCheck /> Paid
                </>
              ) : (
                'Pending'
              )}
            </span>
          </div>

          <ul className="hs-rows">
            {ROWS.map((r, i) => (
              <li key={r.name} className={i < visibleRows ? 'on' : ''}>
                <div>
                  <b>{r.name}</b>
                  <small>{r.meta}</small>
                </div>
                <span>{inr(r.amount)}</span>
              </li>
            ))}
          </ul>

          <div className={`hs-tax${showTotals ? ' on' : ''}`}>
            <div>
              <span>CGST</span>
              <span>{inr(half)}</span>
            </div>
            <div>
              <span>SGST</span>
              <span>{inr(half)}</span>
            </div>
          </div>

          <div className="hs-total">
            <span>Total</span>
            <strong>{inr(total)}</strong>
          </div>
        </div>
      </div>

      {/* PDF shared */}
      <div className="hs-layer hs-right-top" style={{ ['--z' as string]: '1.6' }}>
        <div className={`hs-card hs-pdf${shared ? ' on' : ''}`}>
          <span className="hs-pdf-icon">PDF</span>
          <div>
            <strong>INV-0042.pdf</strong>
            <span>{shared ? 'Shared with customer' : 'Generating…'}</span>
            <i className="hs-bar">
              <i />
            </i>
          </div>
          <span className="hs-share">{shared ? <FiCheck /> : <FiShare2 />}</span>
        </div>
      </div>

      {/* GST calculated */}
      <div className="hs-layer hs-right-mid" style={{ ['--z' as string]: '0.9' }}>
        <div className="hs-card hs-gst">
          <span className="hs-gst-rate">18%</span>
          <div>
            <strong>CGST + SGST</strong>
            <span>split automatically</span>
          </div>
        </div>
      </div>

      {/* App lock */}
      <div className="hs-layer hs-left-bottom" style={{ ['--z' as string]: '2' }}>
        <div className="hs-card hs-lock">
          <span className="hs-chip-icon dark">
            <MdFingerprint />
          </span>
          <span>Unlocked with fingerprint</span>
        </div>
      </div>
    </div>
  );
}
