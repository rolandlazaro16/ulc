import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="text-xl font-bold">Sign in</h1>
      <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Access your member or admin dashboard.
      </p>

      <form className="mt-6 space-y-4" action="#" method="post">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 bg-ulc-background px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 bg-ulc-background px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-ulc-secondary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-ulc-secondary py-2.5 text-sm font-medium text-ulc-primary hover:brightness-110"
        >
          Sign in
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        New member?{" "}
        <Link href="/register" className="font-medium text-ulc-secondary hover:underline">
          Create an account
        </Link>
      </p>
      <div className="mt-4 text-center">
        <ButtonLink href="/" variant="ghost" size="sm">
          Back to home
        </ButtonLink>
      </div>
    </>
  );
}
