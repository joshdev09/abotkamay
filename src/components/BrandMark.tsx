/** Two cupped hands holding up the sun. Always shown beside the written name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96" className={className}>
      <rect width="96" height="96" rx="24" className="fill-ink" />
      <circle cx="48" cy="36" r="13" className="fill-sun" />
      <path
        d="M22 34a7 7 0 0 1 7 7c0 11 7 17 17.500 19V78C27 76 15 62 15 41a7 7 0 0 1 7-7Z"
        className="fill-sky"
      />
      <path
        d="M74 34a7 7 0 0 0-7 7c0 11-7 17-17.500 19V78C69 76 81 62 81 41a7 7 0 0 0-7-7Z"
        className="fill-white"
      />
    </svg>
  );
}
