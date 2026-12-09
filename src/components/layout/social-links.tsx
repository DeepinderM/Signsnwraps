import { SITE } from "@/lib/seo";

// Brand icons (lucide has none): simple single-colour marks that follow currentColor.
const icons: Record<string, React.ReactNode> = {
  Instagram: <svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" /></svg>,
  YouTube: <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3-5.2 3z" /></svg>,
  Facebook: <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z" /></svg>,
};

/** Links to our Instagram, Facebook and YouTube, as icon buttons (with a visible handle when `labels` is set). */
export function SocialLinks({ className = "", labels = false }: { className?: string; labels?: boolean }) {
  return <div className={`social-links${labels ? " has-labels" : ""} ${className}`.trim()}>
    {SITE.social.map((item) => <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer me" aria-label={`Signs N' Wraps on ${item.name}`}>
      {icons[item.name]}{labels && <span>{item.name}<small>{item.handle}</small></span>}
    </a>)}
  </div>;
}
