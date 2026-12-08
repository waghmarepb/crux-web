'use client';

import { Fragment, useEffect, useRef } from 'react';
import { FiCheck, FiChevronDown, FiRefreshCw } from 'react-icons/fi';
import { MdFingerprint } from 'react-icons/md';
import '../app/crux-landing.css';
import { initPortHero } from '../lib/portHeroRuntime';
import { initSmoothAnchors } from '../lib/smoothAnchors';
import SiteNav from './SiteNav';
import FeaturesSection from './landing/FeaturesSection';
import InvoiceMock from './landing/InvoiceMock';
import PlayStoreButton from './landing/PlayStoreButton';
import ReportsTabs from './landing/ReportsTabs';
import {
  APP_DOWNLOAD_URL,
  APP_TAGLINE,
  FAQS,
  HERO_HIGHLIGHTS,
  WEB_APP_URL,
  INVOICE_POINTS,
  FOOTER_NAV,
  NAV_LINKS,
  SECURITY,
  STATEMENT_TEXT,
  STEPS,
} from './landing/content';

/**
 * Renders text pre-split into per-character spans so React owns every node.
 * The scroll runtime only styles these spans; it never rewrites the DOM
 * (rewriting caused "removeChild … not a child of this node" on re-render/HMR).
 */
function SplitText({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line
            .split(/\s+/)
            .filter(Boolean)
            .map((word, wi) => (
              <Fragment key={wi}>
                {wi > 0 && ' '}
                <span style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
                  {[...word].map((c, ci) => (
                    <span key={ci} className="ch" data-hl="0">
                      {c}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
        </Fragment>
      ))}
    </>
  );
}


function ArrowDot() {
  return (
    <span className="dot" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none">
        <path
          d="M4.5 2.5 8 6l-3.5 3.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function CruxLanding() {
  const siteRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const stmtRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const nav = navRef.current;
    const stmt = stmtRef.current;
    const site = siteRef.current;
    if (!canvas || !nav || !stmt || !site) return;

    site.classList.add('ready');
    document.body.classList.add('ready');

    document.body.style.paddingTop = '0';
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
    document.body.classList.add('crux-landing');

    const cleanupHero = initPortHero({
      canvas,
      nav,
      stmt,
      onReady: () => {
        site.classList.add('ready');
        document.body.classList.add('ready');
      },
    });

    const cleanupAnchors = initSmoothAnchors(site);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    site.querySelectorAll<HTMLElement>('.reveal').forEach((el) => io.observe(el));

    return () => {
      cleanupHero();
      cleanupAnchors();
      io.disconnect();
      document.body.classList.remove('crux-landing', 'ready');
    };
  }, []);

  return (
    <div className="crux-site" ref={siteRef}>
      <div className="atmo" aria-hidden="true">
        <canvas ref={canvasRef} id="bg" width={96} height={60} />
      </div>

      <SiteNav ref={navRef} links={NAV_LINKS} />

      <main className="port-main" id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero hero-v2" id="hero">
          <div className="hero-copy">
            <span className="eyebrow fade-up" style={{ ['--d' as string]: '0.1s' }}>
              <span className="eyebrow-dot" aria-hidden="true" />
              {APP_TAGLINE}
              <span className="eyebrow-sep" aria-hidden="true" />
              <span className="eyebrow-muted">GST billing app for India</span>
            </span>

            <h1 className="hero-title">
              <span className="w" style={{ ['--i' as string]: 0 }}>GST</span>{' '}
              <span className="w" style={{ ['--i' as string]: 1 }}>invoices,</span>
              <br />
              <span className="w" style={{ ['--i' as string]: 2 }}>made</span>{' '}
              <span className="w" style={{ ['--i' as string]: 3 }}>in</span>{' '}
              <span className="w hl" style={{ ['--i' as string]: 4 }}>
                seconds
                <svg className="hl-swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 17C70 6 170 3 296 12" />
                </svg>
              </span>
            </h1>

            <p className="lede fade-up" style={{ ['--d' as string]: '0.55s' }}>
              Create GST invoices on your phone, share them as PDFs with your signature, and always
              know who has paid and who hasn&apos;t.
            </p>

            <div className="hero-cta fade-up" style={{ ['--d' as string]: '0.7s' }}>
              <a className="btn lg hero-signin" href={WEB_APP_URL}>
                Sign in
                <ArrowDot />
              </a>
              <PlayStoreButton href={APP_DOWNLOAD_URL} />
            </div>

            <p className="hero-note fade-up" style={{ ['--d' as string]: '0.8s' }}>
              {!APP_DOWNLOAD_URL && (
                <>
                  <span className="hero-note-dot" aria-hidden="true" />
                  Launching soon on Android
                  <span className="hero-note-sep" aria-hidden="true">·</span>
                </>
              )}
              GST-ready for B2B &amp; B2C
              <span className="hero-note-sep" aria-hidden="true">·</span>
              Made in Pune, India
            </p>
          </div>

          <ul className="hero-highlights fade-up" style={{ ['--d' as string]: '0.9s' }}>
            {HERO_HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="hh-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="hh-text">
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Statement (scroll reveal) ---------- */}
        <section className="statement" id="statement">
          <div className="pin">
            <p className="rv" id="stmt" ref={stmtRef} aria-label={STATEMENT_TEXT}>
              <SplitText lines={[STATEMENT_TEXT]} />
            </p>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <FeaturesSection />

        {/* ---------- Invoice showcase ---------- */}
        <section className="sec sec-tint" id="invoice">
          <div className="sec-inner showcase">
            <div className="showcase-copy reveal">
              <span className="kicker">Invoices</span>
              <h2>An invoice your customers take seriously</h2>
              <p className="showcase-lede">
                Every CRUX invoice carries the details a proper GST bill needs, laid out cleanly and
                ready to print or share as a PDF.
              </p>
              <ul className="check-list">
                {INVOICE_POINTS.map((p) => (
                  <li key={p.title}>
                    <span className="check" aria-hidden="true">
                      <FiCheck />
                    </span>
                    <div>
                      <strong>{p.title}</strong>
                      <span>{p.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="showcase-visual reveal" style={{ ['--d' as string]: '0.1s' }}>
              <InvoiceMock />
              <span className="sample-note">Sample invoice</span>
            </div>
          </div>
        </section>

        {/* ---------- Reports ---------- */}
        <section className="sec" id="reports">
          <div className="sec-inner">
            <div className="sec-head reveal">
              <span className="kicker">Reports</span>
              <h2>Your numbers, without a spreadsheet</h2>
              <p>Three reports built into the app. Tap through them below.</p>
            </div>
            <div className="reveal">
              <ReportsTabs />
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section className="sec sec-tint" id="how">
          <div className="sec-inner">
            <div className="sec-head reveal">
              <span className="kicker">How it works</span>
              <h2>From setup to sent in four steps</h2>
            </div>
            <ol className="steps">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="step reveal"
                  style={{ ['--d' as string]: `${i * 0.08}s` }}
                >
                  <span className="step-num">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Security & backup ---------- */}
        <section className="sec sec-dark" id="security">
          <div className="sec-inner">
            <div className="sec-head reveal">
              <span className="kicker">Security &amp; backup</span>
              <h2>Your business data stays yours</h2>
              <p>Lock the app, keep backups, and move to a new phone without losing a single invoice.</p>
            </div>
            <div className="sec-cards">
              <article className="dark-card reveal">
                <span className="dark-icon" aria-hidden="true">
                  <MdFingerprint />
                </span>
                <h3>{SECURITY.lock.title}</h3>
                <p>{SECURITY.lock.text}</p>
                <ul>
                  {SECURITY.lock.points.map((p) => (
                    <li key={p}>
                      <FiCheck aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="dark-card reveal" style={{ ['--d' as string]: '0.08s' }}>
                <span className="dark-icon" aria-hidden="true">
                  <FiRefreshCw />
                </span>
                <h3>{SECURITY.backup.title}</h3>
                <p>{SECURITY.backup.text}</p>
                <ul>
                  {SECURITY.backup.points.map((p) => (
                    <li key={p}>
                      <FiCheck aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <div className="included reveal">
              <span>Every backup includes</span>
              <ul>
                {SECURITY.included.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="sec" id="faq">
          <div className="sec-inner faq-wrap">
            <div className="sec-head reveal">
              <span className="kicker">FAQ</span>
              <h2>Questions, answered</h2>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((f) => (
                <details key={f.q} className="faq">
                  <summary>
                    {f.q}
                    <FiChevronDown aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer" id="download">
        <div className="sec-inner footer-shell">
          <div className="site-footer-grid">
            <div className="footer-about">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo-wordmark.png" alt="CRUX Invoice" className="footer-logo" width={168} height={44} />
              <p className="footer-tagline">{APP_TAGLINE}</p>
              <p className="footer-lede">
                GST invoices, PDFs, and reports for shops and small businesses in India.
              </p>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">Product</span>
              <ul className="foot-links">
                {FOOTER_NAV.product.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">Learn</span>
              <ul className="foot-links">
                {FOOTER_NAV.learn.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col footer-col-app">
              <span className="footer-col-title">CRUX web</span>
              <ul className="foot-links">
                <li>
                  <a className="foot-link-cta" href={WEB_APP_URL}>
                    Sign in to dashboard
                  </a>
                </li>
              </ul>
              <p className="footer-app-note">
                Use the same account as the Android app when sync is enabled.
              </p>
            </div>
          </div>

          <div className="footer-bar">
            <p>&copy; {new Date().getFullYear()} CRUX Invoice</p>
            <p className="footer-made">Made in Pune, India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
