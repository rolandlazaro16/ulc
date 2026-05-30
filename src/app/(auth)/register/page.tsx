import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-xl font-bold">Join the club</h1>
      <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Create your member account. Email verification will be required.
      </p>

      <form className="mt-6 space-y-4" action="#" method="post">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <div>
          <label htmlFor="username" className="block text-sm font-medium">
            Username
          </label>
          <input
            id="username"
            name="username"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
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
            required
            minLength={8}
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-ulc-secondary py-2.5 text-sm font-medium text-ulc-primary hover:brightness-110"
        >
          Register
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Already a member?{" "}
        <Link href="/login" className="font-medium text-ulc-secondary hover:underline">
          Sign in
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
