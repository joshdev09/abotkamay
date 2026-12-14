/** The bold arrow on category rows, program cards, and back links. Nudges the way it points with its `group`. */
export function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
        direction === "left"
          ? "group-hover:-translate-x-1"
          : "group-hover:translate-x-1"
      }`}
    >
      <path
        d={
          direction === "left"
            ? "M21 12H3M10 5l-7 7 7 7"
            : "M3 12h18M14 5l7 7-7 7"
        }
      />
    </svg>
  );
}
