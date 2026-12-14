/** The bold arrow on category rows and program cards. Nudges right with its `group`. */
export function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1"
    >
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}
