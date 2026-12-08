'use client';

import { useEffect, useState } from 'react';
import { FEATURES } from './content';
import FeatureVisual from './FeatureVisual';

const PRIMARY = [
  'GST worked out for you',
  'Invoices in a few taps',
  'PDFs ready to send',
  'Business reports',
];

const ROTATE_MS = 6000;

export default function FeaturesSection() {
  const primary = PRIMARY.map((t) => FEATURES.find((f) => f.title === t)!).filter(Boolean);
  const secondary = FEATURES.filter((f) => !PRIMARY.includes(f.title));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % primary.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, paused, primary.length]);

  const current = primary[active];

  return (
    <section className="sec fx" id="features">
      <div className="sec-inner">
        <div className="fx-head reveal">
          <div>
            <span className="fx-kicker">Features</span>
            <h2>Everything a growing business needs to bill</h2>
          </div>
          <p>From your first customer to your monthly GST report, it all lives in one app.</p>
        </div>

        <div
          className="fx-main reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ul className="fx-list" role="tablist" aria-label="Main features">
            {primary.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <button
                  type="button"
                  role="tab"
                  id={`fx-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="fx-preview"
                  className={`fx-item${i === active ? ' on' : ''}${paused ? ' paused' : ''}`}
                  onClick={() => setActive(i)}
                  style={{ ['--rotate' as string]: `${ROTATE_MS}ms` }}
                >
                  <span className="fx-item-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="fx-item-body">
                    <strong>{title}</strong>
                    <span className="fx-item-text">
                      <span>{text}</span>
                    </span>
                  </span>
                  <span className="fx-progress" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <div className="fx-preview" id="fx-preview" role="tabpanel" aria-labelledby={`fx-tab-${active}`}>
            <div className="fx-window" key={current.title}>
              <div className="fx-window-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{current.title}</span>
              </div>
              <div className="fx-window-body">
                {current.title === 'Invoices in a few taps' ? (
                  <div className="fx-phone-shot">
                    <div className="fx-phone">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/assets/app_dashboard_mockup.png"
                        alt="CRUX home screen with Create New Invoice, overview and quick actions"
                      />
                    </div>
                    <FeatureVisual title={current.title} />
                  </div>
                ) : (
                  <FeatureVisual title={current.title} />
                )}
              </div>
            </div>
          </div>
        </div>

        <ul className="fx-more">
          {secondary.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal" style={{ ['--d' as string]: `${i * 0.06}s` }}>
              <span className="fx-more-icon" aria-hidden="true">
                <Icon />
              </span>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
