const PATHS = {
  hand: 'M12 3l7 3v6c0 4.5-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2 2 4-4',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  rule: 'M5 5h6v6H5zM13 13h6v6h-6zM11 8h5v5M5 16l2 2 3-4',
  check: 'M5 12.500l4.500 4.500L19 7.500',
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.750" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
