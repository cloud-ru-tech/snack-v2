type ArrowLinkProps = {
  size: 24 | 48;
  className?: string;
};

export function ArrowLink({ size, className }: ArrowLinkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill='none'
      stroke='currentColor'
      aria-hidden
      focusable='false'
    >
      {size === 24 ? (
        <path d='M20 20V4H4M20 4L4 20' strokeWidth={2} />
      ) : (
        <path d='M35 35V13H13M35 13L13 35' strokeWidth={4} />
      )}
    </svg>
  );
}
