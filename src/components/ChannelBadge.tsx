import type { SubmissionChannel } from "@/data/programs";

interface ChannelBadgeProps {
  channel: SubmissionChannel;
}

const CHANNEL_STYLES: Record<SubmissionChannel, string> = {
  "Online Portal": "border-primary/30 bg-primary-tint text-primary-deep",
  Email: "border-indigo-800/30 bg-indigo-50 text-[#312E81]",
  Viber: "border-purple-800/30 bg-purple-50 text-[#581C87]",
  "Courier / LBC": "border-ink/25 bg-white text-ink",
  "Walk-In": "border-ink/20 bg-sun text-ink",
};

function ChannelIcon({ channel }: { channel: SubmissionChannel }) {
  switch (channel) {
    case "Email":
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
    case "Viber":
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
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "Courier / LBC":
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
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case "Walk-In":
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
          <circle cx="13" cy="4" r="1.5" />
          <path d="m7 21 3-4" />
          <path d="m16 21-2-4-3-3 1-6" />
          <path d="m6 12 2-3 4-1 3 3 3 1" />
        </svg>
      );
    case "Online Portal":
      return null;
  }
}

export function ChannelBadge({ channel }: ChannelBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-base font-semibold ${CHANNEL_STYLES[channel]}`}
    >
      <ChannelIcon channel={channel} />
      <span>{channel}</span>
    </span>
  );
}
