export function MissionVisionSection() {
  return (
    <section id="mission" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-8 md:grid-cols-2">
        <article className="rounded-2xl border border-ulc-primary/10 bg-ulc-background p-8 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ulc-secondary">
            Mission
          </h2>
          <p className="mt-4 text-ulc-primary/85 leading-relaxed dark:text-ulc-background/85">
            At Unity Learners Club, our mission is to foster a supportive community
            dedicated to personal and collective growth. We inspire and equip each
            member with knowledge and skills to thrive socially, financially, and
            personally — through reading, discussions, and shared learning.
          </p>
        </article>
        <article className="rounded-2xl border border-ulc-primary/10 bg-ulc-muted p-8 dark:border-white/10 dark:bg-black/20">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-ulc-secondary">
            Vision
          </h2>
          <p className="mt-4 text-ulc-primary/85 leading-relaxed dark:text-ulc-background/85">
            A vibrant community where individuals embrace lifelong learning,
            pursue continuous improvement, and contribute positively to society —
            breaking barriers through education and meaningful connections.
          </p>
        </article>
      </div>
    </section>
  );
}
