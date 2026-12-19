import { FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/data";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}

export const socials = [
  { label: "Instagram", handle: "instagram.com/cosmosandharmony", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "Facebook", handle: "facebook.com/CosmosAndHarmony", href: FACEBOOK_URL, Icon: FacebookIcon },
];

export default function SocialLinks({ variant = "light" }: { variant?: "light" | "dark" }) {
  const pill =
    variant === "light"
      ? "bg-paper text-ink hover:bg-ink hover:text-paper"
      : "border border-paper/30 text-paper hover:bg-paper hover:text-ink";
  return (
    <div className={`flex flex-wrap gap-3 ${variant === "light" ? "justify-center" : "justify-start"}`}>
      {socials.map(({ label, handle, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} Cosmos & Harmony`}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${pill}`}
        >
          <Icon />
          {handle}
        </a>
      ))}
    </div>
  );
}
