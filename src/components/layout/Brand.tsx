export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="brand">
    <span className="brand-mark" aria-hidden="true">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
        <path d="M11 20V10C11 5.5 14 3 20 3v7c0 4.5-3 7-7 7" fill="currentColor" />
        <path d="M9 21H4v-6c0-4 1.5-6 5-7v13Z" fill="currentColor" opacity=".65" />
      </svg>
    </span>
    <div><p className="brand-name">Portfolio CMS</p>{!compact && <p className="brand-domain">herlanmustopa.com</p>}</div>
  </div>
}
