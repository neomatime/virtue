import { cn } from "@/lib/utils";

/**
 * Abstract architectural cover art, generated from a seed so every course has a
 * consistent image without shipping stock photography. Echoes the monolith artwork.
 */
export function CourseCover({ seed, className, title }: { seed: number; className?: string; title?: string }) {
  const variant = seed % 3;
  const a = 20 + (seed % 40);
  const b = 55 + ((seed * 7) % 35);
  const id = `cc-${seed}`;
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className={cn("block bg-navy", className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={`${id}-d`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b2742" />
          <stop offset="1" stopColor="#2f5d7c" />
        </linearGradient>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f6f3" />
          <stop offset="1" stopColor="#b7d0e3" />
        </linearGradient>
      </defs>
      {variant === 0 ? (
        <>
          <rect width="160" height="100" fill={`url(#${id}-d)`} />
          <polygon points={`${a},100 ${b + 40},0 160,0 160,100`} fill="#2f5d7c" opacity="0.85" />
          <polygon points={`${b},100 ${b + 52},0 ${b + 56},0 ${b + 4},100`} fill="#b7d0e3" opacity="0.9" />
          <polygon points={`0,${a + 30} ${a + 30},100 0,100`} fill="#0f1115" />
        </>
      ) : variant === 1 ? (
        <>
          <rect width="160" height="100" fill={`url(#${id}-l)`} />
          <polygon points={`${a + 20},0 ${b + 30},0 ${b + 10},100 ${a},100`} fill="#d5dce0" />
          <polygon points={`${b + 30},0 160,0 160,100 ${b + 10},100`} fill="#3e4b59" opacity="0.75" />
          <polygon points={`0,0 ${a + 20},0 ${a},100 0,100`} fill="#edf3f7" />
        </>
      ) : (
        <>
          <rect width="160" height="100" fill="#0b2742" />
          {Array.from({ length: 7 }, (_, i) => (
            <line key={i} x1={-20 + i * 26} y1="100" x2={60 + i * 26} y2="0" stroke={i === 3 ? "#b7d0e3" : "#2f5d7c"} strokeOpacity={i === 3 ? 0.95 : 0.28} strokeWidth={i === 3 ? 2 : 1} />
          ))}
          <polygon points={`${b},0 160,0 160,100 ${a + 40},100`} fill="#0f1115" opacity="0.65" />
        </>
      )}
    </svg>
  );
}
