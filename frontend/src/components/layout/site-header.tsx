"use client";

import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

const nav = [
  { href: "/#mission", label: "Mission" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#books", label: "Books" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && (resolvedTheme ?? theme) === "dark";

  return (
    <header className="sticky top-0 z-50 border-b border-ulc-primary/10 bg-ulc-background/90 backdrop-blur dark:border-white/10 dark:bg-ulc-primary/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo size="md" />

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ulc-primary/80 transition hover:text-ulc-secondary dark:text-ulc-background/80"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-ulc-primary hover:bg-ulc-muted dark:text-ulc-background dark:hover:bg-white/10"
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            {mounted && isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Sign in
          </ButtonLink>
          <ButtonLink href="/register" size="sm" className="hidden sm:inline-flex">
            Join Club
          </ButtonLink>

          <button
            type="button"
            className="rounded-lg p-2 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={clsx(
          "border-t border-ulc-primary/10 md:hidden dark:border-white/10",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm hover:bg-ulc-muted dark:hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-ulc-primary/10 pt-3 dark:border-white/10">
            <ButtonLink href="/login" variant="outline" size="sm">
              Sign in
            </ButtonLink>
            <ButtonLink href="/register" size="sm">
              Join Club
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
