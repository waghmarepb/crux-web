export function initSmoothAnchors(root: HTMLElement): () => void {
  const links = root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  const cleanups: Array<() => void> = [];

  links.forEach((link) => {
    const onClick = (e: MouseEvent) => {
      const raw = link.getAttribute('href');
      if (!raw || raw === '#') return;

      const target = document.querySelector(raw);
      if (!target) return;

      e.preventDefault();

      if (raw === '#hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    link.addEventListener('click', onClick);
    cleanups.push(() => link.removeEventListener('click', onClick));
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}