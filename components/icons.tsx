type IconProps = {
  className?: string;
};

const base = "shrink-0";

export function CatMarkIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <path d="M5.5 9.2a6.8 6.8 0 0 1 13 0v6.8a4.2 4.2 0 0 1-4.2 4.2c-1.2 0-1.5-.5-2.3-.5s-1.1.5-2.3.5A4.2 4.2 0 0 1 5.5 16V9.2Z" />
      <path d="M6 7 4.2 2.6a.4.4 0 0 1 .6-.4L9.4 4.5 6 7ZM18 7l1.8-4.4a.4.4 0 0 0-.6-.4L14.6 4.5 18 7Z" />
      <circle cx="9.7" cy="12" r="1.05" fill="var(--color-surface, #fffefc)" />
      <circle cx="14.3" cy="12" r="1.05" fill="var(--color-surface, #fffefc)" />
    </svg>
  );
}

export function CatIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <path d="M5.5 11a6.5 6.5 0 0 1 13 0v5.5a3.5 3.5 0 0 1-3.5 3.5h-1" />
      <path d="M5.5 11v5.5A3.5 3.5 0 0 0 9 20" />
      <path d="M6 8.5 4.5 4.5l4 2M18 8.5l1.5-4-4 2" />
      <path d="M10.5 13h.01M13.5 13h.01" />
    </svg>
  );
}

export function PawIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <circle cx="7.5" cy="8" r="2" />
      <circle cx="12" cy="6.5" r="2.2" />
      <circle cx="16.5" cy="8" r="2" />
      <path d="M12 11c2.8 0 5.5 2.2 5.5 4.6 0 1.9-1.6 3.4-3.4 3.4-1 0-1.5-.4-2.1-.4s-1.1.4-2.1.4c-1.8 0-3.4-1.5-3.4-3.4C6.5 13.2 9.2 11 12 11Z" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-4 w-4"}`}
    >
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-5 w-5"}`}
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-3.5 w-3.5"}`}
    >
      <path d="M6 3h5a2 2 0 0 1 2 2v5" />
      <path d="M13 3 7.5 8.5" />
      <path d="M10.5 13H5a2 2 0 0 1-2-2V5.5" />
    </svg>
  );
}

export function VerifiedBadgeIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-3.5 w-3.5"}`}
    >
      <path d="M12 2.5 14 5h3.5l.5 3.5 2.5 2-1.5 3 1 3.5-3.5 1L14 21l-2-2-2 2-2.5-1.5L4 17l1-3.5-1.5-3 2.5-2L6.5 5H10l2-2.5Z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}

export function PawTrailIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 24"
      fill="none"
      className={`${base} ${className ?? "h-4 w-24"}`}
    >
      <g fill="currentColor" opacity="0.5">
        <ellipse cx="8" cy="14" rx="4.2" ry="3.6" />
        <circle cx="3.5" cy="8" r="1.8" />
        <circle cx="7.5" cy="5.5" r="1.8" />
        <circle cx="11.5" cy="6.5" r="1.8" />
        <ellipse cx="28" cy="10" rx="4.2" ry="3.6" />
        <circle cx="23.5" cy="4" r="1.8" />
        <circle cx="27.5" cy="1.5" r="1.8" />
        <circle cx="31.5" cy="2.5" r="1.8" />
        <ellipse cx="48" cy="16" rx="4.2" ry="3.6" />
        <circle cx="43.5" cy="10" r="1.8" />
        <circle cx="47.5" cy="7.5" r="1.8" />
        <circle cx="51.5" cy="8.5" r="1.8" />
        <ellipse cx="68" cy="12" rx="4.2" ry="3.6" />
        <circle cx="63.5" cy="6" r="1.8" />
        <circle cx="67.5" cy="3.5" r="1.8" />
        <circle cx="71.5" cy="4.5" r="1.8" />
        <ellipse cx="88" cy="18" rx="4.2" ry="3.6" />
        <circle cx="83.5" cy="12" r="1.8" />
        <circle cx="87.5" cy="9.5" r="1.8" />
        <circle cx="91.5" cy="10.5" r="1.8" />
        <ellipse cx="108" cy="14" rx="4.2" ry="3.6" />
        <circle cx="103.5" cy="8" r="1.8" />
        <circle cx="107.5" cy="5.5" r="1.8" />
        <circle cx="111.5" cy="6.5" r="1.8" />
      </g>
    </svg>
  );
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className ?? "h-4 w-4"}`}
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function ZoomInIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      className={`${base} ${className ?? "h-4 w-4"}`}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M11 8v6M8 11h6" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function ZoomOutIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      className={`${base} ${className ?? "h-4 w-4"}`}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M8 11h6" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}
