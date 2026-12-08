/** Port of halden-port-hero.html scroll/canvas runtime */

export type PortHeroElements = {
  canvas: HTMLCanvasElement;
  nav: HTMLElement;
  stmt: HTMLElement;
  onReady: () => void;
};

type ChSpan = HTMLSpanElement & { _t?: number };

function mix(a: number[], b: number[], t: number) {
  return a.map((v, i) => v + (b[i] - v) * t);
}

function hex(h: string): number[] {
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function splitChars(el: HTMLElement): ChSpan[] {
  // Prefer spans already rendered by React (see SplitText) — never mutate React-owned DOM.
  const existing = el.querySelectorAll<ChSpan>('.ch');
  if (existing.length) return [...existing];

  const chars: ChSpan[] = [];

  function walk(node: Node, parent: HTMLElement) {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent?.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const w = document.createElement('span');
          w.style.whiteSpace = 'nowrap';
          w.style.display = 'inline-block';
          [...tok].forEach((c) => {
            const s = document.createElement('span') as ChSpan;
            s.className = 'ch';
            s.textContent = c;
            s.dataset.hl = parent.classList?.contains('hl') ? '1' : '0';
            w.appendChild(s);
            chars.push(s);
          });
          frag.appendChild(w);
        });
        n.parentNode?.replaceChild(frag, n);
      } else if (n.nodeType === 1 && (n as HTMLElement).tagName !== 'BR') {
        walk(n, n as HTMLElement);
      }
    });
  }

  walk(el, el);
  return chars;
}

function paint(
  chars: ChSpan[],
  p: number,
  spread: number,
  final: number[],
  accent: number[],
  ghost: number[],
  ghostAlpha = 0,
) {
  const n = chars.length;
  const soft = ghostAlpha > 0;
  for (let i = 0; i < n; i++) {
    const t = Math.min(1, Math.max(0, (p * (1 + spread) - i / n) / spread));
    const s = chars[i];
    if (t === s._t) continue;
    s._t = t;

    let c: number[];
    let a: number;
    let b: number;

    if (t <= 0) {
      a = ghostAlpha;
      c = ghost;
      b = soft ? 0 : 8;
    } else if (t < 0.35) {
      const k = t / 0.35;
      a = ghostAlpha + (1 - ghostAlpha) * k;
      c = ghost;
      b = soft ? 0 : 8 * (1 - k) + 1.5;
    } else if (t < 0.7) {
      const k = (t - 0.35) / 0.35;
      a = 1;
      c = mix(ghost, accent, k);
      b = soft ? 0 : 1.5 * (1 - k);
    } else {
      const k = (t - 0.7) / 0.3;
      a = 1;
      c = mix(accent, s.dataset.hl === '1' ? hex('#ff6b35') : final, k);
      b = 0;
    }

    s.style.color = `rgba(${c.map(Math.round).join(',')},${a})`;
    s.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : 'none';
  }
}

const Q = [0, 0.03, 0.08, 0.18, 0.4, 0.66, 0.87, 1.15, 1.43, 1.8];
const TIP = [0.3, 0.45, 0.65, 0.8, 0.95, 1.05, 1.05, 1.1, 1.3, 2.4];
const HALF = [0.34, 0.38, 0.38, 0.38, 0.38, 0.46, 0.66, 0.9, 1.6, 3];
const SOFT = [0.22, 0.26, 0.22, 0.22, 0.19, 0.16, 0.13, 0.1, 0.1, 0.1];

