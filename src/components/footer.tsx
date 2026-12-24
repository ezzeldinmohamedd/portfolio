import { Mail } from "lucide-react";
import { profile } from "@/data/site";
import { ExternalLink, primaryButton, secondaryButton } from "./ui";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-12 gap-y-6 px-5 py-12 sm:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Contact</h2>
          <p className="mt-2 text-muted">Have a project in mind? Send me an email and tell me what you need.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={primaryButton}>
            <Mail className="size-4" aria-hidden /> Email me
          </a>
          <ExternalLink href={profile.linkedin} className={secondaryButton}>LinkedIn</ExternalLink>
          <ExternalLink href={profile.github} className={secondaryButton}>GitHub</ExternalLink>
        </div>
      </div>
    </footer>
  );
}
