import { Logo } from "@/components/brand/logo";
import Link from "next/link";
import type { ReactNode } from "react";

const memberNav = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/books", label: "My Books" },
  { href: "/dashboard/tasks", label: "Reading Tasks" },
  { href: "/dashboard/sessions", label: "Sessions" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-ulc-muted dark:bg-ulc-primary">
      <aside className="hidden w-64 shrink-0 border-r border-ulc-primary/10 bg-ulc-background p-4 dark:border-white/10 dark:bg-black/30 md:block">
        <Logo size="sm" href="/dashboard" />
        <nav className="mt-8 space-y-1" aria-label="Dashboard">
          {memberNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm hover:bg-ulc-muted dark:hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <Link href="/" className="text-xs text-ulc-secondary hover:underline">
            ← Back to site
          </Link>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-ulc-primary/10 bg-ulc-background px-4 py-3 dark:border-white/10 dark:bg-black/30 md:px-6">
          <Logo size="sm" href="/dashboard" showText={false} className="md:hidden" />
          <p className="text-sm font-medium">Member Dashboard</p>
          <Link href="/login" className="text-sm text-ulc-secondary hover:underline">
            Sign out
          </Link>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
