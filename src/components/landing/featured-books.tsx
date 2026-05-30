import { ButtonLink } from "@/components/ui/button";

const featured = [
  {
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Leadership",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
  },
];

export function FeaturedBooksSection() {
  return (
    <section id="books" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Featured Books</h2>
          <p className="mt-2 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
            Curated from our growing multilingual library.
          </p>
        </div>
        <ButtonLink href="/books" variant="outline">
          View all books
        </ButtonLink>
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((book) => (
          <li
            key={book.title}
            className="rounded-xl border border-ulc-primary/10 bg-ulc-background p-5 transition hover:border-ulc-secondary/50 dark:border-white/10 dark:bg-white/5"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-ulc-secondary">
              {book.category}
            </span>
            <h3 className="mt-2 font-semibold">{book.title}</h3>
            <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
              {book.author}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
