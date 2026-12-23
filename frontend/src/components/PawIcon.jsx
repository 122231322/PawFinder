function PawIcon({
  size = 22,
  color = 'var(--color-paw)',
  withCircle = false,
  circleBg = 'var(--color-surface)',
  className = '',
  decorative = true,
}) {
  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill={color}
      aria-hidden={decorative ? 'true' : undefined}
      className={withCircle ? '' : className}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <ellipse cx="14" cy="24" rx="5.2" ry="7" transform="rotate(-18 14 24)" />
      <ellipse cx="25" cy="14.5" rx="5.2" ry="7.2" transform="rotate(-6 25 14.5)" />
      <ellipse cx="39" cy="14.5" rx="5.2" ry="7.2" transform="rotate(6 39 14.5)" />
      <ellipse cx="50" cy="24" rx="5.2" ry="7" transform="rotate(18 50 24)" />
      <path d="M32 27.5c-8.5 0-15.5 6.8-15.5 14 0 5.2 4.1 9.2 9 9.2 2.6 0 4.6-1.1 6.5-1.1s3.9 1.1 6.5 1.1c4.9 0 9-4 9-9.2 0-7.2-7-14-15.5-14z" />
    </svg>
  );

  if (!withCircle) {
    return svg;
  }

  const circleSize = Math.round(size * 1.75);
  return (
    <span
      className={className}
      aria-hidden={decorative ? 'true' : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${circleSize}px`,
        height: `${circleSize}px`,
        borderRadius: '9999px',
        backgroundColor: circleBg,
        boxShadow: 'var(--shadow-sm)',
        flexShrink: 0,
      }}
    >
      {svg}
    </span>
  );
}

export default PawIcon;
