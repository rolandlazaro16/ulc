import { Logo } from "@/components/brand/logo";
import { BRAND } from "@/lib/brand";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ulc-muted px-4 py-12 dark:bg-ulc-primary">
      <div className="mb-8 text-center">
        <Logo size="lg" href="/" className="justify-center" />
        <p className="mt-3 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
          {BRAND.tagline}
        </p>
      </div>
      <div className="w-full max-w-md rounded-2xl border border-ulc-primary/10 bg-ulc-background p-8 shadow-lg dark:border-white/10 dark:bg-white/5">
        {children}
      </div>
    </div>
  );
}
