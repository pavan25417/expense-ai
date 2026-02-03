"use client";

type Props = {
  label: string;
  onClick: () => void;
  loading?: boolean;
};

export default function OAuthButton({ label, onClick, loading }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="
        w-full flex items-center justify-center gap-3 py-3 rounded-xl
        border border-black/15 dark:border-white/15
        bg-white dark:bg-white/5
        hover:bg-black/5 dark:hover:bg-white/10
        transition
        "
    >
      {/* Google logo (inline SVG, no external deps) */}
      <svg width="18" height="18" viewBox="0 0 48 48">
        <path
          fill="#FFC107"
          d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.1-.1-2.2-.4-3.5z"
        />
        <path
          fill="#FF3D00"
          d="M6.3 14.7l6.6 4.8C14.6 16.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"
        />
        <path
          fill="#4CAF50"
          d="M24 44c5.2 0 10-2 13.6-5.3l-6.3-5.2c-2 1.5-4.6 2.5-7.3 2.5-5.2 0-9.6-3.3-11.2-7.9l-6.5 5c3.3 6.6 10.1 11 17.7 11z"
        />
        <path
          fill="#1976D2"
          d="M43.6 20.5H42V20H24v8h11.3c-1 2.7-2.9 5-5.3 6.5l.1-.1 6.3 5.2c-.4.4 7-5.1 7-15.6 0-1.1-.1-2.2-.4-3.5z"
        />
      </svg>

      <span className="text-sm font-medium">
        {loading ? "Please wait…" : label}
      </span>
    </button>
  );
}
