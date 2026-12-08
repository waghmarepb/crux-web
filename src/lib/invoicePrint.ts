export function invoicePrintTitle(invoiceNumber: string, billToName: string) {
  const customer = billToName.trim() || 'Customer';
  return `${invoiceNumber} — ${customer}`;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function safeFileTitle(invoiceNumber: string, billToName: string) {
  const raw = invoicePrintTitle(invoiceNumber, billToName);
  return raw.replace(/[<>/\\:*?"|]/g, '').trim();
}

/** Print only the invoice — PDF title / default filename use invoice no. + bill-to name. */
export function printInvoiceElement(
  root: HTMLElement,
  invoiceNumber: string,
  billToName: string,
) {
  const title = safeFileTitle(invoiceNumber, billToName);
  const prevMainTitle = document.title;
  document.title = title;

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(iframe);

  const win = iframe.contentWindow;
  const doc = iframe.contentDocument;
  if (!win || !doc) {
    document.title = prevMainTitle;
    iframe.remove();
    window.print();
    return;
  }

  const safeTitle = escapeHtml(title);

  doc.open();
  doc.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${safeTitle}</title>
<meta name="author" content="${escapeHtml(invoiceNumber)}" />
<meta name="subject" content="${escapeHtml(invoicePrintTitle(invoiceNumber, billToName))}" />
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; }
  body { display: flex; justify-content: center; }
  ${INVOICE_PRINT_CSS}
</style>
</head>
<body>${root.outerHTML}</body>
</html>`);
  doc.close();

  const restoreTitle = () => {
    document.title = prevMainTitle;
  };

  const cleanup = () => {
    restoreTitle();
    window.setTimeout(() => iframe.remove(), 800);
  };

  win.onafterprint = cleanup;

  let printed = false;
  const runPrint = () => {
    if (printed) return;
    printed = true;
    win.focus();
    win.print();
  };

  const usesClassicBg = root.classList.contains('inv-doc-tpl-classic');
  if (!usesClassicBg) {
    window.setTimeout(runPrint, 80);
    return;
  }

  const fallback = window.setTimeout(runPrint, 2000);
  const bg = new Image();
  bg.onload = () => {
    window.clearTimeout(fallback);
    runPrint();
  };
  bg.onerror = () => {
    window.clearTimeout(fallback);
    runPrint();
  };
  bg.src = `${window.location.origin}/assets/inv-bg.png`;
}

const INVOICE_PRINT_CSS = `
.inv-doc {
  position: relative;
  width: 210mm;
  min-height: 297mm;
  max-height: 297mm;
  margin: 0;
  background: #fff;
  overflow: hidden;
  page-break-after: avoid;
  page-break-inside: avoid;
}
.inv-doc-bg {
  position: absolute;
  inset: 0;
  background-image: url('/assets/inv-bg.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.inv-doc-tpl-white .inv-doc-bg,
.inv-doc-tpl-sky .inv-doc-bg,
.inv-doc-tpl-mint .inv-doc-bg,
.inv-doc-tpl-blush .inv-doc-bg {
  display: none;
}
.inv-doc-tpl-white { background: #fff; box-shadow: none; }
.inv-doc-tpl-sky {
  background: linear-gradient(165deg, #e8f3ff 0%, #fff 48%);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.inv-doc-tpl-mint {
  background: linear-gradient(165deg, #d1fae5 0%, #fff 48%);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.inv-doc-tpl-blush {
  background: linear-gradient(165deg, #ffe4e6 0%, #fff 48%);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.inv-doc-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 297mm;
  max-height: 297mm;
  padding: 6mm 5mm 8mm;
  font-size: 9pt;
  line-height: 1.45;
  color: #111;
}
.inv-doc-content { flex: 0 1 auto; min-height: 0; }
.inv-doc-business {
  margin: 0;
  padding: 2mm 3mm;
  font-size: 17pt;
  font-weight: 800;
  text-shadow: 2px 2px 0 #fff;
}
.inv-doc-meta { padding: 0 3mm; }
.inv-doc-meta p { margin: 0.15rem 0; font-size: 10pt; }
.inv-doc-parties {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3mm;
  padding: 4mm 3mm 0;
}
.inv-doc-parties p { margin: 0.12rem 0; }
.inv-doc-label { font-weight: 800; font-size: 8pt; margin-bottom: 1mm !important; }
.inv-doc-customer-name { font-weight: 700; font-size: 10pt !important; }
.inv-doc-items-title { margin: 4mm 2mm 1mm; font-size: 11pt; font-weight: 800; }
.inv-doc-table-wrap { padding: 0 2mm; }
.inv-doc-table { width: 100%; border-collapse: collapse; font-size: 8pt; table-layout: fixed; }
.inv-doc-table th, .inv-doc-table td { border: 1px solid #111; padding: 1mm 1.2mm; vertical-align: top; }
.inv-doc-table thead tr { background: #e5e7eb; }
.inv-doc-table th { font-weight: 800; text-align: left; }
.inv-doc-table td.num, .inv-doc-table th:last-child { text-align: right; }
.inv-doc-totals { display: flex; justify-content: flex-end; padding: 2mm 3mm 0; }
.inv-doc-totals table { width: 52mm; border-collapse: collapse; font-size: 9pt; }
.inv-doc-totals td { padding: 0.3mm 0; }
.inv-doc-totals td:last-child { text-align: right; }
.inv-doc-total-row td { border-top: 1px solid #111; padding-top: 1mm; font-weight: 800; }
.inv-doc-block { padding: 2mm 3mm 0; }
.inv-doc-block-title { margin: 0 0 1mm; font-weight: 700; font-size: 9pt; }
.inv-doc-block-text, .inv-doc-muted { margin: 0.2mm 0; font-size: 8pt; }
.inv-doc-terms { margin: 0; padding-left: 4mm; font-size: 8pt; }
.inv-doc-footer {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 2mm 3mm 0;
  flex-shrink: 0;
}
.inv-doc-sign {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.inv-doc-sign-box {
  width: 26mm;
  height: 13mm;
  display: grid;
  place-items: center;
  border: 1px solid #d1d5db;
  border-radius: 1mm;
  font-size: 7pt;
  color: #9ca3af;
}
.inv-doc-sign-img {
  width: 26mm;
  height: 13mm;
  object-fit: contain;
  display: block;
}
.inv-doc-sign p {
  margin: 1mm 0 0;
  width: 26mm;
  text-align: center;
  font-size: 7pt;
  border-top: 1px solid #111;
  padding-top: 0.5mm;
}
`;