import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

const cards = [
  { label: "My Submitted Books", value: "—" },
  { label: "Book Requests", value: "—" },
  { label: "Discussions", value: "—" },
  { label: "Upcoming Session", value: "Tuesday" },
];

export default function MemberDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Your reading activity and club updates will appear here once the API is connected.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-ulc-primary/10 bg-ulc-background p-5 dark:border-white/10 dark:bg-white/5"
          >
            <p className="text-sm text-ulc-primary/60 dark:text-ulc-background/60">
              {c.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-ulc-secondary">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
