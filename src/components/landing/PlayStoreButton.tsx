type Props = { href?: string; className?: string };

/** Google Play logo in its four brand colours. */
function PlayLogo() {
  return (
    <svg className="play-logo" viewBox="0 0 26 28" aria-hidden="true">
      <path d="M3.2 1.6 15.6 14 3.2 26.4c-.5-.3-.8-.9-.8-1.6V3.2c0-.7.3-1.3.8-1.6Z" fill="#4285F4" />
      <path d="M3.2 1.6c.5-.3 1.2-.3 1.8 0l14.6 8.4-4 4L3.2 1.6Z" fill="#34A853" />
      <path d="M3.2 26.4 15.6 14l4 4L5 26.4c-.6.3-1.3.3-1.8 0Z" fill="#EA4335" />
      <path d="m19.6 10 3.9 2.3c1.3.7 1.3 2.6 0 3.4L19.6 18l-4-4 4-4Z" fill="#FBBC04" />
    </svg>
  );
}

/** Store badge. Without a Play Store URL it shows a small "Coming soon" tag and links to #download. */
export default function PlayStoreButton({ href, className = '' }: Props) {
  const live = Boolean(href);
  return (
    <a
      className={`play-btn ${className}`.trim()}
      href={href || '#download'}
      {...(live ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={live ? 'Get CRUX on Google Play' : 'CRUX is coming soon on Google Play'}
    >
      <PlayLogo />
      <span className="play-text">
        <small>GET IT ON</small>
        <strong>Google Play</strong>
      </span>
    </a>
  );
}
