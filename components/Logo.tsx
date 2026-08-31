import Image from 'next/image';

const SRC = '/nbs-logo.jpg';

/**
 * The supplied brand asset is the full stacked lockup on a square white field.
 * `mark` crops to the NBS monogram for compact placements; `full` shows the
 * whole lockup. Crop values are fractions of the 1254 x 1254 source.
 */
const CROP = { x: 0.148, y: 0.118, w: 0.712, h: 0.408 };

export function LogoMark({ className = 'h-9' }: { className?: string }) {
  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ aspectRatio: `${CROP.w * 1254} / ${CROP.h * 1254}` }}
    >
      <Image
        src={SRC}
        alt=""
        width={1254}
        height={1254}
        priority
        className="absolute max-w-none"
        style={{
          width: `${100 / CROP.w}%`,
          height: `${100 / CROP.h}%`,
          left: `${(-CROP.x / CROP.w) * 100}%`,
          top: `${(-CROP.y / CROP.h) * 100}%`,
        }}
      />
    </span>
  );
}

/**
 * Horizontal lockup (monogram + wordmark, transparent background), used in the
 * header. Sized by height with width auto, since the art is a fixed 3:1.
 */
export function LogoLockup({ className = 'h-12' }: { className?: string }) {
  return (
    <Image
      src="/nbs-logo-wordmark.png"
      alt="Nizam Business Solutions"
      width={2172}
      height={724}
      priority
      className={`w-auto ${className}`}
    />
  );
}

export function LogoFull({ className = 'w-48' }: { className?: string }) {
  // The width lives on the wrapper: an <img> carrying both a width utility and
  // preflight's `max-width:100%` collapses inside a shrink-to-fit parent.
  return (
    <span className={`block ${className}`}>
      <Image
        src={SRC}
        alt="Nizam Business Solutions"
        width={1254}
        height={1254}
        className="h-auto w-full"
      />
    </span>
  );
}
