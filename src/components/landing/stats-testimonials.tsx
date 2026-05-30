const stats = [
  { label: "Members", value: "120+" },
  { label: "Books in Library", value: "85+" },
  { label: "Weekly Sessions", value: "52/yr" },
  { label: "Languages", value: "7+" },
];

const testimonials = [
  {
    quote:
      "ULC transformed how I approach leadership books — the Tuesday sessions keep me accountable.",
    author: "Member, Kenya",
  },
  {
    quote:
      "Discussions are respectful and deep. I have requested books that were added within weeks.",
    author: "Member, Tanzania",
  },
];

export function StatsSection() {
  return (
    <section className="bg-ulc-primary py-14 text-ulc-background">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-bold text-ulc-secondary">{s.value}</p>
            <p className="mt-1 text-sm text-ulc-background/80">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold">What Members Say</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <blockquote
            key={t.author}
            className="rounded-2xl border border-ulc-secondary/30 bg-ulc-muted p-6 dark:bg-white/5"
          >
            <p className="text-ulc-primary/90 italic dark:text-ulc-background/90">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm font-medium text-ulc-secondary">
              — {t.author}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
