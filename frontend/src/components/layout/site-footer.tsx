import { Logo } from "@/components/brand/logo";
import { BRAND } from "@/lib/brand";
import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ulc-primary/10 bg-ulc-muted dark:border-white/10 dark:bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo size="sm" href="/" />
          <p className="mt-3 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
            {BRAND.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ulc-secondary">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/books" className="hover:text-ulc-secondary">
                Library
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-ulc-secondary">
                Member Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-ulc-secondary">
                Register
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ulc-secondary">
            Reading Session
          </h3>
          <p className="mt-3 text-sm text-ulc-primary/80 dark:text-ulc-background/80">
            {BRAND.readingSchedule.day}
            <br />
            {BRAND.readingSchedule.start} – {BRAND.readingSchedule.end}
            <br />
            {BRAND.readingSchedule.timezone}
          </p>
        </div>
      </div>

      <div className="border-t border-ulc-primary/10 px-4 py-4 text-center text-xs text-ulc-primary/60 dark:border-white/10 dark:text-ulc-background/60">
        © {year} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
