import { ButtonLink } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { BookOpen, Users } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ulc-muted to-ulc-background dark:from-black/40 dark:to-ulc-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-ulc-secondary/15 via-transparent to-transparent" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-ulc-secondary">
            {BRAND.shortName} · Community of Lifelong Learners
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {BRAND.name}
          </h1>
          <p className="mt-4 text-lg text-ulc-primary/80 dark:text-ulc-background/80">
            {BRAND.tagline}. Read, discuss, and grow together across leadership,
            business, technology, finance, and self-development.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/register" size="lg">
              Join the Club
            </ButtonLink>
            <ButtonLink href="/books" variant="outline" size="lg">
              Browse Library
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
            <span className="inline-flex items-center gap-2">
              <Users size={16} className="text-ulc-secondary" />
              Open discussions & Q&A
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen size={16} className="text-ulc-secondary" />
              Multilingual book catalog
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-ulc-secondary/30 bg-ulc-background p-6 shadow-xl dark:bg-white/5">
          <h2 className="text-lg font-semibold text-ulc-secondary">
            Weekly Reading Session
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-ulc-primary/10 pb-2 dark:border-white/10">
              <dt className="text-ulc-primary/60 dark:text-ulc-background/60">When</dt>
              <dd className="font-medium">{BRAND.readingSchedule.day}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ulc-primary/10 pb-2 dark:border-white/10">
              <dt className="text-ulc-primary/60 dark:text-ulc-background/60">Time</dt>
              <dd className="font-medium">
                {BRAND.readingSchedule.start} – {BRAND.readingSchedule.end}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ulc-primary/60 dark:text-ulc-background/60">Zone</dt>
              <dd className="font-medium">{BRAND.readingSchedule.timezone}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-ulc-primary/60 dark:text-ulc-background/60">
            Live and online — all members welcome.
          </p>
        </div>
      </div>
    </section>
  );
}