function table(arr: number[], q: number) {
  if (q <= Q[0]) return arr[0];
  for (let i = 1; i < Q.length; i++) {
    if (q <= Q[i]) {
      const k = (q - Q[i - 1]) / (Q[i] - Q[i - 1]);
      return arr[i - 1] + (arr[i] - arr[i - 1]) * k;
    }
  }
  return arr[arr.length - 1];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export function initPortHero(els: PortHeroElements): () => void {
  const { canvas, nav, stmt, onReady } = els;

  // CRUX brand: warm ink + Flutter Colors.deepOrange
  const INK = hex('#1c1917');
  const ACC = hex('#ff5722');

  const stChars = splitChars(stmt);

  const ST_GHOST = hex('#a8988f');
  const ST_GHOST_A = 0.28;
  const statementEl = stmt.closest('.statement') as HTMLElement | null;
  paint(stChars, 0, 0.28, INK, ACC, ST_GHOST, ST_GHOST_A);

  const cv = canvas;
  const ctx2d = cv.getContext('2d');
  if (!ctx2d) return () => {};
  const drawCtx = ctx2d;

  const W = cv.width;
  const H = cv.height;
  const img = drawCtx.createImageData(W, H);
  const CORE = hex('#ffdcc9');
  const RIM = hex('#fff0e7');
  const OUT = [255, 255, 255];

  const N = 48;
  const CX = new Float32Array(N);
  const CY = new Float32Array(N);

  const cur = { tip: -0.3, half: 0.3, soft: 0.1 };
  const tgt = { tip: -0.3, half: 0.3, soft: 0.1 };
  let intro = 0;

  function drawBg(t: number) {
    const asp = window.innerWidth / window.innerHeight;
    const E = 0.72;
    const RND = 0.25;
    const tip = cur.tip + Math.sin(t * 0.00033 + 1.3) * 0.02;
    const tipD = Math.max(0.05, tip);
    const half = (cur.half + Math.sin(t * 0.0005) * 0.015) * asp;
    const soft = cur.soft;

    for (let j = 0; j < N; j++) {
      const yy = -0.3 + (tip + 0.3) * (j / (N - 1));
      CY[j] = yy;
      CX[j] = half * Math.pow(Math.max(0, 1 - yy / tipD), E);
    }

    const d = img.data;
    let i = 0;
    for (let y = 0; y < H; y++) {
      const py = (y + 0.5) / H;
      const wy = py < tip ? half * Math.pow(1 - py / tipD, E) : 0;
      for (let x = 0; x < W; x++) {
        const px = Math.abs((x + 0.5) / W - 0.5) * asp;
        let m = 1e9;
        for (let j = 0; j < N - 1; j++) {
          const ax = CX[j];
          const ay = CY[j];
          const bx = CX[j + 1] - ax;
          const by = CY[j + 1] - ay;
          const l = bx * bx + by * by;
          const k = l > 0 ? Math.min(1, Math.max(0, ((px - ax) * bx + (py - ay) * by) / l)) : 0;
          const dx = px - ax - k * bx;
          const dy = py - ay - k * by;
          const dd = dx * dx + dy * dy;
          if (dd < m) m = dd;
        }
        const sd = (py < tip && px < wy ? -Math.sqrt(m) : Math.sqrt(m)) - RND;
        const g = 1 - sm((sd + soft) / (2 * soft));
        const c =
          g < 0.38
            ? mix(OUT, RIM, sm(g / 0.38))
            : mix(RIM, CORE, sm((g - 0.38) / 0.62));
        d[i++] = c[0];
        d[i++] = c[1];
        d[i++] = c[2];
        d[i++] = 255;
      }
    }
    drawCtx.putImageData(img, 0, 0);
  }

  let loopRaf = 0;
  function loop(t: number) {
    for (const k of Object.keys(cur) as (keyof typeof cur)[]) {
      cur[k] += (tgt[k] - cur[k]) * 0.12;
    }
    drawBg(t);
    loopRaf = requestAnimationFrame(loop);
  }

  function onScroll() {
    const vh = window.innerHeight;
    const q = window.scrollY / vh;
    tgt.tip = lerp(-0.3, table(TIP, q), intro);
    tgt.half = lerp(0.3, table(HALF, q), intro);
    tgt.soft = lerp(0.1, table(SOFT, q), intro);
    if (intro < 1) {
      cur.tip = tgt.tip;
      cur.half = tgt.half;
      cur.soft = tgt.soft;
    }

    // Statement reveal: driven by the statement section's own position, not absolute scroll
    let p = 0;
    if (statementEl) {
      const r = statementEl.getBoundingClientRect();
      const pinned = Math.max(1, r.height - vh);
      p = Math.min(1, Math.max(0, (0.55 * vh - r.top) / (0.55 * vh + 0.85 * pinned)));
    }
    paint(stChars, p, 0.16, INK, ACC, ST_GHOST, ST_GHOST_A);
    nav.classList.toggle('on', p > 0.4);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  let t0: number | null = null;
  let introRaf = 0;

  function introStep(ts: number) {
    if (t0 === null) t0 = ts;
    intro = sm(Math.min(1, Math.max(0, ((ts - t0) / 1000 - 0.25) / 1.05)));
    onScroll();
    if (intro < 1) {
      introRaf = requestAnimationFrame(introStep);
    }
  }

  onScroll();
  tgt.tip = table(TIP, 0);
  tgt.half = table(HALF, 0);
  tgt.soft = table(SOFT, 0);

  requestAnimationFrame(() => {
    onReady();
    drawBg(performance.now());
    introRaf = requestAnimationFrame(introStep);
    loopRaf = requestAnimationFrame(loop);
  });

  return () => {
    cancelAnimationFrame(loopRaf);
    cancelAnimationFrame(introRaf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}