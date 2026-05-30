import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Library",
};

export default function BooksPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold">Book Library</h1>
        <p className="mt-2 text-ulc-primary/70 dark:text-ulc-background/70">
          Search and filter the club catalog — powered by the Spring Boot API.
        </p>
        <div className="mt-10 rounded-xl border border-dashed border-ulc-secondary/50 p-16 text-center text-sm text-ulc-primary/60">
          Library grid will load from <code>/api/v1/books</code>.
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
