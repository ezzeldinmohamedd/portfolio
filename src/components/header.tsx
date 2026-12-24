import Link from "next/link";
import { navLinks } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-lg font-bold">
          Ezzeldin<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-7">
          <nav aria-label="Main" className="hidden gap-7 text-sm text-muted md:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
