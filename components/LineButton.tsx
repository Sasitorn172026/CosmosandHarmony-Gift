import { LINE_ADD_URL } from "@/lib/data";

export function LineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 2.5C6.2 2.5 1.5 6.3 1.5 11c0 4.2 3.7 7.7 8.8 8.4.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5 1.1-.5 6-3.5 8.2-6 1.5-1.6 2.3-3.3 2.3-5.3 0-4.7-4.7-8.5-10.5-8.5Zm-4.1 11.3H5.8a.6.6 0 0 1-.6-.6V9a.6.6 0 1 1 1.2 0v3.6h1.5a.6.6 0 1 1 0 1.2Zm2.2-.6a.6.6 0 1 1-1.2 0V9a.6.6 0 1 1 1.2 0v4.2Zm5 0a.6.6 0 0 1-1.1.4l-2.1-2.9v2.5a.6.6 0 1 1-1.2 0V9a.6.6 0 0 1 1.1-.4l2.1 2.9V9a.6.6 0 1 1 1.2 0v4.2Zm3.4-2.7a.6.6 0 1 1 0 1.2h-1.5v.9h1.5a.6.6 0 1 1 0 1.2h-2.1a.6.6 0 0 1-.6-.6V9a.6.6 0 0 1 .6-.6h2.1a.6.6 0 1 1 0 1.2h-1.5v.9h1.5Z" />
    </svg>
  );
}

export default function LineButton({
  label = "ทักไลน์เลย",
  href = LINE_ADD_URL,
  size = "lg",
  className = "",
}: {
  label?: string;
  href?: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  const sizing = size === "lg" ? "px-7 py-3.5 text-lg" : "px-4 py-2 text-sm";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-line font-semibold text-white shadow-[0_4px_0_var(--ink)] transition hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--ink)] active:translate-y-0.5 active:shadow-none ${sizing} ${className}`}
    >
      <LineIcon className={size === "lg" ? "h-6 w-6" : "h-4 w-4"} />
      {label}
    </a>
  );
}
