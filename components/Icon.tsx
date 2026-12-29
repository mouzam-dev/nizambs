import type { ReactNode } from 'react';
import type { IconKey } from '@/lib/icons';

const paths: Record<IconKey, ReactNode> = {
  /* ---------------- Service families ---------------- */
  support: (
    <>
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
      <rect x="2.6" y="13.4" width="4" height="6" rx="1.6" />
      <rect x="17.4" y="13.4" width="4" height="6" rx="1.6" />
      <path d="M19.5 19.4v.6a2.4 2.4 0 0 1-2.4 2.4H13" />
    </>
  ),
  cloud: (
    <>
      <path d="M6.8 18.5A4.3 4.3 0 0 1 6.4 10a5.9 5.9 0 0 1 11.3-1.4A4.4 4.4 0 0 1 17.5 18.5Z" />
      <path d="M9.5 14.2h5" />
    </>
  ),
  code: (
    <>
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="M13.5 4 10.5 20" />
    </>
  ),
  ai: (
    <>
      <path d="M9.5 3.4A2.9 2.9 0 0 1 12 6a2.9 2.9 0 0 1 2.5-2.6 3 3 0 0 1 3 4.1 3 3 0 0 1 .6 5.5 3.3 3.3 0 0 1-2.6 4.7A3 3 0 0 1 12 21a3 3 0 0 1-3.5-3.3 3.3 3.3 0 0 1-2.6-4.7 3 3 0 0 1 .6-5.5 3 3 0 0 1 3-4.1Z" />
      <path d="M12 6v15" />
    </>
  ),
  network: (
    <>
      <rect x="9.4" y="2.6" width="5.2" height="5.2" rx="1.4" />
      <rect x="2.6" y="16.2" width="5.2" height="5.2" rx="1.4" />
      <rect x="16.2" y="16.2" width="5.2" height="5.2" rx="1.4" />
      <path d="M12 7.8v4.4M5.2 16.2v-2a2 2 0 0 1 2-2h9.6a2 2 0 0 1 2 2v2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.6 4.5 5.7v6c0 4.4 3 8.3 7.5 9.7 4.5-1.4 7.5-5.3 7.5-9.7v-6Z" />
      <path d="m9 12 2.2 2.2L15.4 10" />
    </>
  ),

  /* ---------------- Product platforms ---------------- */
  crm: (
    <>
      <circle cx="9" cy="8.4" r="3.3" />
      <path d="M3 20.2a6 6 0 0 1 12 0" />
      <path d="M16.8 5.6h4.6M16.8 9h4.6M17.8 12.4h3.6" />
    </>
  ),
  hrms: (
    <>
      <rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2.4" />
      <circle cx="8.8" cy="10.6" r="2.2" />
      <path d="M5.4 16.6a3.6 3.6 0 0 1 6.8 0" />
      <path d="M15.4 10h3.4M15.4 13.4h3.4" />
    </>
  ),
  pos: (
    <>
      <rect x="3.4" y="2.8" width="13.2" height="18.4" rx="2" />
      <path d="M6.8 6.6h6.4M6.8 10.2h6.4M6.8 13.8h3" />
      <path d="M19.6 9.4h1.6v9.4a2 2 0 0 1-4 0v-1.6" />
    </>
  ),
  warehouse: (
    <>
      <path d="M2.8 9.4 12 4.2l9.2 5.2v10.4a1.6 1.6 0 0 1-1.6 1.6H4.4a1.6 1.6 0 0 1-1.6-1.6Z" />
      <rect x="7.4" y="13.2" width="9.2" height="8" />
      <path d="M12 13.2v8M7.4 17.2h9.2" />
    </>
  ),
  fleet: (
    <>
      <path d="M2.8 16.4V8.2a1.4 1.4 0 0 1 1.4-1.4h8.4v9.6" />
      <path d="M12.6 10.2h3.6l3.4 3.4v2.8" />
      <circle cx="7" cy="17.6" r="2" />
      <circle cx="17.2" cy="17.6" r="2" />
      <path d="M9 17.6h6.2" />
    </>
  ),
  construction: (
    <>
      <path d="M3.2 20.6h17.6" />
      <path d="M5.4 20.6V6.2l13.4 4.2" />
      <path d="M5.4 6.2 18.8 10.4" />
      <path d="M11 8v4.2M15 9.2v3.4" />
      <rect x="8.6" y="15" width="5.4" height="5.6" />
    </>
  ),
  building: (
    <>
      <rect x="4.2" y="2.8" width="15.6" height="18.4" rx="1.6" />
      <path d="M8 6.8h2.2M13.8 6.8H16M8 10.6h2.2M13.8 10.6H16M8 14.4h2.2M13.8 14.4H16" />
      <path d="M10 21.2v-3.4h4v3.4" />
    </>
  ),
  school: (
    <>
      <path d="m12 3.4 9.4 4.6L12 12.6 2.6 8Z" />
      <path d="M6.6 10.2v5.2c0 1.9 2.4 3.4 5.4 3.4s5.4-1.5 5.4-3.4v-5.2" />
      <path d="M21.4 8v6" />
    </>
  ),
  hospital: (
    <>
      <rect x="3.4" y="4.6" width="17.2" height="16.6" rx="2" />
      <path d="M12 9v7.4M8.3 12.7h7.4" />
      <path d="M8.4 4.6V2.8h7.2v1.8" />
    </>
  ),
  restaurant: (
    <>
      <path d="M6.6 2.8v8.4a2.6 2.6 0 0 0 5.2 0V2.8" />
      <path d="M9.2 11.2v10" />
      <path d="M6.6 2.8v5.4M9.2 2.8v5.4M11.8 2.8v5.4" />
      <path d="M17.6 2.8c-1.5 1.6-2.2 3.7-2.2 6 0 1.6.8 2.6 2.2 2.9v9.5" />
    </>
  ),
  delivery: (
    <>
      <path d="M3.4 15.6V8.4a1.4 1.4 0 0 1 1.4-1.4h6.6v8.6" />
      <path d="M11.4 10.4h3.2l3.4 3.6v1.6" />
      <circle cx="6.6" cy="17.4" r="2.2" />
      <circle cx="17" cy="17.4" r="2.2" />
      <path d="M14 4.2h3.4l1.6 5" />
    </>
  ),
  lms: (
    <>
      <path d="M3.2 5.4A2 2 0 0 1 5.2 3.4h5.2a1.6 1.6 0 0 1 1.6 1.6v14a1.4 1.4 0 0 0-1.4-1.4H3.2Z" />
      <path d="M20.8 5.4a2 2 0 0 0-2-2h-5.2A1.6 1.6 0 0 0 12 5v14a1.4 1.4 0 0 1 1.4-1.4h7.4Z" />
    </>
  ),
  matrimony: (
    <>
      <circle cx="8.4" cy="14.6" r="5" />
      <circle cx="15.6" cy="14.6" r="5" />
      <path d="M12 3.6 13.3 6l2.7.4-2 1.9.5 2.7L12 9.7 9.5 11l.5-2.7-2-1.9L10.7 6Z" />
    </>
  ),
  dental: (
    <path d="M12 5.2c-1.5-1.1-3-1.6-4.4-1.4C5.4 4.1 4.2 5.9 4.2 8.6c0 2.1.5 3.7 1 5.4.4 1.5.6 2.9.8 4.4.2 1.4.7 2.3 1.6 2.3s1.3-.9 1.7-2.5l.6-2.5c.2-.9.5-1.3 1-1.3h2.2c.5 0 .8.4 1 1.3l.6 2.5c.4 1.6.8 2.5 1.7 2.5s1.4-.9 1.6-2.3c.2-1.5.4-2.9.8-4.4.5-1.7 1-3.3 1-5.4 0-2.7-1.2-4.5-3.4-4.8-1.4-.2-2.9.3-4.4 1.4Z" />
  ),
  his: (
    <>
      <rect x="2.8" y="4" width="18.4" height="12.8" rx="2.2" />
      <path d="M6.4 10.4h2.4l1.4-2.8 2.2 5.4 1.4-2.6h3.8" />
      <path d="M12 16.8v4M8.6 20.8h6.8" />
    </>
  ),
  performance: (
    <>
      <path d="M3.8 17.6a8.6 8.6 0 1 1 16.4 0" />
      <path d="m12 17.6 4.4-5.4" />
      <circle cx="12" cy="17.6" r="1.4" />
    </>
  ),
  tender: (
    <>
      <path d="M6.2 2.8h7.4L19 8.4v10.4a2.4 2.4 0 0 1-2.4 2.4H6.2a2.4 2.4 0 0 1-2.4-2.4V5.2a2.4 2.4 0 0 1 2.4-2.4Z" />
      <path d="M13.4 2.8v5.8H19" />
      <path d="M7.4 12.8h8M7.4 16.2h4.8" />
    </>
  ),
  wallet: (
    <>
      <path d="M3.2 7.6a2.4 2.4 0 0 1 2.4-2.4h11.6a2 2 0 0 1 2 2v1.6" />
      <path d="M3.2 7.6v9.6a2.4 2.4 0 0 0 2.4 2.4h13.2a1.8 1.8 0 0 0 1.8-1.8v-6.4a1.8 1.8 0 0 0-1.8-1.8H5.6a2.4 2.4 0 0 1-2.4-2Z" />
      <circle cx="16.6" cy="13.6" r="1.1" />
    </>
  ),
  cart: (
    <>
      <path d="M2.8 3.6h2.4l2.4 11.2h9.6" />
      <path d="M5.9 6.8h15l-1.9 6.6H7.3" />
      <circle cx="9" cy="19.4" r="1.6" />
      <circle cx="17" cy="19.4" r="1.6" />
    </>
  ),
  tools: (
    <>
      <path d="M14.4 7.2a3.6 3.6 0 0 0 4.8 4.6l-7.8 7.8a2.1 2.1 0 1 1-3-3l7.8-7.8a3.6 3.6 0 0 0-1.8-1.6Z" />
      <path d="M14.4 7.2a3.6 3.6 0 0 1 4.8-2.4l-2.6 2.6 1.8 1.8 2.6-2.6a3.6 3.6 0 0 1-2.4 4.8" />
      <path d="m7.4 9.4-3.8-3.8V3.4h2.2l3.8 3.8" />
    </>
  ),
  mosque: (
    <>
      <path d="M12 2.8c2.4 2 3.6 3.8 3.6 5.6 0 1.4-1.2 2.4-3.6 2.4S8.4 9.8 8.4 8.4c0-1.8 1.2-3.6 3.6-5.6Z" />
      <path d="M5.4 21.2v-7.4a2.2 2.2 0 0 1 2.2-2.2h8.8a2.2 2.2 0 0 1 2.2 2.2v7.4" />
      <path d="M2.8 21.2h18.4M3.4 21.2v-7.6M20.6 21.2v-7.6" />
      <path d="M10.4 21.2v-3a1.6 1.6 0 0 1 3.2 0v3" />
    </>
  ),
  ticket: (
    <>
      <path d="M3.2 8.6V6.8a1.6 1.6 0 0 1 1.6-1.6h14.4a1.6 1.6 0 0 1 1.6 1.6v1.8a2.4 2.4 0 0 0 0 4.8v1.8a1.6 1.6 0 0 1-1.6 1.6H4.8a1.6 1.6 0 0 1-1.6-1.6v-1.8a2.4 2.4 0 0 0 0-4.8Z" />
      <path d="M14 5.2v2M14 11v2M14 16.8v2" />
    </>
  ),
  plane: (
    <path d="M10.4 3.4a1.6 1.6 0 0 1 3.2 0v5.2l7.6 4.2v2.4l-7.6-2.4v4.4l2.6 1.9v1.9L12 19.6l-4.2 1.4v-1.9l2.6-1.9v-4.4L2.8 15.2v-2.4l7.6-4.2Z" />
  ),
  sparkle: (
    <>
      <path d="M12 2.8 13.9 9l6.1 1.9-6.1 1.9L12 19l-1.9-6.2L4 10.9 10.1 9Z" />
      <path d="m18.4 16 .7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7Z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2.8" y="7" width="18.4" height="13.2" rx="2.2" />
      <path d="M8.8 7V5.2a2 2 0 0 1 2-2h2.4a2 2 0 0 1 2 2V7" />
      <path d="M2.8 12.4h18.4M10.4 12.4v2h3.2v-2" />
    </>
  ),
};

export function Icon({
  name,
  className = 'h-5 w-5',
  strokeWidth = 1.6,
}: {
  name: IconKey;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function ArrowRight({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function Check({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Phone({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.2 3.4h3l1.5 3.8-1.9 1.2a11 11 0 0 0 4.8 4.8l1.2-1.9 3.8 1.5v3a1.8 1.8 0 0 1-2 1.8A15.8 15.8 0 0 1 4.4 5.4a1.8 1.8 0 0 1 1.8-2Z" />
    </svg>
  );
}

export function Mail({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.2" />
      <path d="m3.6 6.6 8.4 6 8.4-6" />
    </svg>
  );
}

/** Brand glyph, so it is a filled path rather than the stroked set above. */
export function WhatsApp({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function Pin({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21.4s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10.2" r="2.6" />
    </svg>
  );
}
