import type { ApplicationChannel } from "@/data/programs";

interface ChannelBadgeProps {
  channel: ApplicationChannel;
}

const CHANNEL_STYLES: Record<
  ApplicationChannel,
  { badgeClass: string; iconLabel: string }
> = {
  "Walk-In": {
    badgeClass: "border-teal-800/30 bg-teal-50 text-[#0F514B]",
    iconLabel: "In-person walk-in application",
  },
  "Online Portal": {
    badgeClass: "border-sky-800/30 bg-sky-50 text-[#0C4A6E]",
    iconLabel: "Online portal application",
  },
  "Email / Courier": {
    badgeClass: "border-amber-900/30 bg-amber-50 text-[#78350F]",
    iconLabel: "Email, courier, or office drop-off application",
  },
};

function ChannelIcon({ channel }: { channel: ApplicationChannel }) {
  if (channel === "Walk-In") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
      >
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01" />
        <path d="M9 12v.01" />
        <path d="M9 15v.01" />
      </svg>
    );
  }

  if (channel === "Online Portal") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
      >
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function ChannelBadge({ channel }: ChannelBadgeProps) {
  const style = CHANNEL_STYLES[channel];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold ${style.badgeClass}`}
    >
      <ChannelIcon channel={channel} />
      <span>{channel}</span>
    </span>
  );
}
