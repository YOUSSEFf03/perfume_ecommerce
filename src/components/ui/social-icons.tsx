export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 22v-8h2.7l.4-3.2H14V8.7c0-.93.26-1.56 1.6-1.56H17V4.34C16.68 4.3 15.6 4.2 14.36 4.2c-2.6 0-4.36 1.58-4.36 4.5v2.1H7.3v3.2H10V22h4Z" />
    </svg>
  );
}

export function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.14-1.4v9.83a5.6 5.6 0 1 1-5.6-5.6c.2 0 .38.02.57.04v2.7a2.9 2.9 0 1 0 2.03 2.77V2h2.7a4.28 4.28 0 0 0 3.44 4.2v2.7a6.9 6.9 0 0 1-3.44-.94v.06Z" />
    </svg>
  );
}
