export function DoorIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="8" y="4" width="32" height="40" rx="1" />
      <line x1="24" y1="4" x2="24" y2="44" />
      <rect x="10" y="8" width="12" height="14" rx="0.5" />
      <rect x="26" y="8" width="12" height="14" rx="0.5" />
      <rect x="10" y="26" width="12" height="14" rx="0.5" />
      <rect x="26" y="26" width="12" height="14" rx="0.5" />
    </svg>
  );
}

export function WrenchIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M32 8a8 8 0 00-11.3 11.3l-12 12a4 4 0 005.6 5.6l12-12A8 8 0 0032 8z" />
      <circle cx="22" cy="26" r="1" fill="currentColor" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M24 4L6 12v12c0 11 8 18 18 22 10-4 18-11 18-22V12L24 4z" />
      <path d="M16 24l5 5 10-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GoldCheckmark({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="30" stroke="#B8965A" strokeWidth={2} />
      <path d="M20 32l8 8 16-16" stroke="#B8965A" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
