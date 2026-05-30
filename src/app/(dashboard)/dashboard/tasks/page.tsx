import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reading Tasks",
};

export default function ReadingTasksPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Reading Tasks</h1>
      <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Personal reading goals (from the Book Library API module). Filter by status or
        category once connected to Spring Boot <code className="text-xs">/api/v1/reading-tasks</code>.
      </p>
      <div className="mt-8 rounded-xl border border-dashed border-ulc-secondary/50 p-12 text-center text-sm text-ulc-primary/60">
        No tasks yet — backend integration pending.
      </div>
    </div>
  );
}
